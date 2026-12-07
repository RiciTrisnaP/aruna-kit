import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { signup } from "@/app/actions/auth";
import { currentUser } from "@/lib/session";

export const metadata = { title: "Daftar" };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  if (await currentUser()) redirect(next?.startsWith("/") ? next : "/akun");
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-4xl font-semibold mb-2">Buat akun</h1>
      <p className="text-mist mb-8">Satu akun untuk semua kit Aruna Anda dan riwayat hasilnya.</p>
      <AuthForm mode="signup" action={signup} next={next} />
    </div>
  );
}
