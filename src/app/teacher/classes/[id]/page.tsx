import { addStudentToClassAction } from "@/features/classes/actions";
import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { Button, Card, Input, PageHeader, StatCard } from "@/components/ui";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ClassDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { schoolId } = await requireSchoolId();
  const classroom = await prisma.classroom.findFirst({
    where: { id, schoolId },
    include: {
      members: { include: { user: true } },
      lessons: true,
      quizzes: true,
    },
  });
  if (!classroom) notFound();

  async function add(formData: FormData) {
    "use server";
    await addStudentToClassAction(id, String(formData.get("email") || ""));
  }

  return (
    <div>
      <PageHeader
        title={classroom.name}
        subtitle={`${classroom.gradeLabel} · ${classroom.schedule ?? "Tanpa jadwal"}`}
        action={
          <Link href="/teacher/planner">
            <Button>Buat lesson</Button>
          </Link>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Anggota" value={classroom.members.length} />
        <StatCard label="Lesson" value={classroom.lessons.length} />
        <StatCard label="Quiz" value={classroom.quizzes.length} />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="mb-3 font-bold">Anggota</h3>
          <form action={add} className="mb-4 flex gap-2">
            <Input name="email" placeholder="email siswa" />
            <Button type="submit">Tambah</Button>
          </form>
          <ul className="space-y-2">
            {classroom.members.map((m) => (
              <li key={m.id} className="flex justify-between rounded-2xl bg-mint px-3 py-2 text-sm">
                <span className="font-semibold">{m.user.name}</span>
                <span className="text-muted">{m.role}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h3 className="mb-3 font-bold">Lesson</h3>
          <ul className="space-y-2">
            {classroom.lessons.map((lesson) => (
              <li key={lesson.id}>
                <Link href={`/teacher/lessons/${lesson.id}`} className="font-semibold text-brand">
                  {lesson.title}
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
