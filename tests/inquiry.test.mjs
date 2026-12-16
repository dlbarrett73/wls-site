import { test } from "node:test";
import assert from "node:assert/strict";
import { accept } from "../app/api/inquiry/accept.mjs";
const d = {
  name: "Test Owner",
  contact: "test@example.org",
  method: "Email",
  acres: "100",
  location: "Test County, PA",
  message: "Example inquiry",
  kind: "strategy",
  id: crypto.randomUUID(),
};
const env = {
  VERCEL_ENV: "production",
  WLS_LOG_URL: "https://example.invalid",
  WLS_LOG_TOKEN: "sample",
};
test("preview never calls delivery", async () => {
  let calls = 0;
  assert.equal(await accept(d, {}, () => calls++), 202);
  assert.equal(calls, 0);
});
test("malformed data and honeypot", async () => {
  for (const bad of [
    { website: "spam" },
    { acres: "-1" },
    { method: "Phone" },
    { contact: "bad" },
    { message: " " },
  ])
    assert.equal(await accept({ ...d, ...bad }, env), 400);
});
test("reject missing credentials and false confirmations", async () => {
  assert.equal(await accept(d, { VERCEL_ENV: "production" }), 503);
  for (const x of [
    {},
    { id: d.id, saved: true },
    { saved: true, notified: true, id: "wrong" },
  ])
    assert.equal(await accept(d, env, async () => Response.json(x)), 503);
});
test("isolated log and notification queue, retry keeps one id", async () => {
  const log = new Map(),
    queue = new Set();
  async function receive(url, opts) {
    const item = JSON.parse(opts.body);
    log.set(item.id, item);
    queue.add(item.id);
    return Response.json({
      id: item.id,
      saved: log.has(item.id),
      notified: queue.has(item.id),
    });
  }
  for (let i = 0; i < 2; i++) assert.equal(await accept(d, env, receive), 201);
  assert.equal(log.size, 1);
  assert.equal(queue.size, 1);
  assert.equal(log.get(d.id).message, d.message);
});
