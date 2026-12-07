import Image from "next/image";
import Link from "next/link";
import { Lotus, Ribbons } from "@/components/Brand";

const explore = process.env.NEXT_PUBLIC_EXPLORE_URL;

const features = [
  { t: "Praktis di rumah", d: "Ambil sampel sendiri, tanpa antre dan tanpa laboratorium.", icon: "home" },
  { t: "Aman & tepercaya", d: "Sampel tetap tersegel di dalam alat sekali pakai.", icon: "shield" },
  { t: "Hasil terverifikasi", d: "Sertifikat bertanda tangan digital yang bisa dicek dokter.", icon: "check" },
] as const;

const steps = [
  { n: "1", t: "Ambil sampel sendiri", d: "Swab vagina di rumah, aduk swab di vial yang sudah terpasang di alat." },
  { n: "2", t: "Tekan vial sampai klik", d: "Alat menyala sendiri, memanaskan sampel dan membaca hasilnya dalam sekitar 45 menit." },
  { n: "3", t: "Simpan dan bagikan hasil", d: "Lihat lampu hasil di alat, lalu sertifikat dan riwayat tes di akun Anda." },
];

const facts = [
  { k: "36.633", v: "kasus baru kanker serviks per tahun di Indonesia" },
  { k: "87%", v: "kanker serviks invasif disebabkan HPV 16 atau 18" },
  { k: "±70%", v: "kasus terdiagnosis di stadium lanjut" },
];

function Icon({ name }: { name: "home" | "shield" | "check" }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" className="size-8 text-ink" aria-hidden="true">
      {name === "home" && <><path {...p} d="M3 11 12 4l9 7" /><path {...p} d="M5 10v10h14V10" /><path {...p} d="M10 20v-6h4v6" /></>}
      {name === "shield" && <><path {...p} d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" /><path {...p} d="m9 12 2 2 4-4" /></>}
      {name === "check" && <><rect {...p} x="5" y="3" width="14" height="18" rx="2" /><path {...p} d="M9 8h6M9 12h6" /><path {...p} d="m9 16 2 2 4-4" /></>}
    </svg>
  );
}

/** A phone showing the account's test history, as in the deck (illustration, demo data). */
function PhoneMock() {
  const rows = [{ d: "12 Mei 2026", r: "Negatif" }, { d: "2 Juni 2025", r: "Negatif" }];
  return (
    <div className="w-[210px] sm:w-[230px] rounded-[2.2rem] border-[7px] border-ink bg-white p-4 shadow-2xl shadow-ink/30">
      <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-ink/15" />
      <div className="flex items-center gap-2">
        <Lotus className="size-7" />
        <span className="leading-none">
          <span className="block font-display text-sm font-bold text-ink">ARUNA</span>
          <span className="block text-[0.55rem] font-extrabold tracking-[0.2em] text-rose">HPV</span>
        </span>
      </div>
      <p className="mt-4 font-display text-[0.95rem] font-bold text-ink">Riwayat skrining</p>
      <p className="text-[0.65rem] text-mist">Hasil dan sertifikat Anda di satu tempat.</p>
      <div className="mt-3 grid gap-2">
        {rows.map((x) => (
          <div key={x.d} className="flex items-center justify-between rounded-xl border border-line px-3 py-2">
            <span>
              <span className="block text-[0.7rem] font-semibold text-ink">{x.d}</span>
              <span className="block text-[0.6rem] text-good">{x.r}</span>
            </span>
            <span className="text-mist" aria-hidden>›</span>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl bg-ink py-2 text-center text-[0.7rem] font-bold text-white">Cek sertifikat</div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Ribbons className="-right-40 -top-24 h-[300px] w-[640px] rotate-[18deg]" />
        <Ribbons className="-left-56 -bottom-16 h-[260px] w-[560px] -rotate-[10deg] opacity-70" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-14 md:grid-cols-[1.05fr_1fr] md:pt-20">
          <div>
            <h1 className="text-5xl font-bold leading-[1.05] sm:text-6xl lg:whitespace-nowrap lg:text-[4.1rem]">Aruna HPV Home</h1>
            <p className="mt-3 text-3xl text-ink/70 sm:text-4xl">Tes DNA HPV di rumah</p>
            <span className="gold-rule mt-7" />
            <p className="mt-7 max-w-lg text-lg">
              Tes HPV molekuler sekali pakai yang Anda lakukan sendiri. Hasilnya ditandatangani secara digital,
              sehingga dokter Anda bisa memastikan keasliannya.
            </p>
            <p className="mt-4 text-lg font-semibold text-ink/80">Mudah, praktis, aman.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/beli" className="btn btn-pink">Daftar antrean</Link>
              <Link href="/cara-kerja" className="btn btn-ghost">Lihat cara kerjanya</Link>
            </div>
            <p className="mt-4 text-sm text-mist">Prototipe dalam pengembangan, belum dijual.</p>
          </div>

          <div className="relative sm:min-h-[440px]">
            <div className="absolute left-[8%] top-[18%] h-[62%] w-[70%] rounded-full bg-white/70 blur-3xl" aria-hidden />
            <Image src="/aruna-device.webp" alt="Alat tes Aruna HPV Home dengan vial sampel terpasang"
              width={1014} height={944} priority
              className="relative -ml-4 w-[100%] sm:w-[92%] drop-shadow-[0_30px_40px_rgba(28,42,110,0.18)]" />
            <div className="absolute bottom-0 right-0 hidden rotate-[5deg] sm:right-2 sm:block">
              <PhoneMock />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="card grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
          {features.map((f) => (
            <div key={f.t} className="flex gap-4">
              <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white shadow-sm"><Icon name={f.icon} /></div>
              <div>
                <h2 className="text-lg font-bold">{f.t}</h2>
                <p className="mt-1 text-sm">{f.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20">
        <p className="eyebrow">Cara pakai</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-bold">Tiga langkah, satu alat, sekitar 45 menit</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="card p-7">
              <div className="grid size-11 place-items-center rounded-full bg-rose text-lg font-bold text-white">{s.n}</div>
              <h3 className="mt-4 text-2xl font-bold">{s.t}</h3>
              <p className="mt-2">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20">
        <p className="eyebrow">Kenapa Aruna</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-bold">Kanker serviks bisa dicegah, tetapi skrining masih sulit dijangkau.</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.k} className="card p-7">
              <div className="font-display text-5xl font-bold text-rose">{f.k}</div>
              <p className="mt-3">{f.v}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-mist">Sumber: ICO/IARC HPV Information Centre, Indonesia 2023; WHO Indonesia, November 2024.</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20">
        <div className="relative overflow-hidden rounded-[28px] bg-ink p-8 text-white sm:p-12">
          <Ribbons className="-right-20 -top-16 h-[300px] w-[560px] opacity-60" />
          <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="text-3xl font-bold !text-white">Lihat isi alatnya dalam 3D</h2>
              <p className="mt-2 text-white/80">Bongkar Aruna lapis demi lapis: sampel, pemanas, daya, optik, dan hasil.</p>
            </div>
            {explore ? <a href={explore} className="btn btn-pink" target="_blank" rel="noopener">Jelajahi model 3D</a>
              : <Link href="/cara-kerja" className="btn btn-pink">Cara kerja</Link>}
          </div>
        </div>
      </section>
    </>
  );
}
