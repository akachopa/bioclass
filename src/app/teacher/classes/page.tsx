import { createClassAction } from "@/features/classes/actions";
import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { Button, Card, EmptyState, Input, Label, PageHeader } from "@/components/ui";
import Link from "next/link";

export default async function ClassesPage() {
  const { schoolId } = await requireSchoolId();
  const classes = await prisma.classroom.findMany({
    where: { schoolId },
    include: { _count: { select: { members: true, lessons: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <PageHeader title="Kelas" subtitle="Kelola rombongan belajar dan jadwal mengajar." />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <h2 className="mb-4 font-bold">Buat kelas</h2>
          <form action={createClassAction} className="space-y-3">
            <div>
              <Label>Nama kelas</Label>
              <Input name="name" required placeholder="XI IPA 3" />
            </div>
            <div>
              <Label>Jenjang</Label>
              <Input name="gradeLabel" required placeholder="XI IPA" />
            </div>
            <div>
              <Label>Jadwal</Label>
              <Input name="schedule" placeholder="09:30–11:00" />
            </div>
            <Button type="submit" className="w-full">
              Simpan kelas
            </Button>
          </form>
        </Card>
        <div className="space-y-3 lg:col-span-2">
          {classes.length === 0 ? (
            <EmptyState title="Belum ada kelas." hint="Buat kelas pertama untuk mulai Teaching Mode." />
          ) : (
            classes.map((item) => (
              <Link key={item.id} href={`/teacher/classes/${item.id}`}>
                <Card className="transition hover:-translate-y-0.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold">{item.name}</h3>
                      <p className="text-sm text-muted">
                        {item.gradeLabel} · {item.schedule ?? "Jadwal belum diatur"}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-brand">
                      {item._count.members} anggota · {item._count.lessons} lesson
                    </p>
                  </div>
                </Card>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
