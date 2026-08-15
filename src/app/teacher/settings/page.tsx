import { auth } from "@/auth";
import { Card, PageHeader } from "@/components/ui";

export default async function TeacherSettingsPage() {
  const session = await auth();
  return (
    <div>
      <PageHeader title="Pengaturan" subtitle="Profil guru dan preferensi kelas." />
      <Card>
        <p className="font-bold">{session?.user?.name}</p>
        <p className="text-sm text-muted">{session?.user?.email}</p>
        <p className="mt-3 text-sm">Sekolah: {session?.user?.schoolName ?? "-"}</p>
        <p className="text-sm">Peran: {session?.user?.role}</p>
      </Card>
    </div>
  );
}
