"use client";

import { startTransition, useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { claimKit } from "@/app/akun/actions";

const KEY = "aruna-pending-kit";

export default function ClaimFromQr({ serial, loggedIn }: { serial: string; loggedIn: boolean }) {
  const [secret, setSecret] = useState<string | null>(null);
  const [state, run, pending] = useActionState(claimKit, undefined);

  // The secret arrives in the #fragment. Keep it in this tab only while the person logs in.
  useEffect(() => {
    const fromHash = decodeURIComponent(window.location.hash.slice(1));
    let s = fromHash || null;
    try {
      if (fromHash) {
        sessionStorage.setItem(KEY, JSON.stringify({ serial, secret: fromHash }));
        history.replaceState(null, "", window.location.pathname);   // drop it from the address bar
      } else {
        const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
        if (saved?.serial === serial) s = saved.secret;
      }
    } catch { /* storage blocked: the secret still works for this page view */ }
    setSecret(s);
  }, [serial]);

  useEffect(() => {
    if (state?.ok) { try { sessionStorage.removeItem(KEY); } catch {} }
  }, [state]);

  if (secret === null) {
    return <div className="card p-6 text-ink/80">Kode rahasia tidak ditemukan. Pindai ulang kode QR di kartu kit, atau daftarkan kit secara manual dari halaman <Link className="text-rose font-semibold" href="/akun">Akun saya</Link>.</div>;
  }
  if (!loggedIn) {
    const next = encodeURIComponent(`/k/${serial}`);
    return (
      <div className="card p-6 grid gap-4">
        <p>Masuk atau buat akun dulu. Setelah itu Anda kembali ke halaman ini dan kit langsung terdaftar.</p>
        <div className="flex gap-3">
          <Link className="btn" href={`/daftar?next=${next}`}>Buat akun</Link>
          <Link className="btn btn-ghost" href={`/masuk?next=${next}`}>Masuk</Link>
        </div>
      </div>
    );
  }
  if (state?.ok) {
    return (
      <div className="card p-6 grid gap-4" role="status">
        <p className="text-good font-semibold">{state.ok}</p>
        <Link className="btn" href="/akun">Lihat akun saya</Link>
      </div>
    );
  }
  return (
    <div className="card p-6 grid gap-4">
      <p>Kit <strong>{serial}</strong> siap didaftarkan ke akun Anda.</p>
      {state?.error && <p role="alert" className="text-sm text-bad">{state.error}</p>}
      <button className="btn" disabled={pending} onClick={() => {
        const f = new FormData();
        f.set("serial", serial);
        f.set("secret", secret);
        startTransition(() => run(f));
      }}>{pending ? "Mendaftarkan..." : "Daftarkan ke akun saya"}</button>
    </div>
  );
}
