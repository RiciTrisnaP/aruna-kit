import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { login } from "@/app/actions/auth";
import { currentUser } from "@/lib/session";

export const metadata = { title: "Masuk" };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  if (await currentUser()) redirect(next?.startsWith("/") ? next : "/akun");
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-4xl font-semibold mb-2">Masuk</h1>
      <p className="text-mist mb-8">Lihat riwayat tes, unduh sertifikat, dan daftarkan kit baru.</p>
      <AuthForm mode="login" action={login} next={next} />
    </div>
  );
}
