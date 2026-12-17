import { timingSafeEqual } from "node:crypto";
import { readJson, reply } from "../inquiry/accept.mjs";
import { HASH, modes, queueFor } from "../inquiry/queue.mjs";

export const maxDuration = 25;

function authorized(request) {
  const token = process.env.WLS_INQUIRY_WORKER_TOKEN ?? "";
  const mode = process.env.WLS_INQUIRY_WORKER_MODE;
  if (!modes.has(mode) || !/^[a-f0-9]{64}$/.test(token)) return false;
  const expected = Buffer.from("Bearer " + token);
  const provided = Buffer.from(request.headers.get("authorization") ?? "");
  return provided.length === expected.length && timingSafeEqual(provided, expected);
}

export async function GET(request) {
  if (!authorized(request)) return reply(401);
  const cursor = new URL(request.url).searchParams.get("cursor");
  if (cursor && cursor.length > 4000) return reply(400);
  try {
    const mode = process.env.WLS_INQUIRY_WORKER_MODE;
    return reply(200, { mode, ...await queueFor(mode).pending(cursor) });
  } catch {
    console.error("WLS inquiry worker queue read failed");
    return reply(503);
  }
}

export async function POST(request) {
  if (!authorized(request)) return reply(401);
  let data;
  try {
    data = await readJson(request.body, 2048);
  } catch {
    return reply(400);
  }
  if (typeof data?.id !== "string" || typeof data?.hash !== "string" || !HASH.test(data.hash)) {
    return reply(400);
  }
  try {
    const acknowledged = await queueFor(process.env.WLS_INQUIRY_WORKER_MODE)
      .finish(data.id, data.hash, data.status);
    return reply(acknowledged ? 200 : 409, { id: data.id, acknowledged });
  } catch {
    console.error("WLS inquiry worker queue acknowledgement failed");
    return reply(503);
  }
}
