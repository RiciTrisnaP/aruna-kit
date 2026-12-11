import Image from "next/image";
import Link from "next/link";
import CheckoutForm from "./CheckoutForm";
import { IN_BOX, PRICE, rupiah } from "@/lib/product";

export const metadata = { title: "Beli Aruna" };

export default function Page() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <div className="step-stage overflow-hidden rounded-[28px] p-4">
          <Image src="/kit-2d.webp" alt="Kit Aruna terbuka: alat, vial, penampung urine, kartu kit dan petunjuk pakai" width={1200} height={626} priority unoptimized className="w-full" />
        </div>
        <p className="eyebrow mt-10">Kit Aruna HPV Home</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">Tes DNA HPV di rumah, {rupiah(PRICE)}</h1>
        <p className="mt-4 text-lg">
          Satu kit untuk satu tes. Mendeteksi HPV 16/18 dan tipe risiko tinggi lain dari urine pertama yang Anda kumpulkan sendiri, tanpa swab.
          Hasil keluar di alat dalam sekitar 45 menit dan tersimpan di aplikasi sebagai sertifikat.
        </p>

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold">Isi kotak</h2>
            <ul className="mt-3 grid gap-2">
              {IN_BOX.map((i) => <li key={i} className="border-b border-line pb-2">{i}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold">Pengiriman</h2>
            <ul className="mt-3 grid gap-2">
              <li className="border-b border-line pb-2">Gratis ongkir ke seluruh Indonesia</li>
              <li className="border-b border-line pb-2">Dikirim 1–2 hari kerja setelah pembayaran</li>
              <li className="border-b border-line pb-2">Paket polos, tanpa tulisan isi</li>
              <li className="border-b border-line pb-2">Simpan di suhu ruang, hindari sinar matahari</li>
            </ul>
          </div>
        </div>
        <p className="mt-8 text-sm text-mist">
          Belum pernah memakai? <Link href="/cara-kerja" className="font-semibold text-rose">Lihat cara pakainya</Link> dulu.
        </p>
      </div>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <CheckoutForm />
      </div>
    </div>
  );
}
