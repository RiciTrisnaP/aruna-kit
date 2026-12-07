"use client";

import { useActionState } from "react";
import { joinWaitlist } from "./actions";

export default function WaitlistForm() {
  const [state, run, pending] = useActionState(joinWaitlist, undefined);
  if (state?.ok) {
    return (
      <div className="card p-8" role="status">
        <h2 className="text-3xl font-semibold">Anda sudah di antrean</h2>
        <p className="mt-3 text-ink/80">{state.ok}</p>
      </div>
    );
  }
  return (
    <form action={run} className="card p-6 sm:p-8 grid gap-4">
      <h2 className="text-3xl font-semibold">Daftar antrean</h2>
      <div>
        <label className="label" htmlFor="w-email">Email</label>
        <input className="field" id="w-email" name="email" type="email" required autoComplete="email" />
      </div>
      <div>
        <label className="label" htmlFor="w-name">Nama (opsional)</label>
        <input className="field" id="w-name" name="name" autoComplete="name" />
      </div>
      <div>
        <label className="label" htmlFor="w-city">Kota (opsional)</label>
        <input className="field" id="w-city" name="city" autoComplete="address-level2" />
      </div>
      <label className="flex gap-3 text-sm text-ink/80">
        <input type="checkbox" name="consent" required className="mt-1 accent-[var(--color-rose)]" />
        Saya setuju dihubungi lewat email tentang ketersediaan Aruna.
      </label>
      {state?.error && <p role="alert" className="text-sm text-bad">{state.error}</p>}
      <button className="btn" disabled={pending}>{pending ? "Menyimpan..." : "Daftar antrean"}</button>
    </form>
  );
}
