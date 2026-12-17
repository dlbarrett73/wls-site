import test from "node:test";
import assert from "node:assert/strict";
import { handleInquiry, readJson, submission } from "../app/api/inquiry/accept.mjs";
import { makeQueue } from "../app/api/inquiry/queue.mjs";
import { issueToken, verifyToken } from "../app/api/inquiry/receipt-token.mjs";

const origin = "https://candidate.example.invalid";
const secret = "1".repeat(64);
const candidate = { VERCEL_ENV: "preview", WLS_INQUIRY_MODE: "qualification", WLS_INQUIRY_ORIGIN: origin };
const production = { VERCEL_ENV: "production", WLS_INQUIRY_MODE: "production", WLS_INQUIRY_ORIGIN: origin };
const fields = (override = {}) => ({
  id: crypto.randomUUID(), kind: "strategy", name: "WLS RC Example", contact: "test@example.invalid",
  method: "Email", location: "Armstrong County, PA", acres: "48", message: "Synthetic qualification inquiry.",
  source: "direct", ...override,
});
function request(input, headers = {}) {
  return new Request(origin + "/api/inquiry", {
    method: "POST",
    headers: { host: new URL(origin).host, origin, "content-type": "application/json", ...headers },
    body: typeof input === "string" ? input : JSON.stringify(input),
  });
}
function storeFixture(pageSize = 2) {
  const storage = new Map();
  return {
    storage,
    read: async path => storage.get(path) ?? null,
    write: async (path, value) => {
      if (storage.has(path)) throw new Error("already exists");
      storage.set(path, value);
    },
    list: async (prefix, cursor) => {
      const paths = [...storage.keys()].filter(x => x.startsWith(prefix)).sort();
      const start = cursor ? paths.findIndex(x => x > cursor) : 0;
      if (start < 0) return { paths: [] };
      const page = paths.slice(start, start + pageSize);
      return { paths: page, cursor: paths.length > start + pageSize ? page.at(-1) : undefined };
    },
    remove: async path => storage.delete(path),
  };
}
const services = submit => ({ token: (mode, id) => issueToken(secret, mode, id), submit });
const unused = services(() => assert.fail("delivery service called"));

test("ordinary preview remains dry even when a production adapter exists", async () => {
  const data = fields();
  const response = await handleInquiry(request(data), { VERCEL_ENV: "preview", WLS_INQUIRY_MODE: "production" }, unused);
  assert.equal(response.status, 202);
  assert.deepEqual(await response.json(), { status: "preview", id: data.id });
});

test("production stays closed until enabled and the approved origin matches", async () => {
  assert.equal((await handleInquiry(request(fields()), { VERCEL_ENV: "production" }, unused)).status, 503);
  assert.equal((await handleInquiry(request(fields()), { ...production, WLS_INQUIRY_ORIGIN: "" }, unused)).status, 503);
  assert.equal((await handleInquiry(request(fields()), { ...production, WLS_INQUIRY_ORIGIN: "https://elsewhere.invalid" }, unused)).status, 403);
});

test("qualification accepts synthetic data only and returns an authenticated receipt", async () => {
  assert.equal((await handleInquiry(request(fields({ contact: "visitor@business.com" })), candidate, unused)).status, 400);
  assert.equal((await handleInquiry(request(fields({ name: "Actual Visitor" })), candidate, unused)).status, 400);
  const data = fields();
  const response = await handleInquiry(request(data), candidate, services(async (mode, value) => {
    assert.equal(mode, "qualification");
    assert.deepEqual(value, data);
    return "pending";
  }));
  assert.equal(response.status, 202);
  const body = await response.json();
  assert.equal(body.status, "pending");
  assert.equal(verifyToken(secret, "qualification", "Bearer " + body.receipt), data.id);
  assert.equal(verifyToken(secret, "production", "Bearer " + body.receipt), null);
  assert.equal(verifyToken(secret, "qualification", "Bearer " + body.receipt.slice(0, -6) + "000000"), null);
});

test("production accepts legitimate input through the same queue contract", async () => {
  const data = fields({ name: "Visitor Example", contact: "person@example.com", kind: "buyer" });
  const response = await handleInquiry(request(data), production, services(async (mode, value) => {
    assert.equal(mode, "production");
    assert.equal(value.location, "");
    assert.equal(value.acres, "");
    return "pending";
  }));
  assert.equal(response.status, 202);
});

test("validation rejects foreign origins, bad types, UUIDs, honeypots and malformed input", async () => {
  assert.equal((await handleInquiry(request(fields(), { origin: "https://other.invalid" }), candidate, unused)).status, 403);
  assert.equal((await handleInquiry(request(fields(), { "content-type": "application/jsonp" }), candidate, unused)).status, 400);
  assert.equal((await handleInquiry(request("{"), candidate, unused)).status, 400);
  for (const input of [
    { id: "a".repeat(36) }, { acres: "0x64" }, { message: " " },
    { website: "honeypot" }, { contact: "a@b@example.com" }, { method: "Phone" },
  ]) assert.equal(submission(fields(input)), null);
});

test("stream and declared byte limits reject large requests", async () => {
  assert.equal((await handleInquiry(request("{}", { "content-length": "12001" }), candidate, unused)).status, 413);
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode('"'));
      controller.enqueue(new TextEncoder().encode("🌲".repeat(3200)));
      controller.close();
    },
  });
  await assert.rejects(readJson(stream, 12000), RangeError);
});

test("concurrent identical submissions leave one pending entry and replay one durable receipt", async () => {
  const store = storeFixture();
  const queue = makeQueue(store, "qualification");
  const data = fields();
  assert.deepEqual(await Promise.all([queue.submit(data), queue.submit(data)]), ["pending", "pending"]);
  assert.equal(store.storage.size, 1);
  const [item] = (await queue.pending()).items;
  assert.equal(await queue.finish(item.id, "0".repeat(64), "received"), false);
  assert.equal(await queue.finish(item.id, item.hash, "received"), true);
  assert.equal(await queue.finish(item.id, item.hash, "received"), true);
  assert.equal(await queue.submit(data), "received");
  assert.equal(await queue.submit({ ...data, message: "Changed fixture." }), "conflict");
  assert.deepEqual((await queue.pending()).items, []);
});

test("queue pages advance beyond pending work and isolate production from qualification", async () => {
  const store = storeFixture(1);
  const queue = makeQueue(store, "production");
  const testQueue = makeQueue(store, "qualification");
  for (let i = 0; i < 3; i++) await queue.submit(fields());
  await testQueue.submit(fields());
  let page = await queue.pending();
  const ids = [page.items[0].id];
  while (page.cursor) {
    page = await queue.pending(page.cursor);
    ids.push(page.items[0].id);
  }
  assert.equal(new Set(ids).size, 3);
  assert.equal((await testQueue.pending()).items.length, 1);
});

test("review closes the pending payload and never claims inbox delivery", async () => {
  const store = storeFixture();
  const queue = makeQueue(store, "qualification");
  const data = fields();
  await queue.submit(data);
  const [item] = (await queue.pending()).items;
  assert.equal(await queue.finish(item.id, item.hash, "review"), true);
  assert.equal(await queue.finish(item.id, item.hash, "received"), false);
  assert.equal(await queue.submit(data), "review");
  assert.equal(await queue.status(data.id), "review");
  assert.equal((await queue.pending()).items.length, 0);
  const response = await handleInquiry(request(data), candidate, services((_mode, value) => queue.submit(value)));
  assert.deepEqual(await response.json(), { status: "review", id: data.id });
});
