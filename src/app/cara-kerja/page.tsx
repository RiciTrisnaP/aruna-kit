import Image from "next/image";
import Link from "next/link";
import { ResultPanel } from "@/components/ResultPanel";
import { READINGS, STATUS_LIGHTS, STEPS } from "@/lib/product";

export const metadata = { title: "Cara pakai" };

const tone = { good: "text-good", bad: "text-bad", warn: "text-[#c76a00]", info: "text-mist" } as const;

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <header className="max-w-3xl">
        <p className="eyebrow">Cara pakai</p>
        <h1 className="mt-3 text-5xl font-bold leading-tight">Enam langkah, sekitar 45 menit, di kamar mandi Anda sendiri</h1>
        <p className="mt-5 text-lg">
          Semua yang Anda butuhkan ada di dalam kotak. Siapkan HP dengan aplikasi Aruna, cari tempat yang datar,
          dan ikuti langkah di bawah. Petunjuk yang sama juga tercetak di dalam kit.
        </p>
      </header>

      <ol className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.t}>
            <div className="relative overflow-hidden rounded-[26px] shadow-[0_24px_48px_-30px_rgb(28_42_110/.45)]">
              <Image src={`/cara-pakai/${i + 1}.svg`} alt="" width={480} height={360} className="w-full" unoptimized />
              <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-ink font-display text-lg font-bold text-white">{i + 1}</span>
            </div>
            <h2 className="mt-5 text-2xl font-bold">{s.t}</h2>
            <p className="mt-2 leading-relaxed">{s.d}</p>
          </li>
        ))}
      </ol>

      <section id="membaca-hasil" className="mt-24 scroll-mt-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">Membaca hasil</p>
            <h2 className="mt-3 text-4xl font-bold leading-tight">Lima lampu di panel hasil</h2>
            <p className="mt-4">
              Lampu <strong className="text-ink">Done</strong> menyala saat tes selesai. Lampu lain di bawahnya
              menunjukkan apa yang ditemukan. Hasil yang sama, dengan tanda tangan digital alat, muncul di aplikasi.
            </p>
            <dl className="mt-8 grid gap-4 border-t border-line pt-6 text-sm">
              {STATUS_LIGHTS.map((s) => (
                <div key={s.k}><dt className="font-bold text-ink">{s.k}</dt><dd className="mt-0.5">{s.d}</dd></div>
              ))}
            </dl>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {READINGS.map((r) => (
              <div key={r.t} className="rounded-[22px] border border-line bg-white p-6">
                <ResultPanel lit={r.lit} blink={r.blink} className="w-44" />
                <h3 className={`mt-5 text-xl font-bold ${tone[r.tone]}`}>{r.t}</h3>
                <p className="mt-2 text-sm leading-relaxed">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-24 grid gap-8 rounded-[28px] bg-white/70 p-8 sm:p-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Setelah selesai</h2>
          <p className="mt-3">
            Geser tutup baterai di belakang alat dan keluarkan dua baterai AA untuk didaur ulang. Alat, vial dan
            swab dibungkus kantong plastik tertutup, lalu dibuang seperti pembalut bekas.
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-bold">Hasil positif?</h2>
          <p className="mt-3">
            Positif berarti ditemukan HPV, bukan kanker. Tunjukkan sertifikat di aplikasi kepada dokter: kode di
            sertifikat bisa dicek keasliannya di <Link href="/verifikasi" className="font-semibold text-rose underline-offset-4 hover:underline">halaman verifikasi</Link>.
          </p>
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/beli" className="btn btn-pink">Beli Aruna</Link>
        <Link href="/tentang#faq" className="btn btn-ghost">Pertanyaan umum</Link>
      </div>
    </div>
  );
}
