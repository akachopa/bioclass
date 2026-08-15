import { Card } from "@/components/ui";
import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <div className="grid min-h-screen place-items-center px-4">
      <Card className="max-w-md text-center">
        <h1 className="text-2xl font-extrabold">Lupa password</h1>
        <p className="mt-3 text-sm text-muted">
          Reset password via email akan tersedia pada fase berikutnya. Untuk demo, gunakan
          password <b>bioclass123</b>.
        </p>
        <Link href="/login" className="mt-5 inline-flex font-bold text-brand">
          Kembali masuk
        </Link>
      </Card>
    </div>
  );
}
