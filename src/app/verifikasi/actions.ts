"use server";

import { db } from "@/lib/db";
import { sha256Hex } from "@/lib/crypto";

export type FileCheck =
  | { kind: "match"; code: string; issuedAt: string; revoked: boolean }
  | { kind: "nomatch" }
  | { kind: "error"; message: string }
  | undefined;

/** Compare an uploaded PDF with the issued ones by SHA-256: any change to the file breaks the match. */
export async function checkPdf(_: FileCheck, form: FormData): Promise<FileCheck> {
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return { kind: "error", message: "Pilih berkas PDF sertifikat" };
  if (file.size > 5_000_000) return { kind: "error", message: "Berkas terlalu besar (maksimal 5 MB)" };
  const hash = sha256Hex(new Uint8Array(await file.arrayBuffer()));
  const cert = await db.certificate.findFirst({ where: { pdfSha256: hash }, select: { code: true, issuedAt: true, revoked: true } });
  if (!cert) return { kind: "nomatch" };
  return { kind: "match", code: cert.code, issuedAt: cert.issuedAt.toISOString(), revoked: cert.revoked };
}
