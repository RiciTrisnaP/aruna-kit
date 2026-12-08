/** What the shop sells and how the test is used: one place for the copy shared by several pages. */

export const PRICE = 399_000;          // rupiah per kit (pitch price, set here only)
export const SHIPPING = 0;             // free delivery
export const MAX_QTY = 5;

export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");

export const IN_BOX = [
  "Alat tes Aruna, baterai sudah terpasang",
  "Vial berisi cairan buffer",
  "Swab steril dalam kantong",
  "Kartu kit dengan kode QR",
  "Petunjuk pakai",
];

/** The six steps, each with its own picture in /public/cara-pakai. */
export const STEPS = [
  {
    t: "Daftarkan kit",
    d: "Buka aplikasi Aruna dan pindai kode QR di kartu kit. Kit tercatat di akun Anda, dan hanya HP Anda yang bisa mengambil hasilnya. Simpan kartunya sampai hasil keluar.",
  },
  {
    t: "Pasang vial di alat",
    d: "Letakkan vial di lubang alat sampai berdiri tegak. Jangan ditekan dulu: alat masih mati dan cairannya masih tersegel.",
  },
  {
    t: "Ambil sampel sendiri",
    d: "Cuci tangan. Buka kantong swab dan pegang di gagangnya. Masukkan ujung swab ke vagina sekitar 5 cm, putar 5 kali, lalu tarik keluar.",
  },
  {
    t: "Aduk swab di vial",
    d: "Buka tutup vial, aduk ujung swab di cairan 10 kali. Patahkan gagang swab di garis patahnya, lalu tutup vial rapat.",
  },
  {
    t: "Tekan vial sampai klik",
    d: "Tekan vial lurus ke bawah sampai berbunyi klik. Lampu Ready berkedip: tes berjalan. Biarkan alat di tempat datar sekitar 45 menit.",
  },
  {
    t: "Baca hasilnya",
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
