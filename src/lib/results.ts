import "server-only";
import { z } from "zod";
import { db } from "./db";
import { certificateCode, deviceSignatureValid, sha256Hex } from "./crypto";
import { buildCertificatePdf } from "./certificate";

// The record the device builds at the end of a run and the secure element signs. It travels as the
// exact JSON string that was signed, next to the signature, so nothing is re-serialised.
export const RecordSchema = z.object({
  v: z.literal(1),
  serial: z.string().min(3),
  fw: z.string(),
  lot: z.string(),
  run: z.number().int().positive(),
  ch: z.object({ hpv1618: z.boolean(), poolA: z.boolean(), poolB: z.boolean(), ctrl: z.boolean() }),
  raw: z.array(z.number()).optional(),
});

export class ResultError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

/** Check a signed record from a device and, if it holds, store it and issue its certificate. */
export async function ingestSignedResult(record: string, signatureB64: string) {
  let parsed;
  try {
    parsed = RecordSchema.parse(JSON.parse(record));
  } catch {
    throw new ResultError(400, "Format data hasil tidak dikenali");
  }
  const kit = await db.kit.findUnique({ where: { serial: parsed.serial }, include: { owner: true } });
  if (!kit) throw new ResultError(404, "Nomor seri alat tidak terdaftar di pabrik");
  if (!deviceSignatureValid(kit.publicKeyPem, record, signatureB64))
    throw new ResultError(422, "Tanda tangan alat tidak valid: data tidak berasal dari alat ini atau sudah diubah");
  if (!kit.owner) throw new ResultError(409, "Kit belum didaftarkan ke akun mana pun");
  // a kit is single use: its device reports one test, so a kit with a result takes no other
  const used = await db.testResult.findFirst({ where: { kitId: kit.id }, select: { runCounter: true } });
  if (used?.runCounter === parsed.run) throw new ResultError(409, "Hasil tes ini sudah pernah diunggah");
  if (used) throw new ResultError(409, "Kit ini sudah dipakai: satu kit hanya untuk satu kali tes");

  const testedAt = new Date();
  const result = { valid: parsed.ch.ctrl, hpv1618: parsed.ch.hpv1618, otherHr: parsed.ch.poolA || parsed.ch.poolB };
  const code = certificateCode();
  const pdf = await buildCertificatePdf({
    code, ownerName: kit.owner.name, serial: kit.serial, variant: kit.variant, testedAt, issuedAt: testedAt, result,
  });
  return db.testResult.create({
    data: {
      kitId: kit.id, runCounter: parsed.run, firmware: parsed.fw, ...result,
      rawJson: record, signatureB64, testedAt,
      certificate: { create: { code, pdf: Buffer.from(pdf), pdfSha256: sha256Hex(pdf), issuedAt: testedAt } },
    },
    include: { certificate: { select: { code: true } } },
  });
}
