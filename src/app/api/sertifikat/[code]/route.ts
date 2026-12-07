import { db } from "@/lib/db";
import { getSession } from "@/lib/session";

// The certificate PDF, byte for byte as issued. Only the kit's owner can download it.
export async function GET(_: Request, { params }: { params: Promise<{ code: string }> }) {
  const session = await getSession();
  if (!session) return new Response("Silakan masuk", { status: 401 });
  const { code } = await params;
  const cert = await db.certificate.findUnique({
    where: { code: code.toUpperCase() },
    select: { code: true, pdf: true, result: { select: { kit: { select: { ownerId: true } } } } },
  });
  if (!cert || cert.result.kit.ownerId !== session.userId) return new Response("Tidak ditemukan", { status: 404 });
  return new Response(new Uint8Array(cert.pdf), {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": `attachment; filename="sertifikat-aruna-${cert.code}.pdf"`,
      "cache-control": "private, no-store",
    },
  });
}
