import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { Card, PageHeader } from "@/components/ui";

export default async function StudentsPage() {
  const { schoolId } = await requireSchoolId();
  const students = await prisma.user.findMany({
    where: { role: "STUDENT", schoolUsers: { some: { schoolId } } },
    include: { studentProfile: true, progress: true },
    orderBy: { name: "asc" },
  });
  return (
    <div>
      <PageHeader title="Siswa" subtitle="Progress, XP, dan penguasaan topik per siswa di sekolahmu." />
      <div className="grid gap-3 md:grid-cols-2">
        {students.map((s) => (
          <Card key={s.id}>
            <h3 className="font-bold">{s.name}</h3>
            <p className="text-sm text-muted">{s.email}</p>
            <p className="mt-2 text-sm">
              XP {s.studentProfile?.xp ?? 0} · Level {s.studentProfile?.level ?? 1} · Rata-rata{" "}
              {Math.round(s.progress[0]?.averageScore ?? 0)}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
