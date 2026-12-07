import WaitlistForm from "./WaitlistForm";

export const metadata = { title: "Dapatkan Aruna" };

const inBox = ["Alat tes Aruna dengan baterai terpasang", "Vial berisi cairan buffer dan swab steril", "Kartu kit ber-QR untuk akun dan aplikasi", "Petunjuk pemakaian dan kantong pembuangan"];

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 grid gap-10 md:grid-cols-2">
      <div>
        <p className="eyebrow">Kit Aruna</p>
        <h1 className="mt-3 text-5xl font-semibold">Satu kit, satu tes, hasil dalam 45 menit</h1>
        <p className="mt-4 text-lg text-ink/80">Tes HPV molekuler sekali pakai dengan hasil HPV 16/18, tipe risiko tinggi lain, atau negatif, dan sertifikat yang bisa diverifikasi dokter.</p>
        <h2 className="mt-8 text-2xl font-semibold">Isi kit</h2>
        <ul className="mt-3 grid gap-2">
          {inBox.map((i) => <li key={i} className="flex gap-3"><span className="text-rose" aria-hidden>●</span>{i}</li>)}
        </ul>
        <div className="mt-8 card p-5 text-sm text-ink/80">
          <strong className="text-ink">Belum dijual.</strong> Aruna adalah alat diagnostik in vitro dan baru boleh dijual setelah mendapat izin edar dari Kemenkes. Daftar antrean untuk dikabari saat kit tersedia.
        </div>
      </div>
      <div>
        <WaitlistForm />
      </div>
    </div>
  );
}
