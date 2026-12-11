/** What the shop sells and how the test is used: one place for the copy shared by several pages. */

export const PRICE = 385_000;          // rupiah per kit (pitch price, set here only)
export const SHIPPING = 0;             // free delivery
export const MAX_QTY = 5;

export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");

export const IN_BOX = [
  "Alat tes Aruna, baterai sudah terpasang",
  "Vial sampel berisi reagen lisis kering",
  "Penampung urine (corong) dalam kantong",
  "Kartu kit dengan kode QR",
  "Petunjuk pakai",
];

/** The short version of the steps (home page); img is the picture in /public/cara-pakai. */
export const STEPS = [
  {
    t: "Daftarkan kit", img: 1,
    d: "Buka aplikasi Aruna dan pindai kode QR di kartu kit. Kit tercatat di akun Anda, dan hanya HP Anda yang bisa mengambil hasilnya. Simpan kartunya sampai hasil keluar.",
  },
  {
    t: "Pasang penampung di vial", img: 2,
    d: "Buka tutup pink vial dan letakkan terbalik di meja. Putar penampung urine ke vial sampai rapat.",
  },
  {
    t: "Buang air kecil ke penampung", img: 3,
    d: "Arahkan urine ke corong sejak tetes pertama. Vial terisi sendiri lalu tertutup; sisa urine keluar lewat corong samping.",
  },
  {
    t: "Lepas penampung, tutup vial", img: 4,
    d: "Putar penampung sampai lepas dan buang. Pasang lagi tutup pink vial dan putar sampai rapat.",
  },
  {
    t: "Tekan vial sampai klik", img: 5,
    d: "Masukkan vial ke lubang alat dan tekan lurus ke bawah sampai berbunyi klik. Lampu Ready berkedip: tes berjalan sekitar 45 menit.",
  },
  {
    t: "Baca hasilnya", img: 7,
    d: "Saat lampu Done menyala, lihat lampu hasil di alat. Hasil juga terkirim ke aplikasi, lengkap dengan sertifikat yang bisa dicek dokter.",
  },
] as const;

export type Light = "ready" | "done" | "1618" | "other" | "negative";

/** How to read the result panel. Done always comes on at the end; the other lights say what was found. */
export const READINGS: { lit: Light[]; blink?: Light[]; t: string; d: string; tone: "good" | "warn" | "bad" | "info" }[] = [
  { lit: ["done", "negative"], t: "Negatif", tone: "good",
    d: "DNA HPV risiko tinggi tidak ditemukan. Lakukan skrining berikutnya sesuai jadwal yang dianjurkan dokter." },
  { lit: ["done", "1618"], t: "Positif HPV 16/18", tone: "bad",
    d: "Ditemukan HPV tipe 16 atau 18, dua tipe yang paling sering menyebabkan kanker serviks. Ini bukan diagnosis kanker. Segera periksakan diri ke dokter atau puskesmas untuk pemeriksaan lanjutan." },
  { lit: ["done", "other"], t: "Positif HPV risiko tinggi lain", tone: "warn",
    d: "Ditemukan HPV risiko tinggi selain tipe 16/18. Bawa sertifikat Anda ke dokter untuk menentukan tindak lanjut. Lampu 16/18 dan Other bisa menyala bersamaan." },
  { lit: [], blink: ["done"], t: "Tidak valid", tone: "info",
    d: "Done berkedip tanpa lampu hasil: sampel tidak terbaca. Hasil ini tidak berarti negatif. Hubungi kami untuk kit pengganti." },
];

export const STATUS_LIGHTS = [
  { k: "Ready berkedip", d: "Tes sedang berjalan. Jangan pindahkan alat." },
  { k: "Semua lampu berkedip", d: "Alat tidak bisa memulai tes (baterai atau suhu). Hubungi kami untuk kit pengganti." },
];

