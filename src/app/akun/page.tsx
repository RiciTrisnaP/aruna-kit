import Link from "next/link";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { currentUser } from "@/lib/session";
import { resultText } from "@/lib/certificate";
import ClaimKitForm from "@/components/ClaimKitForm";

export const metadata = { title: "Akun saya" };
const date = (d: Date) => d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

export default async function Page() {
  const user = await currentUser();
  if (!user) redirect("/masuk?next=/akun");
  const kits = await db.kit.findMany({
    where: { ownerId: user.id }, orderBy: { registeredAt: "desc" },
    select: { id: true, serial: true, variant: true, registeredAt: true },
  });
  const results = await db.testResult.findMany({
    where: { kit: { ownerId: user.id } }, orderBy: { testedAt: "desc" },
    select: { id: true, testedAt: true, valid: true, hpv1618: true, otherHr: true,
      kit: { select: { serial: true } }, certificate: { select: { code: true, revoked: true } } },
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 grid gap-10">
      <div>
        <p className="eyebrow">Akun saya</p>
        <h1 className="mt-2 text-4xl font-semibold">Halo, {user.name}</h1>
      </div>

      <section>
        <h2 className="text-2xl font-semibold">Riwayat tes</h2>
        {results.length === 0 ? (
          <p className="mt-3 text-mist">Belum ada hasil tes. Hasil muncul di sini setelah aplikasi Aruna mengambilnya dari alat.</p>
        ) : (
          <div className="mt-4 card overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-mist border-b border-line">
                <tr><th className="p-4 font-medium">Tanggal</th><th className="p-4 font-medium">Kit</th><th className="p-4 font-medium">Hasil</th><th className="p-4 font-medium">Sertifikat</th></tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.id} className="border-b border-line last:border-0 align-top">
                    <td className="p-4 whitespace-nowrap">{date(r.testedAt)}</td>
                    <td className="p-4 font-mono text-xs">{r.kit.serial}</td>
                    <td className={`p-4 font-semibold ${!r.valid ? "text-mist" : r.hpv1618 || r.otherHr ? "text-rose" : "text-good"}`}>{resultText(r)}</td>
                    <td className="p-4">
                      {r.certificate && (
                        <div className="flex flex-col gap-1">
                          <span className="font-mono text-xs">{r.certificate.code}</span>
                          <a className="text-rose font-semibold" href={`/api/sertifikat/${r.certificate.code}`}>Unduh PDF</a>
                          <Link className="text-mist hover:text-rose" href={`/verifikasi/${r.certificate.code}`}>Halaman verifikasi</Link>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {results.some((r) => r.valid && (r.hpv1618 || r.otherHr)) && (
          <p className="mt-3 text-sm text-ink/80">Hasil positif berarti ditemukan HPV risiko tinggi, bukan kanker. Bawa sertifikat ke fasilitas kesehatan untuk pemeriksaan lanjutan.</p>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Kit saya</h2>
        {kits.length === 0 ? <p className="mt-3 text-mist">Belum ada kit terdaftar.</p> : (
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {kits.map((k) => (
              <li key={k.id} className="card p-4 flex justify-between gap-3">
                <span className="font-mono text-sm">{k.serial}</span>
                <span className="text-sm text-mist">{k.variant === "nfc" ? "NFC" : "Bluetooth"}{k.registeredAt ? ` · ${date(k.registeredAt)}` : ""}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 card p-6">
          <h3 className="text-xl font-semibold">Daftarkan kit baru</h3>
          <p className="mt-1 mb-4 text-sm text-mist">Cara termudah: pindai kode QR di kartu kit dengan kamera HP. Atau isi nomor seri dan kode rahasia yang tercetak di bawah QR.</p>
          <ClaimKitForm />
        </div>
      </section>
    </div>
  );
}
