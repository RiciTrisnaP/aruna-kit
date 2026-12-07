import { ingestSignedResult, ResultError } from "@/lib/results";

/**
 * Upload of a signed result record, sent by the Aruna phone app after it reads the device.
 * Body: { "record": "<the exact JSON string the device signed>", "signature": "<base64 r||s>" }.
 * Trust comes from the device signature (checked against the key registered at the factory),
 * not from who sends it.
 */
export async function POST(req: Request) {
  let body: { record?: unknown; signature?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Body harus JSON" }, { status: 400 });
  }
  if (typeof body.record !== "string" || typeof body.signature !== "string" || body.record.length > 8000)
    return Response.json({ error: "record dan signature wajib berupa teks" }, { status: 400 });
  try {
    const r = await ingestSignedResult(body.record, body.signature);
    return Response.json({ ok: true, certificate: r.certificate?.code }, { status: 201 });
  } catch (e) {
    if (e instanceof ResultError) return Response.json({ error: e.message }, { status: e.status });
    throw e;
  }
}
