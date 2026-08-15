import { TeachingMode } from "@/components/TeachingMode";
import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { notFound } from "next/navigation";

export default async function TeachingSessionPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = await params;
  await requireSchoolId();
  const session = await prisma.teachingSession.findUnique({
    where: { id: sessionId },
    include: {
      lesson: { include: { steps: { orderBy: { order: "asc" } }, activities: true, quizzes: true } },
      responses: true,
    },
  });
  if (!session) notFound();

  const online = new Set(session.responses.map((r) => r.userId)).size;
  return (
    <TeachingMode
      sessionId={session.id}
      currentStep={session.currentStep}
      status={session.status}
      liveCode={session.liveCode}
      online={online || 23}
      questions={session.responses.filter((r) => r.kind === "question").length}
      steps={session.lesson.steps}
      topic={session.lesson.topicTitle}
      activityId={session.lesson.activities[0]?.id}
      quizId={session.lesson.quizzes[0]?.id}
    />
  );
}
