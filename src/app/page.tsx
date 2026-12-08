import Image from "next/image";
import Link from "next/link";
import { Lotus, Ribbons } from "@/components/Brand";
import { ResultPanel } from "@/components/ResultPanel";
import { StoreButtons } from "@/components/StoreButtons";
import { IN_BOX, PRICE, STEPS, rupiah } from "@/lib/product";

const facts = [
  { k: "36.633", v: "kasus baru kanker serviks per tahun di Indonesia" },
  { k: "87%", v: "kanker serviks invasif disebabkan HPV 16 atau 18" },
  { k: "±70%", v: "kasus terdiagnosis di stadium lanjut" },
];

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
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-14 md:grid-cols-[1.05fr_1fr] md:pt-20">
          <div>
            <h1 className="text-5xl font-bold leading-[1.05] sm:text-6xl lg:whitespace-nowrap lg:text-[4.1rem]">Aruna HPV Home</h1>
            <p className="mt-3 text-3xl text-ink/70 sm:text-4xl">Tes DNA HPV di rumah</p>
            <span className="gold-rule mt-7" />
            <p className="mt-7 max-w-lg text-lg">
              Ambil swab sendiri, tekan vial sampai klik, dan baca hasilnya di alat dalam sekitar 45 menit.
              Hasilnya juga masuk ke aplikasi sebagai sertifikat yang bisa dicek keasliannya oleh dokter.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/beli" className="btn btn-pink">Beli · {rupiah(PRICE)}</Link>
              <Link href="/cara-kerja" className="btn btn-ghost">Lihat cara pakai</Link>
            </div>
            <p className="mt-4 text-sm text-mist">Gratis ongkir · paket polos · satu kit untuk satu tes</p>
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

      <section className="mx-auto max-w-6xl px-4 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Cara pakai</p>
            <h2 className="mt-3 max-w-2xl text-4xl font-bold leading-tight">Dari kotak sampai hasil, tanpa ke laboratorium</h2>
          </div>
          <Link href="/cara-kerja" className="font-semibold text-rose hover:underline underline-offset-4">Petunjuk lengkap →</Link>
        </div>
        <ol className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.t}>
              <Image src={`/cara-pakai/${i + 1}.svg`} alt="" width={480} height={360} unoptimized
                className="w-full rounded-[22px] shadow-[0_20px_40px_-30px_rgb(28_42_110/.5)]" />
              <h3 className="mt-4 text-lg font-bold"><span className="mr-2 text-rose">{i + 1}</span>{s.t}</h3>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-24">
        <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
          <div className="grid grid-cols-2 gap-4">
            <figure className="rounded-[22px] bg-white p-5"><ResultPanel lit={["done", "negative"]} className="w-36" /><figcaption className="mt-3 text-sm font-bold text-good">Negatif</figcaption></figure>
            <figure className="rounded-[22px] bg-white p-5"><ResultPanel lit={["done", "1618"]} className="w-36" /><figcaption className="mt-3 text-sm font-bold text-bad">HPV 16/18</figcaption></figure>
          </div>
          <div>
            <p className="eyebrow">Hasil</p>
            <h2 className="mt-3 text-4xl font-bold leading-tight">Dibaca langsung di alat, tersimpan di aplikasi</h2>
            <p className="mt-4 max-w-xl">
              Lampu di panel hasil menunjukkan apakah HPV 16/18, HPV risiko tinggi lain, atau tidak ada yang
              ditemukan. Alat menandatangani hasilnya secara digital, jadi sertifikat di aplikasi tidak bisa diubah
              siapa pun.
            </p>
            <Link href="/cara-kerja#membaca-hasil" className="mt-5 inline-block font-semibold text-rose hover:underline underline-offset-4">Cara membaca lampu hasil →</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-24">
        <p className="eyebrow">Kenapa skrining</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-bold leading-tight">Kanker serviks bisa dicegah, tetapi kebanyakan ditemukan terlambat.</h2>
        <dl className="mt-10 grid border-y border-line sm:grid-cols-3">
          {facts.map((f, i) => (
            <div key={f.k} className={`py-8 sm:px-8 ${i ? "border-t border-line sm:border-l sm:border-t-0" : "sm:pl-0"}`}>
              <dt className="font-display text-5xl font-bold text-ink">{f.k}</dt>
              <dd className="mt-3">{f.v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-mist">Sumber: ICO/IARC HPV Information Centre, Indonesia 2023; WHO Indonesia, November 2024.</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-24">
        <div className="grid items-center gap-10 overflow-hidden rounded-[28px] bg-white md:grid-cols-[1.2fr_1fr]">
          <Image src="/kit-open.webp" alt="Isi kit Aruna: alat, vial, swab, kartu kit dan petunjuk pakai" width={1800} height={1200} className="h-full w-full object-cover" />
          <div className="p-8 md:pl-0">
            <p className="eyebrow">Kit Aruna</p>
            <h2 className="mt-3 text-4xl font-bold">{rupiah(PRICE)}</h2>
            <p className="mt-1 text-mist">per kit, gratis ongkir</p>
            <ul className="mt-6 grid gap-2 text-sm">
              {IN_BOX.map((i) => <li key={i} className="border-b border-line pb-2">{i}</li>)}
            </ul>
            <Link href="/beli" className="btn btn-pink mt-7">Beli sekarang</Link>
          </div>
        </div>
      </section>

      <section id="unduh" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-24">
        <div className="relative overflow-hidden rounded-[28px] bg-ink px-8 pt-10 text-white sm:px-12 md:pt-0">
          <Ribbons className="-right-20 -top-16 h-[300px] w-[560px] opacity-50" />
          <div className="relative grid items-end gap-8 md:grid-cols-[1fr_auto]">
            <div className="md:py-14">
              <h2 className="text-4xl font-bold !text-white">Unduh aplikasi Aruna</h2>
              <p className="mt-3 max-w-md text-white/80">
                Pindai kartu kit untuk mendaftarkan tes, terima hasilnya langsung dari alat, dan simpan semua
                sertifikat skrining Anda di satu tempat.
              </p>
              <div className="mt-7"><StoreButtons dark /></div>
            </div>
            <div className="mx-auto translate-y-10 md:mr-6"><PhoneMock /></div>
          </div>
        </div>
      </section>
    </>
  );
}
