import { registerAction } from "@/features/auth/actions";
import { Button, Card, Input, Label, Select } from "@/components/ui";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="grid min-h-screen place-items-center px-4">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-extrabold">Buat akun BioClass</h1>
        <p className="mt-1 text-sm text-muted">Pilih peran guru atau siswa untuk mulai.</p>
        <form action={registerAction} className="mt-6 space-y-4">
          <div>
            <Label>Nama</Label>
            <Input name="name" required placeholder="Nama lengkap" />
          </div>
          <div>
            <Label>Email</Label>
            <Input name="email" type="email" required />
          </div>
          <div>
            <Label>Password</Label>
            <Input name="password" type="password" required minLength={6} />
          </div>
          <div>
            <Label>Peran</Label>
            <Select name="role" defaultValue="TEACHER">
              <option value="TEACHER">Guru</option>
              <option value="STUDENT">Siswa</option>
            </Select>
          </div>
          <Button className="w-full" type="submit">
            Daftar
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-bold text-brand">
            Masuk
          </Link>
        </p>
      </Card>
    </div>
  );
}
