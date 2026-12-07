import "server-only";
import { createHash, createPublicKey, randomInt, verify, timingSafeEqual } from "node:crypto";

export const sha256Hex = (data: string | Uint8Array) => createHash("sha256").update(data).digest("hex");

/** Constant-time check of a kit-card secret against its stored SHA-256. */
export function secretMatches(secret: string, storedHex: string) {
  const a = Buffer.from(sha256Hex(secret.trim()), "hex");
  const b = Buffer.from(storedHex, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Verify the device's signature over the result record. The secure element (ATECC608B) signs with
 * ECDSA P-256 over SHA-256; the signature arrives as base64 of the raw 64-byte r||s form.
 */
export function deviceSignatureValid(publicKeyPem: string, record: string, signatureB64: string) {
  try {
    const key = createPublicKey(publicKeyPem);
    return verify("sha256", Buffer.from(record, "utf8"), { key, dsaEncoding: "ieee-p1363" },
      Buffer.from(signatureB64, "base64"));
  } catch {
    return false;
  }
}

/** A short code for certificates, easy to read out: ARN-XXXX-XXXX (no 0/O/1/I). */
export function certificateCode() {
  const abc = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const part = () => Array.from({ length: 4 }, () => abc[randomInt(abc.length)]).join("");
  return `ARN-${part()}-${part()}`;
}
