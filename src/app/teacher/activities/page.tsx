import { createActivityAction, createNatureMissionAction } from "@/features/activities/actions";
import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { Button, Card, EmptyState, Input, PageHeader, Textarea } from "@/components/ui";

export default async function ActivitiesPage() {
  const { schoolId } = await requireSchoolId();
  const items = await prisma.activity.findMany({
    where: { schoolId },
    include: { _count: { select: { submissions: true } }, classroom: true },
    orderBy: { createdAt: "desc" },
  });
  const classes = await prisma.classroom.findMany({ where: { schoolId } });

  return (
    <div>
      <PageHeader title="Aktivitas" subtitle="Tugas konkret, observasi, dan Biology Around Me." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-3 font-bold">Buat aktivitas</h2>
          <form action={createActivityAction} className="space-y-3">
            <Input name="title" placeholder="Judul" required />
            <select name="classroomId" className="w-full rounded-2xl border border-line px-4 py-3 text-sm">
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <Textarea name="description" placeholder="Deskripsi" />
            <Textarea name="instructions" placeholder="Instruksi siswa" />
            <Button type="submit">Simpan</Button>
          </form>
          <form action={createNatureMissionAction} className="mt-6 space-y-3 border-t border-line pt-4">
            <h3 className="font-bold">Biology Around Me</h3>
            <Input name="title" defaultValue="Keanekaragaman Hayati di Sekolah" />
            <Textarea name="instructions" defaultValue="Temukan 5 organisme di sekitar sekolah." />
            <Button type="submit" variant="ghost">
              Buat misi alam
            </Button>
          </form>
        </Card>
        <div className="space-y-3">
          {items.length === 0 ? (
            <EmptyState title="Belum ada aktivitas." hint="Buat aktivitas pertama untuk kelasmu." />
          ) : (
            items.map((item) => (
              <Card key={item.id}>
                <p className="text-xs font-bold text-brand">{item.kind}</p>
                <h3 className="font-bold">{item.title}</h3>
                <p className="text-sm text-muted">
                  {item.classroom?.name} · {item._count.submissions} pengumpulan
                </p>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
