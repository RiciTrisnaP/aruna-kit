import Link from "next/link";

const explore = process.env.NEXT_PUBLIC_EXPLORE_URL;

const steps = [
  { n: "1", t: "Ambil sampel sendiri", d: "Swab vagina di rumah, aduk swab di vial yang sudah terpasang di alat." },
  { n: "2", t: "Tekan vial sampai klik", d: "Alat menyala sendiri, memanaskan sampel dan membaca hasilnya. Sekitar 45 menit." },
  { n: "3", t: "Baca dan simpan hasil", d: "Lampu hasil di alat, lalu sertifikat bertanda tangan digital di akun Anda." },
];

const facts = [
  { k: "36.633", v: "kasus baru kanker serviks per tahun di Indonesia" },
  { k: "87%", v: "kanker serviks invasif disebabkan HPV 16 atau 18" },
  { k: "±70%", v: "kasus terdiagnosis di stadium lanjut" },
];

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 grid gap-10 md:grid-cols-[1.1fr_1fr] items-center">
        <div>
          <p className="eyebrow">Tes HPV molekuler di rumah</p>
          <h1 className="mt-4 text-5xl sm:text-6xl font-semibold leading-[1.02]">
            Skrining HPV dalam <em className="text-rose not-italic italic">genggaman</em>.
          </h1>
          <p className="mt-6 text-lg text-ink/80 max-w-xl">
            Aruna adalah tes HPV sekali pakai yang Anda lakukan sendiri, tanpa antre dan tanpa laboratorium.
            Hasilnya ditandatangani secara digital, sehingga dokter Anda bisa memastikan keasliannya.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/beli" className="btn">Daftar antrean</Link>
            <Link href="/cara-kerja" className="btn btn-ghost">Lihat cara kerjanya</Link>
          </div>
          <p className="mt-4 text-sm text-mist">Aruna masih dalam pengembangan dan belum dijual.</p>
        </div>
        <div className="card p-8 relative overflow-hidden">
          <div className="absolute -right-16 -top-16 size-56 rounded-full bg-rose-soft/40" aria-hidden />
          <p className="eyebrow">Hasil yang bisa diverifikasi</p>
          <div className="mt-4 grid gap-3">
            {["HPV 16/18", "HPV risiko tinggi lain", "Negatif"].map((r, i) => (
              <div key={r} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3">
                <span className={`size-3 rounded-full ${i === 2 ? "bg-good" : "bg-rose"}`} aria-hidden />
                <span className="font-medium">{r}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-mist">Lima reaksi LAMP di satu alat: HPV 16/18, dua kelompok tipe risiko tinggi lain, kontrol sampel, dan blanko.</p>
        </div>
      </section>

      <section className="bg-card border-y border-line">
        <div className="mx-auto max-w-6xl px-4 py-16 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n}>
              <div className="font-display text-4xl text-rose">{s.n}</div>
              <h2 className="mt-2 text-2xl font-semibold">{s.t}</h2>
              <p className="mt-2 text-ink/75">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="eyebrow">Kenapa Aruna</p>
        <h2 className="mt-3 text-4xl font-semibold max-w-2xl">Kanker serviks bisa dicegah, tapi skrining masih sulit dijangkau.</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.k} className="card p-6">
              <div className="font-display text-4xl text-rose">{f.k}</div>
              <p className="mt-2 text-sm text-ink/75">{f.v}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-mist">Sumber: ICO/IARC HPV Information Centre, Indonesia 2023; WHO Indonesia, November 2024.</p>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="card p-8 sm:p-12 grid gap-6 md:grid-cols-[1fr_auto] items-center bg-plum text-paper border-none">
          <div>
            <h2 className="text-3xl font-semibold text-paper">Lihat isi alatnya dalam 3D</h2>
            <p className="mt-2 text-paper/80">Bongkar Aruna lapis demi lapis: sampel, pemanas, daya, optik, dan hasil.</p>
          </div>
          {explore ? <a href={explore} className="btn" target="_blank" rel="noopener">Jelajahi model 3D</a>
            : <Link href="/cara-kerja" className="btn">Cara kerja</Link>}
        </div>
      </section>
    </>
  );
}