/** The parts of the kit, as named in the kit explorer (keys match src/data/kit-parts.json). */
export const KIT_PARTS = [
  { k: "alat", t: "Alat tes Aruna", d: "Menjalankan tes DNA dan menampilkan hasil di panel lampunya. Baterai sudah terpasang; alat menyala sendiri saat vial ditekan." },
  { k: "vial", t: "Vial sampel", d: "Berisi reagen lisis kering. Tutup pinknya dilepas untuk memasang penampung, lalu dipasang lagi sebelum vial ditekan ke alat." },
  { k: "penampung", t: "Penampung urine", d: "Corong sekali pakai yang dipasang di vial. Vial terisi sendiri dengan urine pertama (±3 mL) lalu tertutup; sisa urine keluar lewat corong samping." },
  { k: "kartu", t: "Kartu kit", d: "Kode QR untuk mendaftarkan kit di aplikasi. Kode ini juga kunci untuk membuka hasil Anda, jadi simpan sampai hasil keluar." },
  { k: "petunjuk", t: "Petunjuk pakai", d: "Ringkasan langkah yang sama dengan halaman Cara pakai." },
  { k: "baki", t: "Baki bernomor", d: "Setiap isi punya tempatnya, dengan nomor urutan pakai: 1 penampung, 2 vial, 3 alat." },
  { k: "kotak", t: "Kotak", d: "Kotak kaku dua bagian. Dikirim dalam paket polos tanpa tulisan isi." },
  { k: "tutup", t: "Tutup kotak", d: "Bagian dalamnya bertuliskan \"Terima kasih telah menjaga diri\"." },
] as const;

export type Mark =
  | { kind: "chip"; at: string; label: string; tone?: "pink" | "navy" | "green"; pos?: "above" | "below" | "left" | "right" }
  | { kind: "span"; from: string; to: string; label: string };

export type GuideStep = {
  t: string;
  img: string;                     // /public path
  render?: string;                 // key in src/data/step-anchors.json, for the callouts
  marks?: Mark[];
  do: string[];
  note?: { tone: "warn" | "info"; text: string };
};

/** The full instructions, in four parts like a printed IFU. Pictures are the 2D renders of the kit model
 * (Aruna repo: cad/v1.5_kit/web_renders.py --flat, exported with web_export.py). */
