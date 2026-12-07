"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { getSession } from "@/lib/session";
import { secretMatches } from "@/lib/crypto";

export type ClaimState = { error?: string; ok?: string } | undefined;

/** Link a kit to the logged-in account. Needs the kit-card secret, so a serial alone is not enough. */
export async function claimKit(_: ClaimState, form: FormData): Promise<ClaimState> {
  const session = await getSession();
  if (!session) return { error: "Silakan masuk terlebih dahulu" };
  const serial = String(form.get("serial") ?? "").trim().toUpperCase();
  const secret = String(form.get("secret") ?? "").trim().toUpperCase();
  if (!serial || !secret) return { error: "Isi nomor seri dan kode rahasia dari kartu kit" };

  const kit = await db.kit.findUnique({ where: { serial } });
  // one message for "no such kit" and "wrong secret", so serials cannot be probed
  if (!kit || !secretMatches(secret, kit.secretHash)) return { error: "Nomor seri atau kode rahasia tidak cocok" };
  if (kit.ownerId && kit.ownerId !== session.userId) return { error: "Kit ini sudah terdaftar di akun lain" };
  if (kit.ownerId === session.userId) return { ok: `Kit ${kit.serial} sudah ada di akun Anda` };

  await db.kit.update({ where: { id: kit.id }, data: { ownerId: session.userId, registeredAt: new Date() } });
  revalidatePath("/akun");
  return { ok: `Kit ${kit.serial} berhasil didaftarkan ke akun Anda` };
}
