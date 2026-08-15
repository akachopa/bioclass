import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Card } from "@/components/ui";

export default async function StudentProgressPage() {
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const [progress, mastery, attempts, badges] = await Promise.all([
    prisma.studentProgress.findMany({ where: { userId: user.id }, include: { classroom: true } }),
    prisma.topicMastery.findMany({ where: { userId: user.id }, include: { topic: true } }),
    prisma.quizAttempt.findMany({ where: { userId: user.id }, include: { quiz: true } }),
    prisma.studentBadge.findMany({ where: { userId: user.id }, include: { badge: true } }),
  ]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">Progress</h1>
      {progress.map((p) => (
        <Card key={p.id}>
          <p className="text-sm text-muted">{p.classroom.name}</p>
          <p className="text-2xl font-extrabold text-brand">{Math.round(p.completionPct)}%</p>
        </Card>
      ))}
      {mastery.map((m) => (
        <Card key={m.id}>
          <div className="flex justify-between">
            <span>{m.topic.title}</span>
            <b>{Math.round(m.mastery)}%</b>
          </div>
        </Card>
      ))}
      {attempts.map((a) => (
        <Card key={a.id}>
          {a.quiz.title}: {a.maxScore ? Math.round(((a.score ?? 0) / a.maxScore) * 100) : 0}%
        </Card>
      ))}
      <div className="flex flex-wrap gap-2">
        {badges.map((b) => (
          <span key={b.id} className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-brand">
            {b.badge.name}
          </span>
        ))}
      </div>
    </div>
  );
}