export const GUIDE: { k: string; t: string; time: string; steps: GuideStep[] }[] = [
  {
    k: "A", t: "Persiapan", time: "5 menit",
    steps: [
      {
        t: "Siapkan tempat dan cek isi kit", img: "/kit-2d.webp",
        do: [
          "Pilih meja yang datar dan stabil, dekat kamar mandi, jauh dari sinar matahari langsung. Alat tidak boleh dipindah selama tes berjalan (±45 menit).",
          "Cuci tangan dengan sabun dan keringkan.",
          "Buka kotak dan pastikan isinya lengkap: alat, vial, penampung urine dalam kantong, kartu kit, dan petunjuk pakai.",
        ],
        note: { tone: "info", text: "Tes ini memakai urine yang pertama keluar. Usahakan tidak buang air kecil sekitar 1 jam sebelum mengambil sampel." },
      },
      {
        t: "Daftarkan kit di aplikasi", img: "/cara-pakai/1.webp",
        do: [
          "Buka aplikasi Aruna dan masuk ke akun Anda.",
          "Pilih Daftarkan kit, lalu pindai kode QR di kartu kit.",
          "Kit sekarang tercatat di akun Anda. Hanya HP ini yang bisa membuka hasilnya.",
        ],
        note: { tone: "info", text: "Simpan kartu kit sampai hasil keluar." },
      },
    ],
  },
  {
    k: "B", t: "Ambil sampel", time: "3 menit",
    steps: [
      {
        t: "Pasang penampung di vial", img: "/cara-pakai/2.webp", render: "step_2",
        marks: [
          { kind: "chip", at: "head", label: "putar sampai rapat", tone: "navy", pos: "left" },
          { kind: "chip", at: "cap", label: "tutup terbalik", tone: "pink", pos: "right" },
        ],
        do: [
          "Ambil vial dari tempat nomor 2 di baki dan buka tutup pinknya.",
          "Letakkan tutup terbalik di meja supaya bagian dalamnya tetap bersih.",
          "Keluarkan penampung dari kantongnya (nomor 1 di baki) dan putar ke vial sampai rapat.",
        ],
        note: { tone: "warn", text: "Jangan sentuh bagian dalam tutup, vial, dan corong." },
      },
      {
        t: "Buang air kecil ke penampung", img: "/cara-pakai/3.webp", render: "step_3",
        marks: [
          { kind: "chip", at: "funnel", label: "dari tetes pertama", tone: "pink", pos: "left" },
          { kind: "chip", at: "spout", label: "sisa urine keluar", tone: "navy", pos: "left" },
          { kind: "chip", at: "vial", label: "terisi ±3 mL", tone: "green", pos: "right" },
        ],
        do: [
          "Pegang vial tegak dengan corong di atas, di bawah aliran urine.",
          "Mulai buang air kecil langsung ke corong sejak tetes pertama.",
          "Vial terisi sendiri (±3 mL) lalu tertutup. Sisa urine mengalir keluar lewat corong samping ke kloset: selesaikan buang air kecil seperti biasa.",
        ],
        note: { tone: "info", text: "Yang diperiksa justru urine yang paling awal keluar, jadi jangan buang tetes pertama ke kloset." },
      },
    ],
  },
  {
    k: "C", t: "Jalankan tes", time: "±45 menit",
    steps: [
      {
        t: "Lepas penampung dan tutup vial", img: "/cara-pakai/4.webp", render: "step_4",
        marks: [
          { kind: "chip", at: "cap", label: "putar sampai rapat", tone: "navy", pos: "right" },
          { kind: "chip", at: "collector", label: "buang", tone: "pink", pos: "left" },
        ],
        do: [
          "Pegang vial tegak dan putar penampung sampai lepas. Buang penampung ke tempat sampah.",
          "Pasang kembali tutup pink dan putar sampai rapat.",
        ],
        note: { tone: "warn", text: "Jaga vial tetap tegak sampai tutupnya terpasang." },
      },
      {
        t: "Tekan vial sampai klik", img: "/cara-pakai/5.webp", render: "step_5",
        marks: [
          { kind: "chip", at: "cap", label: "klik!", tone: "pink", pos: "left" },
          { kind: "chip", at: "ready", label: "Ready berkedip", tone: "green", pos: "below" },
        ],
        do: [
          "Masukkan vial ke lubang di alat sampai berdiri tegak.",
          "Tekan vial lurus ke bawah sampai berbunyi klik.",
          "Lampu Ready mulai berkedip: alat menyala dan tes berjalan.",
        ],
        note: { tone: "warn", text: "Jika lampu Ready tidak berkedip dalam 5 detik, tekan sekali lagi lebih mantap dengan telapak tangan." },
      },
      {
        t: "Tunggu sekitar 45 menit", img: "/cara-pakai/6.webp", render: "step_6",
        marks: [
          { kind: "chip", at: "device", label: "±45 menit", tone: "navy", pos: "left" },
          { kind: "chip", at: "ready", label: "Ready berkedip", tone: "green", pos: "below" },
        ],
        do: [
          "Biarkan alat di tempatnya. Jangan diangkat, dimiringkan, atau dibuka.",
          "Aplikasi akan memberi tahu saat hasil siap.",
        ],
      },
    ],
  },
  {
    k: "D", t: "Baca hasil", time: "1 menit",
    steps: [
      {
        t: "Lihat hasil di aplikasi", img: "/cara-pakai/7.webp",
        do: [
          "Lampu Done menyala saat tes selesai. Baca lampu hasil di alat (lihat tabel di bawah).",
          "Buka aplikasi: hasil yang sama sudah masuk, ditandatangani alat, dan tersimpan sebagai sertifikat.",
          "Tunjukkan sertifikat ke dokter. Keasliannya bisa dicek di halaman verifikasi.",
        ],
      },
    ],
  },
];
