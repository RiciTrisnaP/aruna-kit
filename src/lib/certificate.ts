import "server-only";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import QRCode from "qrcode";

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const verifyUrl = (code: string) => `${siteUrl()}/verifikasi/${code}`;

export function resultText(r: { valid: boolean; hpv1618: boolean; otherHr: boolean }) {
  if (!r.valid) return "Tidak valid: kontrol sampel gagal, ulangi tes dengan kit baru";
  if (r.hpv1618 && r.otherHr) return "Positif HPV 16/18 dan HPV risiko tinggi lain";
  if (r.hpv1618) return "Positif HPV 16/18";
  if (r.otherHr) return "Positif HPV risiko tinggi lain (bukan 16/18)";
  return "Negatif HPV risiko tinggi";
}

const plum = rgb(0.165, 0.106, 0.18);
const rose = rgb(0.76, 0.28, 0.48);
const mist = rgb(0.45, 0.38, 0.45);

/** Build the certificate PDF. The bytes are stored once at issue; downloads serve those bytes. */
export async function buildCertificatePdf(c: {
  code: string; ownerName: string; serial: string; variant: string; testedAt: Date; issuedAt: Date;
  result: { valid: boolean; hpv1618: boolean; otherHr: boolean };
}) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`Sertifikat Aruna ${c.code}`);
  pdf.setAuthor("Aruna");
  pdf.setCreationDate(c.issuedAt);
  pdf.setModificationDate(c.issuedAt);
  const page = pdf.addPage([595.28, 841.89]); // A4
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const { width, height } = page.getSize();
  const left = 56;
  let y = height - 72;
  const line = (label: string, value: string) => {
    page.drawText(label, { x: left, y, size: 10, font, color: mist });
    page.drawText(value, { x: left + 150, y, size: 11, font: bold, color: plum });
    y -= 24;
  };

  page.drawRectangle({ x: 0, y: height - 8, width, height: 8, color: rose });
  page.drawText("ARUNA", { x: left, y, size: 14, font: bold, color: rose });
  y -= 36;
  page.drawText("Sertifikat Hasil Tes HPV", { x: left, y, size: 24, font: bold, color: plum });
  y -= 22;
  page.drawText("Tes molekuler (LAMP) dengan sampel yang diambil sendiri", { x: left, y, size: 11, font, color: mist });
  y -= 30;
  page.drawRectangle({ x: left, y: y - 6, width: width - 2 * left, height: 26, color: rgb(1, 0.93, 0.95) });
  page.drawText("CONTOH UJI COBA - BUKAN DOKUMEN MEDIS", { x: left + 10, y: y + 2, size: 11, font: bold, color: rose });
  y -= 44;

  line("Nama pemilik kit", c.ownerName);
  line("Nomor seri alat", `${c.serial} (${c.variant === "nfc" ? "NFC" : "Bluetooth"})`);
  line("Tanggal tes", c.testedAt.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }));
  line("Tanggal terbit", c.issuedAt.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }));
  y -= 8;
  page.drawText("Hasil", { x: left, y, size: 10, font, color: mist });
  y -= 22;
  page.drawText(resultText(c.result), { x: left, y, size: 16, font: bold, color: plum });
  y -= 40;

  const notes = [
    "Hasil ini ditandatangani secara digital oleh chip keamanan di dalam alat dan diperiksa oleh",
    "server Aruna sebelum sertifikat diterbitkan. Hasil positif perlu dikonfirmasi oleh tenaga",
    "kesehatan. Tanggal tes adalah waktu hasil diunggah (alat tidak memiliki jam).",
  ];
  for (const n of notes) { page.drawText(n, { x: left, y, size: 10, font, color: mist }); y -= 15; }

  const qr = await QRCode.toBuffer(verifyUrl(c.code), { margin: 1, width: 300, color: { dark: "#2a1b2e", light: "#ffffff" } });
  const img = await pdf.embedPng(qr);
  const qrSize = 120;
  page.drawImage(img, { x: left, y: 90, width: qrSize, height: qrSize });
  page.drawText("Periksa keaslian sertifikat ini", { x: left + qrSize + 20, y: 180, size: 12, font: bold, color: plum });
  page.drawText("Pindai kode QR atau buka:", { x: left + qrSize + 20, y: 160, size: 10, font, color: mist });
  page.drawText(verifyUrl(c.code), { x: left + qrSize + 20, y: 144, size: 10, font: bold, color: rose });
  page.drawText(`Kode sertifikat: ${c.code}`, { x: left + qrSize + 20, y: 120, size: 11, font: bold, color: plum });
  page.drawText("Perubahan apa pun pada berkas ini membuat pemeriksaan keaslian gagal.",
    { x: left + qrSize + 20, y: 104, size: 9, font, color: mist });

  return pdf.save();
}
