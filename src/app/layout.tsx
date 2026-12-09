import type { Metadata } from "next";
import Link from "next/link";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import { Wordmark } from "@/components/Brand";
import { THEME_SCRIPT, ThemeToggle } from "@/components/ThemeToggle";
import { currentUser } from "@/lib/session";
import { logout } from "./actions/auth";
import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--font-lora", weight: ["500", "600", "700"], style: ["normal", "italic"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: { default: "Aruna HPV Home: tes DNA HPV di rumah", template: "%s · Aruna HPV Home" },
  description: "Tes HPV molekuler sekali pakai yang dipakai sendiri di rumah, dengan hasil yang bisa diverifikasi dokter.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  return (
    <html lang="id" className={`${lora.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} /></head>
      <body className="min-h-screen flex flex-col antialiased">
        <header className="sticky top-0 z-20 border-b border-line bg-surface/60 backdrop-blur-md">
          <nav className="mx-auto max-w-6xl px-4 h-16 flex items-center gap-6">
            <Link href="/" aria-label="Aruna HPV Home, beranda"><Wordmark small /></Link>
            <div className="hidden md:flex gap-6 text-sm font-semibold text-ink/80">
              <Link href="/cara-kerja" className="hover:text-rose">Cara pakai</Link>
              <Link href="/beli" className="hover:text-rose">Beli</Link>
              <Link href="/#unduh" className="hover:text-rose">Aplikasi</Link>
              <Link href="/verifikasi" className="hover:text-rose">Cek sertifikat</Link>
              <Link href="/tentang" className="hover:text-rose">Tentang</Link>
            </div>
            <div className="ml-auto flex items-center gap-2 text-sm">
              <ThemeToggle />
              {user ? (
                <>
                  <Link href="/akun" className="btn btn-ghost whitespace-nowrap !py-2">Akun saya</Link>
                  <form action={logout}><button className="text-mist hover:text-rose px-2">Keluar</button></form>
                </>
              ) : (
                <>
                  <Link href="/masuk" className="px-3 py-2 font-semibold text-ink hover:text-rose">Masuk</Link>
                  <Link href="/beli" className="btn btn-pink !py-2">Beli</Link>
                </>
              )}
            </div>
          </nav>
          <div className="md:hidden flex gap-5 px-4 pb-3 text-sm font-semibold text-ink/80 overflow-x-auto whitespace-nowrap">
            <Link href="/cara-kerja">Cara pakai</Link>
            <Link href="/beli">Beli</Link>
            <Link href="/#unduh">Aplikasi</Link>
            <Link href="/verifikasi">Cek sertifikat</Link>
            <Link href="/tentang">Tentang</Link>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="mt-24 border-t border-line bg-surface/45 backdrop-blur">
          <div className="mx-auto max-w-6xl px-4 py-10 grid gap-6 md:grid-cols-3 text-sm text-mist">
            <div>
              <Wordmark small />
              <p className="mt-2">Tes HPV molekuler di rumah. Prototipe dalam pengembangan; belum memiliki izin edar Kemenkes.</p>
            </div>
            <div className="flex flex-col gap-1">
              <Link href="/cara-kerja">Cara pakai</Link>
              <Link href="/beli">Beli kit</Link>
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
