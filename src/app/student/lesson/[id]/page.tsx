import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Button, Card } from "@/components/ui";
import { RespiratoryVisualizer } from "@/components/visualizer/Respiratory";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function StudentLessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const lesson = await prisma.lesson.findUnique({
    where: { id },
    include: { steps: { orderBy: { order: "asc" } }, activities: true, quizzes: true },
  });
  if (!lesson) notFound();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">{lesson.topicTitle}</h1>
      <p className="text-sm text-muted">{lesson.objectives}</p>
      {lesson.steps.map((step, index) => (
        <Card key={step.id}>
          <p className="text-xs font-bold text-brand">
            {index + 1}. {step.title} · {step.durationMin} mnt
          </p>
          <p className="mt-2 text-sm">{step.content}</p>
          {step.key === "visual" ? <div className="mt-4"><RespiratoryVisualizer /></div> : null}
        </Card>
      ))}
      <div className="flex flex-col gap-2">
        {lesson.activities[0] ? (
          <Link href={`/student/activity/${lesson.activities[0].id}`}>
            <Button className="w-full">Kerjakan aktivitas</Button>
          </Link>
        ) : null}
        {lesson.quizzes[0] ? (
          <Link href={`/student/quiz/${lesson.quizzes[0].id}`}>
            <Button variant="ghost" className="w-full">
              Mulai quiz
            </Button>
          </Link>
        ) : null}
        <Link href="/student/tutor" className="text-center text-sm font-bold text-brand">
          Tanya AI Tutor
        </Link>
      </div>
    </div>
  );
}
