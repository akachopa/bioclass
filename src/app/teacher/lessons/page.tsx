import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { Badge, Button, Card, EmptyState, PageHeader } from "@/components/ui";
import Link from "next/link";

export default async function LessonsPage() {
  const { schoolId } = await requireSchoolId();
  const lessons = await prisma.lesson.findMany({
    where: { schoolId },
    include: { classroom: true, steps: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div>
      <PageHeader
        title="Pelajaran"
        subtitle="Journey yang siap diajarkan atau dijadikan template."
        action={
          <Link href="/teacher/planner">
            <Button>Lesson Planner</Button>
          </Link>
        }
      />
      {lessons.length === 0 ? (
        <EmptyState
          title="Belum ada lesson."
          hint="Gunakan AI Lesson Planner untuk menyusun journey pertama."
          action={
            <Link href="/teacher/planner">
              <Button>Buat Lesson</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {lessons.map((lesson) => (
            <Link key={lesson.id} href={`/teacher/lessons/${lesson.id}`}>
              <Card className="h-full">
                <Badge>{lesson.status}</Badge>
                <h3 className="mt-3 text-lg font-bold">{lesson.title}</h3>
                <p className="text-sm text-muted">
                  {lesson.topicTitle} · {lesson.classroom?.name ?? "Tanpa kelas"} · {lesson.durationMin} menit
                </p>
                <p className="mt-2 text-sm">{lesson.steps.length} tahap journey</p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
