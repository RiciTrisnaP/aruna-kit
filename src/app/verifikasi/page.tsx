import { redirect } from "next/navigation";
import PdfCheck from "./PdfCheck";

export const metadata = { title: "Cek keaslian sertifikat" };

async function goToCode(form: FormData) {
  "use server";
  const code = String(form.get("code") ?? "").trim().toUpperCase().replace(/\s+/g, "");
  if (code) redirect(`/verifikasi/${encodeURIComponent(code)}`);
}

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <p className="eyebrow">Untuk pasien, dokter, dan siapa pun</p>
      <h1 className="mt-3 text-5xl font-semibold">Cek keaslian sertifikat</h1>
      <p className="mt-4 text-lg text-ink/80">Pastikan sertifikat hasil tes Aruna benar diterbitkan oleh Aruna dan berkasnya tidak diubah. Tidak perlu akun.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <form action={goToCode} className="card p-6 grid gap-3 content-start">
          <h2 className="text-2xl font-semibold">Dengan kode</h2>
          <p className="text-sm text-mist">Kode tercetak di sertifikat, misalnya ARN-7K2Q-9MXD. Memindai kode QR di sertifikat membuka halaman yang sama.</p>
          <label className="label" htmlFor="code">Kode sertifikat</label>
          <input className="field uppercase font-mono" id="code" name="code" placeholder="ARN-XXXX-XXXX" required />
          <button className="btn">Periksa</button>
        </form>
        <PdfCheck />
      </div>

      <p className="mt-8 text-sm text-mist">Demi privasi, halaman ini tidak menampilkan hasil medis. Pemeriksaan berkas membandingkan sidik digital (SHA-256) PDF dengan yang diterbitkan: perubahan satu huruf pun membuatnya tidak cocok.</p>
    </div>
  );
}
