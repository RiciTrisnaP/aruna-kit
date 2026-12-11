# Aruna web

Website Aruna, fase 1: branding, toko (beli kit), petunjuk pakai lengkap, akun pengguna,
pendaftaran kit lewat QR, riwayat tes, unduh sertifikat, dan cek keaslian sertifikat untuk publik.

Next.js 15 (App Router) · Prisma + Postgres (Prisma Postgres di Vercel) · sesi login JWT di
cookie httpOnly · sertifikat PDF dengan pdf-lib.

## Menjalankan di komputer sendiri

```bash
npm install
cp .env.example .env        # isi DATABASE_URL, SESSION_SECRET, DEMO_PASSWORD
npx prisma migrate deploy   # membuat tabel di database
npm run db:seed             # akun demo + 3 kit uji
npm run dev                 # http://localhost:3000
```

Akun demo memakai `DEMO_EMAIL` / `DEMO_PASSWORD` dari `.env`. Kit `ARN-B-000101` sudah terdaftar
ke akun demo; `ARN-B-000102` dan `ARN-N-000201` bisa didaftarkan lewat QR.

## Deploy ke Vercel

1. Import repo ini di vercel.com (framework Next.js terdeteksi otomatis).
2. Di proyek Vercel: Storage → Create Database → Prisma Postgres, sambungkan ke proyek ini tanpa
   prefix. Integrasinya mengisi `DATABASE_URL`.
3. Settings → Environment Variables: `SESSION_SECRET` (`openssl rand -base64 32`) dan
   `NEXT_PUBLIC_SITE_URL` (alamat situsnya, untuk link di sertifikat dan QR).
4. Deploy ulang. `npm run build` menjalankan `prisma migrate deploy`, jadi tabel dibuat otomatis.
5. Opsional, untuk demo: isi data contoh dari komputer sendiri dengan URL database produksi
   (`DATABASE_URL=... DEMO_EMAIL=... DEMO_PASSWORD=... npm run db:seed`).

## Alur yang bisa dicoba

1. **Daftarkan kit dengan QR.** `npm run db:seed` membuat gambar kartu kit di `scripts/kit-cards/`.
   QR berisi `/k/<serial>#<kode rahasia>`: kode rahasia ada di bagian `#` sehingga tidak pernah
   dikirim ke server atau masuk log; halaman membacanya di browser, mengirimnya sekali, dan
   menyimpannya di tab selama pengguna masuk atau mendaftar.
2. **Kirim hasil tes dari "alat".** Selama aplikasi HP belum ada, `scripts/simulate-device.ts`
   memerankan alat + aplikasi: membuat data hasil, menandatanganinya dengan kunci alat (ECDSA P-256,
   seperti secure element ATECC608B), lalu mengirimnya ke `/api/results`.

   Satu kit hanya untuk satu kali tes: kit yang sudah punya hasil menolak unggahan berikutnya (409).

   ```bash
   npm run device -- ARN-B-000101 --run 1               # negatif (tambah --hpv1618, --other atau --invalid)
   npm run device -- ARN-B-000101 --run 2               # kit sudah dipakai: ditolak
   npm run device -- ARN-B-000102 --run 1 --tamper      # data diubah setelah ditandatangani: ditolak
   ```

   **Akun uji dengan kit dan hasilnya sekaligus** (`scripts/add-account.ts`): membuat akun (atau
   memakai akun yang sudah ada), satu kit baru per hasil, lalu mengirim hasil bertanda tangan ke
   situs di `NEXT_PUBLIC_SITE_URL` dan mencetak kode sertifikatnya. Akun masuk ke database di
   `DATABASE_URL`, jadi keduanya harus menunjuk ke tempat yang sama.

   ```bash
   npm run account -- nama@contoh.com password --name "Nama Lengkap"           # negatif, lain, 16/18
   npm run account -- nama@contoh.com password --results 1618,kosong           # tambah 2 kit ke akun itu
   ```

   Pilihan hasil: `negatif`, `lain` (HPV risiko tinggi lain), `1618`, `invalid`, `kosong` (kit tanpa hasil).
3. **Riwayat dan sertifikat** muncul di `/akun`; PDF hanya bisa diunduh pemilik kit.
4. **Cek keaslian** di `/verifikasi` (tanpa akun): dengan kode sertifikat, atau dengan mengunggah
   PDF (dibandingkan lewat SHA-256, sehingga perubahan satu byte pun ketahuan). Halaman publik tidak
   menampilkan hasil medis.

## Keamanan yang sudah ada

- Kata sandi di-hash dengan bcrypt (cost 12); pesan salah login sama untuk email tak dikenal dan
  kata sandi salah.
- Kit hanya bisa diklaim dengan kode rahasia kartu; server hanya menyimpan SHA-256 kode itu dan
  membandingkannya dalam waktu konstan; satu pesan untuk "seri tidak ada" dan "kode salah".
- Hasil tes hanya diterima bila tanda tangan alat cocok dengan kunci publik dari pabrik; hasil
  yang sama tidak bisa diunggah dua kali.
- Tujuan `?next=` setelah login dibatasi ke halaman di situs ini.

## Belum ada (fase berikutnya)

- Portal dokter (login, verifikasi STR, hasil yang dibagikan pasien dengan kode yang kedaluwarsa).
- Aplikasi HP (Flutter) yang membaca hasil lewat Bluetooth/NFC dan memanggil `/api/results`.
- Tanda tangan elektronik tersertifikasi (PSrE) pada PDF; sekarang PDF bertanda "CONTOH UJI COBA".
- Enkripsi hasil dengan kode rahasia kartu antara alat dan server.
- Pembatasan percobaan (rate limit) untuk login, klaim kit, dan unggah hasil.
- Verifikasi email dan lupa kata sandi.
- Pembayaran (Midtrans/Xendit), baru setelah izin edar Kemenkes.
- Deploy: ganti `provider` di `prisma/schema.prisma` ke `postgresql`, isi `DATABASE_URL`
  (mis. Supabase/Neon), set `SESSION_SECRET` dan `NEXT_PUBLIC_SITE_URL` di Vercel.
