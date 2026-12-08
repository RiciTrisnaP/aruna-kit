"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { MAX_QTY, PRICE, SHIPPING } from "@/lib/product";

export type OrderState = { error?: string } | undefined;

const Schema = z.object({
  quantity: z.coerce.number().int().min(1).max(MAX_QTY),
  name: z.string().trim().min(2, "Isi nama penerima").max(80),
  phone: z.string().trim().regex(/^(\+62|62|0)8[0-9]{7,12}$/, "Nomor HP tidak valid (contoh 0812xxxxxxx)"),
  email: z.string().trim().toLowerCase().email("Email tidak valid"),
  address: z.string().trim().min(8, "Isi alamat lengkap").max(300),
  city: z.string().trim().min(2, "Isi kota").max(80),
  postcode: z.string().trim().regex(/^[0-9]{5}$/, "Kode pos 5 angka"),
  payment: z.enum(["QRIS", "VA", "EWALLET"], { message: "Pilih metode pembayaran" }),
});

const orderNumber = () => {
  const d = new Date();
  const ymd = `${d.getFullYear() % 100}`.padStart(2, "0") + `${d.getMonth() + 1}`.padStart(2, "0") + `${d.getDate()}`.padStart(2, "0");
  return `ARN-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
};

export async function placeOrder(_: OrderState, form: FormData): Promise<OrderState> {
  const parsed = Schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const o = parsed.data;
  const number = orderNumber();
  await db.order.create({
    data: { ...o, number, unitPrice: PRICE, shipping: SHIPPING, total: o.quantity * PRICE + SHIPPING },
  });
  redirect(`/beli/pesanan/${number}`);
}
