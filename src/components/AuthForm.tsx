"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { FormState } from "@/app/actions/auth";

type Props = {
  mode: "login" | "signup";
  action: (s: FormState, f: FormData) => Promise<FormState>;
  next?: string;
};

export default function AuthForm({ mode, action, next }: Props) {
  const [state, run, pending] = useActionState(action, undefined);
  const q = next ? `?next=${encodeURIComponent(next)}` : "";
  return (
    <form action={run} className="card p-6 sm:p-8 grid gap-4">
      {next && <input type="hidden" name="next" value={next} />}
      {mode === "signup" && (
        <div>
          <label className="label" htmlFor="name">Nama</label>
          <input className="field" id="name" name="name" required autoComplete="name" />
        </div>
      )}
      <div>
        <label className="label" htmlFor="email">Email</label>
        <input className="field" id="email" name="email" type="email" required autoComplete="email" />
      </div>
      <div>
        <label className="label" htmlFor="password">Kata sandi</label>
        <input className="field" id="password" name="password" type="password" required minLength={mode === "signup" ? 8 : 1}
          autoComplete={mode === "signup" ? "new-password" : "current-password"} />
        {mode === "signup" && <p className="text-xs text-mist mt-1">Minimal 8 karakter.</p>}
      </div>
      {state?.error && <p role="alert" className="text-sm text-bad">{state.error}</p>}
      <button className="btn" disabled={pending}>{pending ? "Memproses..." : mode === "signup" ? "Buat akun" : "Masuk"}</button>
      <p className="text-sm text-mist text-center">
        {mode === "signup" ? <>Sudah punya akun? <Link className="text-rose font-semibold" href={`/masuk${q}`}>Masuk</Link></>
          : <>Belum punya akun? <Link className="text-rose font-semibold" href={`/daftar${q}`}>Daftar</Link></>}
      </p>
    </form>
  );
}
