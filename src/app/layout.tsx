import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { currentUser } from "@/lib/session";
import { logout } from "./actions/auth";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", axes: ["SOFT", "opsz"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: { default: "Aruna: tes HPV di rumah", template: "%s · Aruna" },
  description: "Tes HPV molekuler sekali pakai yang dipakai sendiri di rumah, dengan hasil yang bisa diverifikasi dokter.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  return (
    <html lang="id" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <header className="border-b border-line bg-paper/90 backdrop-blur sticky top-0 z-20">
          <nav className="mx-auto max-w-6xl px-4 h-16 flex items-center gap-6">
            <Link href="/" className="font-display text-2xl font-semibold text-rose">aruna</Link>
            <div className="hidden md:flex gap-5 text-sm font-medium text-ink/80">
              <Link href="/cara-kerja" className="hover:text-rose">Cara kerja</Link>
              <Link href="/beli" className="hover:text-rose">Dapatkan Aruna</Link>
              <Link href="/verifikasi" className="hover:text-rose">Cek sertifikat</Link>
              <Link href="/tentang" className="hover:text-rose">Tentang</Link>
            </div>
            <div className="ml-auto flex items-center gap-2 text-sm">
              {user ? (
                <>
                  <Link href="/akun" className="btn btn-ghost !py-2">Akun saya</Link>
                  <form action={logout}><button className="text-mist hover:text-rose px-2">Keluar</button></form>
                </>
              ) : (
                <>
                  <Link href="/masuk" className="px-3 py-2 font-medium hover:text-rose">Masuk</Link>
                  <Link href="/daftar" className="btn !py-2">Daftar</Link>
                </>
              )}
            </div>
          </nav>
          <div className="md:hidden flex gap-4 px-4 pb-3 text-sm font-medium overflow-x-auto">
            <Link href="/cara-kerja">Cara kerja</Link>
            <Link href="/beli">Dapatkan Aruna</Link>
            <Link href="/verifikasi">Cek sertifikat</Link>
            <Link href="/tentang">Tentang</Link>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-line mt-20">
          <div className="mx-auto max-w-6xl px-4 py-10 grid gap-6 md:grid-cols-3 text-sm text-mist">
            <div>
              <div className="font-display text-xl text-rose">aruna</div>
              <p className="mt-2">Tes HPV molekuler di rumah. Prototipe dalam pengembangan; belum memiliki izin edar Kemenkes.</p>
            </div>
            <div className="flex flex-col gap-1">
              <Link href="/cara-kerja">Cara kerja</Link>
              <Link href="/verifikasi">Cek keaslian sertifikat</Link>
              <Link href="/tentang#faq">Pertanyaan umum</Link>
            </div>
            <p>Data hasil tes adalah data kesehatan dan dilindungi sesuai UU 27/2022 tentang Pelindungan Data Pribadi.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
