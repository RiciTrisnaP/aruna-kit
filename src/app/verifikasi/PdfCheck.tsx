"use client";

import { useActionState } from "react";
import Link from "next/link";
import { checkPdf } from "./actions";

export default function PdfCheck() {
  const [state, run, pending] = useActionState(checkPdf, undefined);
  return (
    <form action={run} className="card p-6 grid gap-3 content-start">
      <h2 className="text-2xl font-semibold">Dengan berkas PDF</h2>
      <p className="text-sm text-mist">Unggah PDF yang Anda terima untuk memastikan isinya sama persis dengan yang diterbitkan.</p>
      <label className="label" htmlFor="file">Berkas sertifikat (PDF)</label>
      <input className="field" id="file" name="file" type="file" accept="application/pdf" required />
      <button className="btn" disabled={pending}>{pending ? "Memeriksa..." : "Periksa berkas"}</button>
      {state?.kind === "error" && <p role="alert" className="text-sm text-bad">{state.message}</p>}
      {state?.kind === "nomatch" && (
        <div role="status" className="rounded-2xl border border-bad/40 bg-bad/5 p-4 text-sm">
          <p className="font-semibold text-bad">Tidak cocok dengan sertifikat mana pun</p>
          <p className="mt-1 text-ink/80">Berkas ini bukan sertifikat yang diterbitkan Aruna, atau isinya sudah diubah.</p>
        </div>
      )}
      {state?.kind === "match" && (
        <div role="status" className={`rounded-2xl border p-4 text-sm ${state.revoked ? "border-bad/40 bg-bad/5" : "border-good/40 bg-good/5"}`}>
          <p className={`font-semibold ${state.revoked ? "text-bad" : "text-good"}`}>{state.revoked ? "Asli, tetapi sudah dicabut" : "Asli dan tidak diubah"}</p>
          <p className="mt-1 text-ink/80">Kode <Link className="font-mono font-semibold" href={`/verifikasi/${state.code}`}>{state.code}</Link>, terbit {new Date(state.issuedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}.</p>
        </div>
      )}
    </form>
  );
}
