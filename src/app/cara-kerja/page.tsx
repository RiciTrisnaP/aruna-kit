import Link from "next/link";
import { ResultPanel } from "@/components/ResultPanel";
import { StepFigure } from "@/components/StepFigure";
import { GUIDE, READINGS, STATUS_LIGHTS } from "@/lib/product";

export const metadata = { title: "Cara pakai" };

const tone = { good: "text-good", bad: "text-bad", warn: "text-[#c76a00] dark:text-[#ffb35c]", info: "text-mist" } as const;

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <header className="max-w-3xl">
        <p className="eyebrow">Cara pakai</p>
        <h1 className="mt-3 text-5xl font-bold leading-tight">Petunjuk lengkap, langkah demi langkah</h1>
        <p className="mt-5 text-lg">
          Empat bagian, sekitar satu jam termasuk menunggu. Baca sampai habis sebelum mulai. Gambar di sini dibuat
          dari model 3D kit yang sama dengan yang Anda terima.
        </p>
        <nav aria-label="Bagian petunjuk" className="mt-8 flex flex-wrap gap-2">
          {GUIDE.map((g) => (
            <a key={g.k} href={`#${g.k}`} className="rounded-full border border-line bg-surface/70 px-4 py-2 text-sm font-semibold text-ink hover:border-rose hover:text-rose">
              <span className="text-rose">{g.k}</span> {g.t} <span className="font-normal text-mist">· {g.time}</span>
            </a>
          ))}
        </nav>
      </header>

      <div className="mt-16 grid gap-20">
        {GUIDE.map((g) => (
          <section key={g.k} id={g.k} className="scroll-mt-24">
            <div className="flex items-baseline gap-4 border-b-2 border-ink pb-3">
              <span className="font-display text-4xl font-bold text-rose">{g.k}</span>
              <h2 className="text-3xl font-bold">{g.t}</h2>
              <span className="ml-auto text-sm font-semibold text-mist">{g.time}</span>
            </div>
            <ol className="mt-10 grid gap-16">
              {g.steps.map((st, i) => (
                <li key={st.t} id={`${g.k}${i + 1}`} className="grid scroll-mt-24 items-center gap-8 md:grid-cols-[1.1fr_1fr]">
                  <StepFigure src={st.img} render={st.render} marks={st.marks} n={`${g.k}${i + 1}`} />
                  <div>
                    <h3 className="text-2xl font-bold">{st.t}</h3>
                    <ol className="mt-4 grid gap-3">
                      {st.do.map((d, j) => (
                        <li key={j} className="flex gap-3 leading-relaxed">
                          <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-ink/10 text-[0.7rem] font-bold text-ink">{j + 1}</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ol>
                    {st.note && (
                      <p className={`mt-5 flex gap-3 rounded-2xl p-4 text-sm leading-relaxed ${st.note.tone === "warn"
                        ? "bg-rose/10 text-ink" : "bg-blue/10 text-ink"}`}>
                        <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold text-white ${st.note.tone === "warn" ? "bg-rose" : "bg-blue"}`} aria-hidden>
                          {st.note.tone === "warn" ? "!" : "i"}
                        </span>
                        <span><strong className="sr-only">{st.note.tone === "warn" ? "Penting: " : "Catatan: "}</strong>{st.note.text}</span>
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <section id="membaca-hasil" className="mt-24 scroll-mt-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">D · Membaca lampu hasil</p>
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
              <div key={r.t} className="rounded-[22px] border border-line bg-surface p-6">
                <ResultPanel lit={r.lit} blink={r.blink} className="w-44" />
                <h3 className={`mt-5 text-xl font-bold ${tone[r.tone]}`}>{r.t}</h3>
                <p className="mt-2 text-sm leading-relaxed">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-24 grid gap-8 rounded-[28px] bg-surface/70 p-8 sm:p-10 md:grid-cols-2">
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
