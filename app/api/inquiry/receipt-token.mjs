import { createHmac, timingSafeEqual } from "node:crypto";
import { UUID } from "./accept.mjs";

const TOKEN = /^[a-f0-9]{64}$/;

export function issueToken(secret, mode, id) {
  if (!TOKEN.test(secret ?? "")) throw new Error("Receipt signing is unavailable");
  return id + "." + createHmac("sha256", Buffer.from(secret, "hex"))
    .update(mode + ":" + id).digest("hex");
}

export function verifyToken(secret, mode, authorization) {
  if (!authorization?.startsWith("Bearer ")) return null;
  const [id, signature, extra] = authorization.slice(7).split(".");
  if (!UUID.test(id ?? "") || !TOKEN.test(signature ?? "") || extra !== undefined) return null;
  const expected = issueToken(secret, mode, id).split(".")[1];
  return timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(expected, "hex")) ? id : null;
}
