export async function accept(d, env, send = fetch) {
  const valid = (s, n, max) =>
    typeof s === "string" && s.trim().length >= n && s.length <= max;
  if (
    !d ||
    d.website ||
    !valid(d.name, 2, 90) ||
    !valid(d.message, 5, 1400) ||
    !valid(d.contact, 5, 160) ||
    !valid(d.id, 36, 36) ||
    !/^[a-f0-9-]{36}$/.test(d.id) ||
    !["strategy", "buyer"].includes(d.kind)
  )
    return 400;
  if (
    d.kind === "strategy" &&
    (!valid(d.location, 3, 100) ||
      !valid(d.acres, 1, 20) ||
      !(+d.acres >= 0.01 && +d.acres <= 1e7))
  )
    return 400;
  if (
    d.method === "Phone"
      ? !/^[+0-9 ().-]{10,25}$/.test(d.contact) ||
        d.contact.replace(/\D/g, "").length < 10
      : d.method !== "Email" || !/^\S+@[^@\s]+\.[^@\s]+$/.test(d.contact)
  )
    return 400;
  if (env.VERCEL_ENV !== "production") return 202;
  if (!env.WLS_LOG_URL?.startsWith("https://") || !env.WLS_LOG_TOKEN)
    return 503;
  const fields = Object.fromEntries(
    [
      "id",
      "kind",
      "name",
      "contact",
      "method",
      "location",
      "acres",
      "message",
    ].map((k) => [k, d[k] || ""]),
  );
  if (d.kind === "buyer") {
    fields.location = "";
    fields.acres = "";
  }
  fields.source = [
    "giant-legacy",
    "referral",
    "facebook",
    "instagram",
    "youtube",
  ].includes(d.source)
    ? d.source
    : "direct";
  try {
    const r = await send(env.WLS_LOG_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fields, token: env.WLS_LOG_TOKEN }),
      signal: AbortSignal.timeout(16000),
    });
    if (!r.ok) return 503;
    const ack = await r.json();
    return ack.saved === true && ack.notified === true && ack.id === d.id
      ? 201
      : 503;
  } catch {
    return 503;
  }
}
