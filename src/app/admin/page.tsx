import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Card, PageHeader, StatCard } from "@/components/ui";

export default async function AdminHome() {
  await requireUser(["SUPER_ADMIN", "SCHOOL_ADMIN"]);
  const [schools, users, lessons, quizzes] = await Promise.all([
    prisma.school.count(),
    prisma.user.count(),
    prisma.lesson.count(),
    prisma.quiz.count(),
  ]);
  return (
    <div>
      <PageHeader title="Admin BioClass" subtitle="Kelola sekolah, pengguna, konten, dan langganan." />
      <div className="grid gap-4 sm:grid-cols-4">
        <StatCard label="Sekolah" value={schools} />
        <StatCard label="Pengguna" value={users} />
        <StatCard label="Lesson" value={lessons} />
        <StatCard label="Quiz" value={quizzes} />
      </div>
      <Card className="mt-6">
        <p className="text-sm text-muted">
          Super admin melihat seluruh tenant. School admin hanya data sekolahnya. Isolasi tenant
          diterapkan di query backend.
        </p>
      </Card>
    </div>
  );
}
