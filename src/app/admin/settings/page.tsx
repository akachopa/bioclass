import { Card, PageHeader } from "@/components/ui";

export default function AdminSettingsPage() {
  return (
    <div>
      <PageHeader title="Pengaturan sistem" />
      <Card>
        <p className="text-sm">AI_PROVIDER: {process.env.AI_PROVIDER ?? "mock"}</p>
        <p className="text-sm">STORAGE_PROVIDER: {process.env.STORAGE_PROVIDER ?? "local"}</p>
        <p className="mt-3 text-sm text-muted">
          Konfigurasi AI dan storage melalui environment variables. Tidak ada secret yang di-commit.
        </p>
      </Card>
    </div>
  );
}
