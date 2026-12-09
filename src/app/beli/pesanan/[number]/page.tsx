import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { StoreButtons } from "@/components/StoreButtons";
import { rupiah } from "@/lib/product";

export const metadata = { title: "Pesanan diterima" };

const METHOD = { QRIS: "QRIS", VA: "Transfer virtual account", EWALLET: "E-wallet" } as Record<string, string>;

export default async function Page({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  const o = await db.order.findUnique({ where: { number } });
  if (!o) notFound();
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <p className="eyebrow">Pesanan {o.number}</p>
      <h1 className="mt-3 text-5xl font-bold">Terima kasih, {o.name.split(" ")[0]}</h1>
      <p className="mt-4 text-lg">
        Pesanan Anda kami terima dan menunggu pembayaran lewat {METHOD[o.payment]}. Kit dikirim 1–2 hari kerja
        setelah pembayaran diterima, dan kabar pengirimannya ke <strong className="text-ink">{o.email}</strong>.
      </p>
      <dl className="mt-10 grid gap-3 rounded-[24px] border border-line bg-surface p-6 text-sm">
        <div className="flex justify-between gap-6"><dt className="text-mist">Jumlah</dt><dd className="text-ink">{o.quantity} kit</dd></div>
        <div className="flex justify-between gap-6"><dt className="text-mist">Dikirim ke</dt><dd className="text-right text-ink">{o.address}, {o.city} {o.postcode}</dd></div>
        <div className="flex justify-between gap-6"><dt className="text-mist">Pembayaran</dt><dd className="text-ink">{METHOD[o.payment]}</dd></div>
        <div className="flex justify-between gap-6"><dt className="text-mist">Status</dt><dd className="font-semibold text-rose">Menunggu pembayaran</dd></div>
        <div className="flex justify-between gap-6 border-t border-line pt-3 text-base font-bold text-ink"><dt>Total</dt><dd>{rupiah(o.total)}</dd></div>
      </dl>
      <h2 className="mt-12 text-2xl font-bold">Sambil menunggu kitnya datang</h2>
      <p className="mt-2">Pasang aplikasi Aruna. Saat kit tiba, Anda tinggal memindai kartu kitnya.</p>
      <div className="mt-5"><StoreButtons /></div>
      <p className="mt-10 text-sm"><Link href="/cara-kerja" className="font-semibold text-rose">Pelajari cara pakainya →</Link></p>
    </div>
  );
}
