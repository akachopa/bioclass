import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { Button, Card, EmptyState, PageHeader } from "@/components/ui";
import Link from "next/link";

export default async function TeachIndexPage() {
  const { schoolId } = await requireSchoolId();
  const sessions = await prisma.teachingSession.findMany({
    where: { lesson: { schoolId } },
    include: { lesson: true },
    orderBy: { startedAt: "desc" },
    take: 10,
  });
  const lessons = await prisma.lesson.findMany({
    where: { schoolId, status: "READY" },
    take: 6,
  });

  return (
    <div>
      <PageHeader title="Mengajar" subtitle="Pilih lesson lalu masuk Teaching Mode layar penuh." />
      {lessons.length === 0 ? (
        <EmptyState
          title="Belum ada lesson siap."
          hint="Buat journey dulu di Lesson Planner."
          action={
            <Link href="/teacher/planner">
              <Button>Buka Planner</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {lessons.map((lesson) => (
            <Card key={lesson.id}>
              <h3 className="font-bold">{lesson.title}</h3>
              <p className="text-sm text-muted">{lesson.topicTitle}</p>
              <Link href={`/teacher/lessons/${lesson.id}`} className="mt-3 inline-flex text-sm font-bold text-brand">
                Siapkan & mulai
              </Link>
            </Card>
          ))}
        </div>
      )}
      <h2 className="mb-3 mt-8 font-bold">Sesi terakhir</h2>
      <div className="space-y-2">
        {sessions.map((s) => (
          <Link key={s.id} href={`/teacher/teach/${s.id}`}>
            <Card>
              {s.lesson.title} · {s.status}
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
