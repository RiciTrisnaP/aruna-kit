export const metadata = { title: "Tentang" };

const faq = [
  { q: "Bagaimana cara membeli Aruna?", a: "Pesan di halaman Beli, bayar lewat QRIS, virtual account atau e-wallet. Kit dikirim gratis dalam paket polos, 1–2 hari kerja setelah pembayaran." },
  { q: "Bagaimana menyimpan kit?", a: "Simpan di suhu ruang dan hindari sinar matahari langsung. Pakai kit sebelum tanggal kedaluwarsanya." },
  { q: "Siapa yang sebaiknya memakai Aruna?", a: "Perempuan yang ingin skrining HPV, sesuai anjuran program nasional untuk usia 30 sampai 69 tahun. Tes ini tidak menggantikan pemeriksaan oleh tenaga kesehatan bila ada keluhan." },
  { q: "Apa arti hasil positif?", a: "Hasil positif berarti ditemukan DNA HPV risiko tinggi, bukan berarti kanker. Hasil positif perlu dikonfirmasi dan ditindaklanjuti di fasilitas kesehatan." },
  { q: "Bagaimana dokter tahu sertifikat saya asli?", a: "Setiap sertifikat punya kode dan kode QR. Siapa pun bisa memeriksanya di halaman Cek sertifikat: halaman itu menunjukkan apakah sertifikat asli dan berkasnya tidak diubah." },
  { q: "Apakah data saya aman?", a: "Hasil tes adalah data kesehatan. Hasil dienkripsi dengan kode rahasia di kartu kit Anda, dan halaman verifikasi publik tidak menampilkan hasil medis." },
  { q: "Kenapa perlu kartu kit ber-QR?", a: "Kode QR di kartu kit berisi nomor seri dan kode rahasia alat. Dengan memindainya, kit tercatat di akun Anda, dan hanya pemegang kartu yang bisa mengklaim hasilnya." },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <p className="eyebrow">Tentang Aruna</p>
      <h1 className="mt-3 text-5xl font-semibold">Skrining yang datang ke rumah</h1>
      <p className="mt-5 text-lg text-ink/80">
        Aruna dikembangkan untuk mendekatkan skrining HPV kepada perempuan Indonesia. Tes DNA HPV saat ini
        bergantung pada laboratorium PCR dan kunjungan ke fasilitas kesehatan. Aruna menjalankan tes molekuler
        yang sama prinsipnya di dalam satu alat sekali pakai, dan menghasilkan hasil yang tercatat serta bisa
        diverifikasi untuk tindak lanjut.
      </p>
      <h2 id="faq" className="mt-14 text-3xl font-semibold">Pertanyaan umum</h2>
      <div className="mt-6 grid gap-3">
        {faq.map((f) => (
          <details key={f.q} className="card p-5 group">
            <summary className="cursor-pointer font-semibold list-none flex justify-between gap-4">
              {f.q}<span className="text-rose group-open:rotate-45 transition-transform" aria-hidden>+</span>
            </summary>
            <p className="mt-3 text-ink/80">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
