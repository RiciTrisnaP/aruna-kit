/** What the shop sells and how the test is used: one place for the copy shared by several pages. */

export const PRICE = 385_000;          // rupiah per kit (pitch price, set here only)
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

/** The parts of the kit, as named in the kit explorer (keys match src/data/kit-parts.json). */
export const KIT_PARTS = [
  { k: "alat", t: "Alat tes Aruna", d: "Menjalankan tes DNA dan menampilkan hasil di panel lampunya. Baterai sudah terpasang; alat menyala sendiri saat vial ditekan." },
  { k: "vial", t: "Vial sampel", d: "Berisi cairan buffer, tersegel sampai ditekan ke dalam alat. Tutup pinknya dibuka saat mengaduk swab." },
  { k: "swab", t: "Swab steril dalam kantong", d: "Untuk mengambil sampel sendiri. Biarkan di kantongnya sampai langkah ambil sampel." },
  { k: "kartu", t: "Kartu kit", d: "Kode QR untuk mendaftarkan kit di aplikasi. Kode ini juga kunci untuk membuka hasil Anda, jadi simpan sampai hasil keluar." },
  { k: "petunjuk", t: "Petunjuk pakai", d: "Ringkasan langkah yang sama dengan halaman Cara pakai." },
  { k: "baki", t: "Baki bernomor", d: "Setiap isi punya tempatnya, dengan nomor urutan pakai: 1 vial, 2 swab, 3 alat." },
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

/** The full instructions, in four parts like a printed IFU. Pictures are the 2D renders of the kit model. */
export const GUIDE: { k: string; t: string; time: string; steps: GuideStep[] }[] = [
  {
    k: "A", t: "Persiapan", time: "5 menit",
    steps: [
      {
        t: "Siapkan tempat dan cek isi kit", img: "/kit-2d.webp",
        do: [
          "Pilih meja yang datar dan stabil, jauh dari sinar matahari langsung. Alat tidak boleh dipindah selama tes berjalan (±45 menit).",
          "Cuci tangan dengan sabun dan keringkan.",
          "Buka kotak dan pastikan isinya lengkap: alat, vial, swab dalam kantong, kartu kit, dan petunjuk pakai.",
        ],
        note: { tone: "info", text: "Jangan buka kantong swab sampai langkah B1." },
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
      {
        t: "Pasang vial di alat", img: "/cara-pakai/2.webp", render: "step_2",
        marks: [{ kind: "chip", at: "port", label: "jangan ditekan", tone: "pink" }],
        do: [
          "Ambil vial dari tempat nomor 1 di baki.",
          "Pegang tutupnya dan masukkan vial ke lubang di alat sampai berdiri tegak.",
        ],
        note: { tone: "warn", text: "Jangan tekan vial dulu. Menekan vial menyalakan alat dan membuka segel cairannya; itu baru dilakukan di langkah C3." },
      },
    ],
  },
  {
    k: "B", t: "Ambil sampel", time: "2 menit",
    steps: [
      {
        t: "Buka kantong swab", img: "/cara-pakai/3.webp",
        do: [
          "Sobek kantong swab (nomor 2 di baki) dari ujung gagangnya.",
          "Pegang swab di gagangnya. Jangan sentuh ujung kapasnya dan jangan letakkan swab di meja.",
        ],
      },
      {
        t: "Masukkan swab dan putar", img: "/cara-pakai/7.webp", render: "step_7",
        marks: [
          { kind: "span", from: "tip", to: "mark", label: "±5 cm" },
          { kind: "chip", at: "head", label: "putar 5×", tone: "pink", pos: "below" },
        ],
        do: [
          "Duduk atau berdiri dengan satu kaki di atas kursi, posisi yang nyaman seperti memakai tampon.",
          "Masukkan ujung swab ke dalam vagina sekitar 5 cm, kira-kira sampai jari Anda menyentuh kulit.",
          "Putar swab 5 kali menyentuh dinding vagina, lalu tarik keluar perlahan.",
        ],
        note: { tone: "info", text: "Swab tidak perlu masuk sampai leher rahim. Rasanya mungkin sedikit tidak nyaman, tapi tidak sakit." },
      },
    ],
  },
  {
    k: "C", t: "Jalankan tes", time: "±45 menit",
    steps: [
      {
        t: "Aduk swab di cairan vial", img: "/cara-pakai/4.webp", render: "step_4",
        marks: [{ kind: "chip", at: "vial", label: "aduk 10×", tone: "pink" }],
        do: [
          "Buka tutup pink vial. Vial tetap di alat.",
          "Masukkan ujung swab sampai menyentuh dasar vial.",
          "Aduk memutar dinding vial 10 kali.",
        ],
      },
      {
        t: "Patahkan gagang dan tutup vial", img: "/cara-pakai/8.webp", render: "step_8",
        marks: [{ kind: "chip", at: "cap", label: "putar sampai rapat", tone: "navy" }],
        do: [
          "Patahkan gagang swab di garis patah, di bibir vial. Ujung swab tertinggal di dalam vial.",
          "Pasang kembali tutup pink dan putar sampai rapat.",
        ],
      },
      {
        t: "Tekan vial sampai klik", img: "/cara-pakai/5.webp", render: "step_5",
        marks: [
          { kind: "chip", at: "cap", label: "klik!", tone: "pink", pos: "left" },
          { kind: "chip", at: "ready", label: "Ready berkedip", tone: "green", pos: "below" },
        ],
        do: [
          "Tekan vial lurus ke bawah sampai berbunyi klik.",
          "Lampu Ready mulai berkedip: alat menyala dan tes berjalan.",
        ],
        note: { tone: "warn", text: "Jika lampu Ready tidak berkedip dalam 5 detik, tekan sekali lagi lebih mantap dengan telapak tangan." },
      },
      {
        t: "Tunggu sekitar 45 menit", img: "/cara-pakai/9.webp", render: "step_9",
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
        t: "Lihat hasil di aplikasi", img: "/cara-pakai/6.webp",
        do: [
          "Lampu Done menyala saat tes selesai. Baca lampu hasil di alat (lihat tabel di bawah).",
          "Buka aplikasi: hasil yang sama sudah masuk, ditandatangani alat, dan tersimpan sebagai sertifikat.",
          "Tunjukkan sertifikat ke dokter. Keasliannya bisa dicek di halaman verifikasi.",
        ],
      },
    ],
  },
];
