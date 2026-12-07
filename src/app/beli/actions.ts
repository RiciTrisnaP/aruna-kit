"use server";

import { z } from "zod";
import { db } from "@/lib/db";

export type WaitlistState = { error?: string; ok?: string } | undefined;

const Schema = z.object({
  email: z.string().trim().toLowerCase().email("Email tidak valid"),
  name: z.string().trim().max(80).optional(),
  city: z.string().trim().max(80).optional(),
  consent: z.literal("on", { message: "Centang persetujuan untuk dihubungi" }),
});

export async function joinWaitlist(_: WaitlistState, form: FormData): Promise<WaitlistState> {
  const parsed = Schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { email, name, city } = parsed.data;
  await db.waitlistEntry.upsert({ where: { email }, update: { name, city }, create: { email, name, city } });
  return { ok: "Terima kasih! Kami akan mengabari Anda saat Aruna tersedia." };
}
