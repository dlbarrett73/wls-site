import { accept } from "./accept.mjs";
export async function POST(req) {
  const host=req.headers.get("host")
  const origin=req.headers.get("origin")
  const local=/^(127[.]0[.]0[.]1|localhost)(:[0-9]+)?$/.test(host)
  if (origin!=="https://"+host && !(local && origin==="http://"+host))
    return new Response(null,{status:403})
  if (
    !req.headers.get("content-type")?.startsWith("application/json") ||
    Number(req.headers.get("content-length")) > 12000
  )
    return new Response(null, { status: 400 });
  const d = await req.json().catch(() => null);
  const code = await accept(d, process.env);
  return Response.json(
    code >= 400
      ? { status: "unconfirmed" }
      : { status: code === 202 ? "preview" : "received", id: d.id },
    { status: code, headers: { "Cache-Control": "no-store" } },
  );
}
