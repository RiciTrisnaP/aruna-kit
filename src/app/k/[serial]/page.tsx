import { getSession } from "@/lib/session";
import ClaimFromQr from "./ClaimFromQr";

export const metadata = { title: "Daftarkan kit" };

// The kit-card QR opens /k/<serial>#<secret>. The secret is in the URL fragment, which browsers
// never send to the server or put in logs; the page reads it in the browser and posts it once.
export default async function Page({ params }: { params: Promise<{ serial: string }> }) {
  const { serial } = await params;
  const loggedIn = Boolean(await getSession());
  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <p className="eyebrow">Kartu kit Aruna</p>
      <h1 className="mt-3 text-4xl font-semibold">Daftarkan kit {decodeURIComponent(serial).toUpperCase()}</h1>
      <p className="mt-3 text-ink/80">Kit yang terdaftar di akun Anda akan menyimpan riwayat tes dan sertifikatnya.</p>
      <div className="mt-8">
        <ClaimFromQr serial={decodeURIComponent(serial).toUpperCase()} loggedIn={loggedIn} />
      </div>
    </div>
  );
}
