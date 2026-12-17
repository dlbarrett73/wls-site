import { handleInquiry } from "./accept.mjs";
import { queueFor } from "./queue.mjs";
import { issueToken } from "./receipt-token.mjs";

export const maxDuration = 25;

export function POST(request) {
  return handleInquiry(request, process.env, {
    token: (mode, id) => issueToken(process.env.WLS_INQUIRY_RECEIPT_SECRET, mode, id),
    submit: (mode, fields) => queueFor(mode).submit(fields),
  });
}
