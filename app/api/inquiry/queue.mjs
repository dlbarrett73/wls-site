import { createHash } from "node:crypto";
import { del, get, list, put } from "@vercel/blob";
import { readJson, UUID } from "./accept.mjs";

export const modes = new Set(["qualification", "production"]);
export const HASH = /^[a-f0-9]{64}$/;
const hashOf = fields => createHash("sha256").update(JSON.stringify(fields)).digest("hex");

export function makeQueue(store, mode) {
  if (!modes.has(mode)) throw new Error("Invalid inquiry mode");
  const pendingPrefix = mode + "/pending/";
  const receiptPrefix = mode + "/receipts/";
  const pendingPath = id => pendingPrefix + id + ".json";
  const receiptPath = id => receiptPrefix + id + ".json";

  async function recordFor(id) {
    return await store.read(receiptPath(id)) ?? await store.read(pendingPath(id));
  }

  async function writeOnce(path, record) {
    try {
      await store.write(path, record);
    } catch (error) {
      if (!(await store.read(path))) throw error;
    }
  }

  return {
    async submit(fields) {
      const { id } = fields;
      const hash = hashOf(fields);
      let record = await recordFor(id);
      if (!record) {
        await writeOnce(pendingPath(id), { id, hash, status: "pending", fields });
        record = await recordFor(id);
      }
      if (!record) throw new Error("Queue write was not confirmed");
      return record.hash === hash ? record.status : "conflict";
    },

    async status(id) {
      return (await recordFor(id))?.status ?? "missing";
    },

    async pending(cursor) {
      const page = await store.list(pendingPrefix, cursor);
      const items = [];
      for (const path of page.paths) {
        const id = path.slice(pendingPrefix.length, -5);
        if (!UUID.test(id) || path !== pendingPath(id)) continue;
        const record = await store.read(path);
        if (!record) continue;
        if (await store.read(receiptPath(id))) {
          await store.remove(path);
        } else {
          if (!record.fields || record.id !== id || record.hash !== hashOf(record.fields)) {
            console.error("WLS inquiry queue record failed validation", mode, id);
            continue;
          }
          items.push(record);
        }
      }
      return { items, cursor: page.cursor ?? null };
    },

    async finish(id, hash, status) {
      if (!UUID.test(id) || !HASH.test(hash) || !["received", "review"].includes(status)) {
        return false;
      }
      const record = await recordFor(id);
      if (record?.hash !== hash) return false;
      if (record.status === "pending") await writeOnce(receiptPath(id), { id, hash, status });
      const receipt = await store.read(receiptPath(id));
      if (receipt?.hash !== hash || receipt.status !== status) return false;
      await store.remove(pendingPath(id));
      return true;
    },
  };
}

export function queueFor(mode) {
  if (!process.env.BLOB_STORE_ID) throw new Error("Private inquiry storage is unavailable");
  const signal = AbortSignal.timeout(18000);
  return makeQueue({
    async read(path) {
      const data = await get(path, { access: "private", useCache: false, abortSignal: signal });
      return data ? readJson(data.stream, 14000) : null;
    },
    async write(path, record) {
      await put(path, JSON.stringify(record), {
        access: "private", addRandomSuffix: false, allowOverwrite: false,
        contentType: "application/json", cacheControlMaxAge: 60, abortSignal: signal,
      });
    },
    async list(prefix, cursor) {
      const result = await list({ prefix, cursor: cursor || undefined, limit: 5, abortSignal: signal });
      return { paths: result.blobs.map(blob => blob.pathname), cursor: result.hasMore ? result.cursor : null };
    },
    async remove(path) {
      await del(path, { abortSignal: signal });
    },
  }, mode);
}
