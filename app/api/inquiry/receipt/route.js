import { canReadReceipt, inquiryMode, reply } from "../accept.mjs";
import { queueFor } from "../queue.mjs";
import { verifyToken } from "../receipt-token.mjs";

export const maxDuration = 25;

export async function GET(request) {
  const mode = inquiryMode(process.env);
  if (mode === "preview" || mode === "disabled" || !canReadReceipt(request, process.env)) {
    return reply(404);
  }
  try {
    const id = verifyToken(process.env.WLS_INQUIRY_RECEIPT_SECRET, mode, request.headers.get("authorization"));
    if (!id) return reply(401);
    const status = await queueFor(mode).status(id);
    if (status === "missing") return reply(404);
    return reply(200, { id, status });
  } catch {
    return reply(503);
  }
}
