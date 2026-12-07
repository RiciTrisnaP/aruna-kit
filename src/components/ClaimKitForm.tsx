"use client";

import { useActionState } from "react";
import { claimKit } from "@/app/akun/actions";

/** Manual kit registration: the serial and secret are printed under the QR on the kit card. */
export default function ClaimKitForm() {
  const [state, run, pending] = useActionState(claimKit, undefined);
  return (
    <form action={run} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] items-end">
      <div>
        <label className="label" htmlFor="serial">Nomor seri</label>
        <input className="field uppercase" id="serial" name="serial" placeholder="ARN-B-000000" required />
      </div>
      <div>
        <label className="label" htmlFor="secret">Kode rahasia</label>
        <input className="field uppercase" id="secret" name="secret" required autoComplete="off" />
      </div>
      <button className="btn" disabled={pending}>{pending ? "Memeriksa..." : "Daftarkan"}</button>
      {state?.error && <p role="alert" className="sm:col-span-3 text-sm text-bad">{state.error}</p>}
      {state?.ok && <p role="status" className="sm:col-span-3 text-sm text-good">{state.ok}</p>}
    </form>
  );
}
