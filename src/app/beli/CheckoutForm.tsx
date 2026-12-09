"use client";

import { useActionState, useState } from "react";
import { placeOrder } from "./actions";
import { MAX_QTY, PRICE, SHIPPING, rupiah } from "@/lib/product";

const METHODS = [
  { v: "QRIS", t: "QRIS", d: "Bayar dari aplikasi bank atau e-wallet apa pun" },
  { v: "VA", t: "Transfer virtual account", d: "BCA, BNI, BRI, Mandiri, Permata" },
  { v: "EWALLET", t: "E-wallet", d: "GoPay, OVO, DANA, ShopeePay" },
];

export default function CheckoutForm() {
  const [state, run, pending] = useActionState(placeOrder, undefined);
  const [qty, setQty] = useState(1);
  const total = qty * PRICE + SHIPPING;
  return (
    <form action={run} className="rounded-[26px] border border-line bg-surface p-6 sm:p-8">
      <h2 className="text-2xl font-bold">Pesan kit</h2>

      <div className="mt-6 flex items-center justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="font-semibold text-ink">Aruna HPV Home</p>
          <p className="text-sm text-mist">1 tes per kit · {rupiah(PRICE)}</p>
        </div>
        <div className="flex items-center rounded-full border border-line" role="group" aria-label="Jumlah kit">
          <button type="button" className="size-10 text-lg text-ink disabled:opacity-30" disabled={qty <= 1}
            onClick={() => setQty((q) => q - 1)} aria-label="Kurangi">−</button>
          <span className="w-8 text-center font-bold text-ink" aria-live="polite">{qty}</span>
          <button type="button" className="size-10 text-lg text-ink disabled:opacity-30" disabled={qty >= MAX_QTY}
            onClick={() => setQty((q) => q + 1)} aria-label="Tambah">+</button>
        </div>
        <input type="hidden" name="quantity" value={qty} />
      </div>

      <fieldset className="mt-6 grid gap-4">
        <legend className="mb-3 font-semibold text-ink">Dikirim ke</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label" htmlFor="o-name">Nama penerima</label><input className="field" id="o-name" name="name" required autoComplete="name" /></div>
          <div><label className="label" htmlFor="o-phone">Nomor HP</label><input className="field" id="o-phone" name="phone" type="tel" required autoComplete="tel" placeholder="0812…" /></div>
        </div>
        <div><label className="label" htmlFor="o-email">Email</label><input className="field" id="o-email" name="email" type="email" required autoComplete="email" /></div>
        <div><label className="label" htmlFor="o-address">Alamat</label><textarea className="field min-h-20" id="o-address" name="address" required autoComplete="street-address" /></div>
        <div className="grid grid-cols-[1fr_8rem] gap-4">
          <div><label className="label" htmlFor="o-city">Kota</label><input className="field" id="o-city" name="city" required autoComplete="address-level2" /></div>
          <div><label className="label" htmlFor="o-post">Kode pos</label><input className="field" id="o-post" name="postcode" required inputMode="numeric" autoComplete="postal-code" /></div>
        </div>
        <p className="text-xs text-mist">Dikemas tanpa tulisan di luar paket.</p>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="mb-3 font-semibold text-ink">Pembayaran</legend>
        <div className="grid gap-2">
          {METHODS.map((m, i) => (
            <label key={m.v} className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line p-4 has-[:checked]:border-rose has-[:checked]:bg-rose/5">
              <input type="radio" name="payment" value={m.v} defaultChecked={i === 0} className="mt-1 accent-[var(--color-rose)]" />
              <span><span className="block font-semibold text-ink">{m.t}</span><span className="block text-sm text-mist">{m.d}</span></span>
            </label>
          ))}
        </div>
      </fieldset>

      <dl className="mt-8 grid gap-2 border-t border-line pt-6 text-sm">
        <div className="flex justify-between"><dt>{qty} × kit</dt><dd>{rupiah(qty * PRICE)}</dd></div>
        <div className="flex justify-between"><dt>Ongkos kirim</dt><dd>{SHIPPING ? rupiah(SHIPPING) : "Gratis"}</dd></div>
        <div className="flex justify-between pt-2 text-lg font-bold text-ink"><dt>Total</dt><dd>{rupiah(total)}</dd></div>
      </dl>

      {state?.error && <p role="alert" className="mt-4 text-sm text-bad">{state.error}</p>}
      <button className="btn btn-pink mt-6 w-full !py-4 text-base" disabled={pending}>
        {pending ? "Memproses…" : `Bayar ${rupiah(total)}`}
      </button>
    </form>
  );
}
