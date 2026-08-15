import { QuizPlayer } from "@/components/QuizPlayer";
import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { notFound } from "next/navigation";

export default async function StudentQuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const quiz = await prisma.quiz.findUnique({
    where: { id },
    include: { questions: { include: { options: true }, orderBy: { order: "asc" } } },
  });
  if (!quiz) notFound();
  const attempt = await prisma.quizAttempt.findFirst({
    where: { quizId: id, userId: user.id, status: "SUBMITTED" },
    orderBy: { submittedAt: "desc" },
  });

  return (
    <QuizPlayer
      quizId={quiz.id}
      title={quiz.title}
      questions={quiz.questions.map((q) => ({
        id: q.id,
        type: q.type,
        prompt: q.prompt,
        options: q.options.map((o) => ({ label: o.label, text: o.text })),
      }))}
      previousPercent={
        attempt?.maxScore ? Math.round(((attempt.score ?? 0) / attempt.maxScore) * 100) : null
      }
    />
  );
}
