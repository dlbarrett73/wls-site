export const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const SOURCES = new Set(["giant-legacy", "referral", "facebook", "instagram", "youtube"]);
const MAX_REQUEST_BYTES = 12000;

export async function readJson(stream, limit) {
  if (!stream) throw new SyntaxError("Missing JSON body");
  const reader = stream.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode());
      bytes += value.byteLength;
      if (bytes > limit) throw new RangeError("Body size limit");
      text += decoder.decode(value, { stream: true });
    }
  } catch (error) {
    void reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
}

export function submission(d) {
  const valid = (s, min, max) =>
    typeof s === "string" && s.trim().length >= min && s.length <= max;
  if (
    !d || typeof d !== "object" ||
    (d.website != null && d.website !== "") ||
    typeof d.id !== "string" || !UUID.test(d.id) ||
    !["strategy", "buyer"].includes(d.kind) ||
    !valid(d.name, 2, 90) || !valid(d.message, 5, 1400) ||
    !valid(d.contact, 5, 160)
  ) return null;

  const contactOK = d.method === "Phone"
    ? /^[+0-9 ().-]{10,25}$/.test(d.contact) && d.contact.replace(/\D/g, "").length >= 10
    : d.method === "Email" && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.contact);
  if (!contactOK) return null;

  if (d.kind === "strategy" && (
    !valid(d.location, 3, 100) || !valid(d.acres, 1, 20) ||
    !/^\d+(?:\.\d+)?$/.test(d.acres) ||
    Number(d.acres) < 0.01 || Number(d.acres) > 10000000
  )) return null;

  return {
    id: d.id,
    kind: d.kind,
    name: d.name,
    contact: d.contact,
    method: d.method,
    location: d.kind === "strategy" ? d.location : "",
    acres: d.kind === "strategy" ? d.acres : "",
    message: d.message,
    source: SOURCES.has(d.source) ? d.source : "direct",
  };
}

export function inquiryMode(env) {
  if (env.VERCEL_ENV === "production") {
    return env.WLS_INQUIRY_MODE === "production" ? "production" : "disabled";
  }
  if (env.VERCEL_ENV === "preview" && env.WLS_INQUIRY_MODE === "qualification") {
    return "qualification";
  }
  return "preview";
}

export function qualificationFields(fields) {
  return fields.name.startsWith("WLS RC ") && (
    fields.method === "Email"
      ? fields.contact.endsWith("@example.invalid")
      : /^202-555-01\d{2}$/.test(fields.contact)
  );
}

function originFor(req) {
  const host = req.headers.get("host") ?? "";
  if (/^(localhost|127\.0\.0\.1)(:[0-9]+)?$/.test(host)) return "http://" + host;
  if (!/^[a-z0-9.-]+$/i.test(host)) return "";
  return "https://" + host.toLowerCase();
}

export function canReadReceipt(req, env) {
  return Boolean(env.WLS_INQUIRY_ORIGIN) && originFor(req) === env.WLS_INQUIRY_ORIGIN;
}

export function reply(status, data = { status: "unconfirmed" }) {
  return Response.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function handleInquiry(req, env, services) {
  const origin = originFor(req);
  if (!origin || req.headers.get("origin") !== origin) return reply(403);
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers.get("content-type") ?? "")) {
    return reply(400, { status: "invalid" });
  }
  if (Number(req.headers.get("content-length")) > MAX_REQUEST_BYTES) {
    return reply(413, { status: "invalid" });
  }

  let data;
  try {
    data = await readJson(req.body, MAX_REQUEST_BYTES);
  } catch (error) {
    return reply(error instanceof RangeError ? 413 : 400, { status: "invalid" });
  }
  const fields = submission(data);
  if (!fields) return reply(400, { status: "invalid" });
  const mode = inquiryMode(env);
  if (mode === "preview") return reply(202, { status: "preview", id: fields.id });
  if (mode === "disabled" || !env.WLS_INQUIRY_ORIGIN) return reply(503);
  if (origin !== env.WLS_INQUIRY_ORIGIN) return reply(403);
  if (mode === "qualification" && !qualificationFields(fields)) {
    return reply(400, { status: "invalid" });
  }

  try {
    const receipt = services.token(mode, fields.id);
    const status = await services.submit(mode, fields);
    if (status === "received") return reply(201, { status, id: fields.id });
    if (status === "pending") return reply(202, { status, id: fields.id, receipt });
    if (status === "review") return reply(202, { status, id: fields.id });
    return reply(409, { status: "conflict" });
  } catch {
    return reply(503);
  }
}
