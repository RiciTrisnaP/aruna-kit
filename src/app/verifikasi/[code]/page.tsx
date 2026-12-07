import Link from "next/link";
import { db } from "@/lib/db";

export const metadata = { title: "Hasil verifikasi sertifikat" };
const date = (d: Date) => d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

// Public: says whether a certificate exists and is in force, never the medical result.
export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const code = decodeURIComponent((await params).code).toUpperCase();
  const cert = await db.certificate.findUnique({
    where: { code },
    select: { code: true, issuedAt: true, revoked: true, result: { select: { kit: { select: { serial: true, variant: true } } } } },
  });
  const ok = cert && !cert.revoked;
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <p className="eyebrow">Verifikasi sertifikat</p>
      <div className={`mt-4 card p-8 border-2 ${ok ? "border-good/50" : "border-bad/40"}`}>
        <p className={`text-sm font-bold uppercase tracking-widest ${ok ? "text-good" : "text-bad"}`}>
          {ok ? "Terverifikasi" : cert ? "Dicabut" : "Tidak ditemukan"}
        </p>
        <h1 className="mt-2 text-4xl font-semibold">
          {ok ? "Sertifikat ini asli" : cert ? "Sertifikat ini sudah dicabut" : "Kode tidak dikenal"}
        </h1>
        {cert ? (
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
            <dt className="text-mist">Kode</dt><dd className="font-mono font-semibold">{cert.code}</dd>
            <dt className="text-mist">Diterbitkan</dt><dd>{date(cert.issuedAt)}</dd>
            <dt className="text-mist">Alat</dt><dd className="font-mono">{cert.result.kit.serial} ({cert.result.kit.variant === "nfc" ? "NFC" : "Bluetooth"})</dd>
            <dt className="text-mist">Tanda tangan alat</dt><dd>Diperiksa saat hasil diunggah</dd>
          </dl>
        ) : (
          <p className="mt-4 text-ink/80">Tidak ada sertifikat Aruna dengan kode <span className="font-mono">{code}</span>. Periksa kembali kodenya, atau sertifikat ini bukan terbitan Aruna.</p>
        )}
      </div>
      {cert && (
        <div className="mt-6 card p-6 text-sm text-ink/80">
          <p><strong className="text-ink">Punya berkas PDF-nya?</strong> Halaman ini memastikan sertifikat dengan kode ini ada. Untuk memastikan isi PDF tidak diubah, unggah berkasnya di halaman <Link className="text-rose font-semibold" href="/verifikasi">Cek keaslian sertifikat</Link>.</p>
          <p className="mt-2 text-mist">Demi privasi, hasil medis tidak ditampilkan di halaman publik.</p>
        </div>
      )}
    </div>
  );
}
