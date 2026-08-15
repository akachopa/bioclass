import { loginAction } from "@/features/auth/actions";
import { Button, Card, Input, Label } from "@/components/ui";
import Link from "next/link";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <div className="grid min-h-screen place-items-center px-4">
      <Card className="w-full max-w-md">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white">🌿</div>
          <h1 className="text-2xl font-extrabold">Masuk ke BioClass</h1>
          <p className="mt-1 text-sm text-muted">Gunakan akun demo atau akun yang sudah didaftarkan.</p>
        </div>
        {error ? (
          <p className="mb-4 rounded-2xl bg-red-50 px-3 py-2 text-sm text-red-700">
            Email atau password tidak valid.
          </p>
        ) : null}
        <form action={loginAction} className="space-y-4">
          <div>
            <Label>Email</Label>
            <Input name="email" type="email" required placeholder="teacher@bioclass.local" />
          </div>
          <div>
            <Label>Password</Label>
            <Input name="password" type="password" required placeholder="bioclass123" />
          </div>
          <Button className="w-full" type="submit">
            Masuk
          </Button>
        </form>
        <div className="mt-5 space-y-2 text-center text-sm">
          <p className="text-muted">
            Belum punya akun?{" "}
            <Link href="/register" className="font-bold text-brand">
              Daftar
            </Link>
          </p>
          <Link href="/forgot-password" className="text-muted">
            Lupa password
          </Link>
        </div>
      </Card>
    </div>
  );
}
