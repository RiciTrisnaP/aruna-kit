import Link from "next/link";

export const metadata = { title: "Cara kerja" };
const explore = process.env.NEXT_PUBLIC_EXPLORE_URL;

const systems = [
  { t: "Sampel", d: "Vial ditekan dan berfungsi sebagai pompa. Sampel mengalir lewat lima saluran ke lima chamber 25 µL berisi reagen LAMP kering. Ventilasi di ujung chamber menutup sendiri begitu terisi." },
  { t: "Pemanas", d: "Film pemanas di bawah pelat aluminium menjaga kelima chamber di 65 °C selama sekitar 45 menit; sensor suhu dan MOSFET di board utama mengatur dayanya." },
  { t: "Daya", d: "Dua baterai AA terpasang dari pabrik dan tidak menarik arus selama disimpan. Tekanan vial menutup saklar dan menyalakan alat; alat mematikan dirinya sendiri setelah hasil tersimpan." },
  { t: "Optik", d: "LED hijau di bawah tiap chamber menyinari reaksi. Saat DNA HPV terdeteksi, pewarna pH berubah warna, dan fotodioda di atasnya membaca perubahan itu." },
  { t: "Hasil", d: "Prosesor menampilkan hasil di panel lampu. Chip keamanan menandatangani hasilnya; aplikasi mengambilnya lewat Bluetooth atau NFC, dan sertifikat muncul di akun Anda." },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <p className="eyebrow">Cara kerja</p>
      <h1 className="mt-3 text-5xl font-semibold">Dari satu tekanan menjadi satu hasil</h1>
      <p className="mt-4 text-lg text-ink/80">Seluruh proses tes molekuler berjalan di dalam satu alat sekali pakai. Pengguna cukup memasang vial, mengambil sampel, lalu menekan vial sampai berbunyi klik.</p>
      <ol className="mt-10 grid gap-4">
        {systems.map((s, i) => (
          <li key={s.t} className="card p-6 grid grid-cols-[auto_1fr] gap-4">
            <span className="font-display text-3xl text-rose w-8">{i + 1}</span>
            <div>
              <h2 className="text-2xl font-semibold">{s.t}</h2>
              <p className="mt-1 text-ink/80">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-10 flex flex-wrap gap-3">
        {explore && <a href={explore} className="btn" target="_blank" rel="noopener">Jelajahi model 3D</a>}
        <Link href="/verifikasi" className="btn btn-ghost">Cara memeriksa sertifikat</Link>
      </div>
    </div>
  );
}
