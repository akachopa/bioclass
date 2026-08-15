import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Badge, Button, Card } from "@/components/ui";
import Link from "next/link";

export default async function StudentHome() {
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const profile = await prisma.studentProfile.findUnique({ where: { userId: user.id } });
  const person = await prisma.user.findUnique({ where: { id: user.id } });
  const lesson = await prisma.lesson.findFirst({
    where: { classroom: { members: { some: { userId: user.id } } } },
    orderBy: { updatedAt: "desc" },
  });
  const quiz = await prisma.quiz.findFirst({
    where: { published: true, classroom: { members: { some: { userId: user.id } } } },
  });
  const project = await prisma.project.findFirst({
    where: { classroom: { members: { some: { userId: user.id } } } },
  });
  const progress = await prisma.studentProgress.findFirst({ where: { userId: user.id } });
  const mission = await prisma.activity.findFirst({
    where: { kind: "NATURE", schoolId: user.schoolId ?? undefined },
  });

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-muted">Halo,</p>
        <h1 className="text-3xl font-extrabold">{person?.name ?? "Siswa"}.</h1>
      </div>
      <Card className="bg-gradient-to-br from-brand to-brand-2 text-white">
        <p className="text-sm text-emerald-100">Pembelajaran hari ini</p>
        <h2 className="mt-1 text-2xl font-extrabold">{lesson?.topicTitle ?? "Sistem Pernapasan"}</h2>
        <div className="mt-3 h-2 rounded-full bg-white/20">
          <div className="h-2 rounded-full bg-white" style={{ width: `${Math.round(progress?.completionPct ?? 78)}%` }} />
        </div>
        <p className="mt-2 text-sm">{Math.round(progress?.completionPct ?? 78)}% perjalanan</p>
        {lesson ? (
          <Link href={`/student/lesson/${lesson.id}`} className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-brand">
            Lanjut Belajar
          </Link>
        ) : null}
      </Card>
      <Card>
        <p className="text-xs font-bold uppercase text-brand">Today&apos;s Mission</p>
        <h3 className="mt-1 font-bold">{mission?.title ?? "Nature Challenge"}</h3>
        <p className="text-sm text-muted">{mission?.instructions}</p>
        <Link href="/student/challenge" className="mt-3 inline-flex">
          <Button variant="ghost">Mulai misi</Button>
        </Link>
      </Card>
      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center">
          <p className="text-xs text-muted">XP</p>
          <p className="text-xl font-extrabold text-brand">{profile?.xp ?? 0}</p>
        </Card>
        <Card className="text-center">
          <p className="text-xs text-muted">Level</p>
          <p className="text-xl font-extrabold text-brand">{profile?.level ?? 1}</p>
        </Card>
        <Card className="text-center">
          <p className="text-xs text-muted">Streak</p>
          <p className="text-xl font-extrabold text-brand">{profile?.streak ?? 0}</p>
        </Card>
      </div>
      <Card>
        <h3 className="font-bold">Mendatang</h3>
        <div className="mt-3 space-y-2 text-sm">
          {quiz ? (
            <Link href={`/student/quiz/${quiz.id}`} className="block rounded-2xl bg-mint px-3 py-2">
              Quiz · {quiz.title}
            </Link>
          ) : null}
          {project ? (
            <Link href={`/student/project/${project.id}`} className="block rounded-2xl bg-mint px-3 py-2">
              Project · {project.title}
            </Link>
          ) : null}
          <Link href="/student/explore" className="block rounded-2xl bg-mint px-3 py-2">
            Explore visual & lab
          </Link>
        </div>
      </Card>
      <div className="flex flex-wrap gap-2">
        <Badge>Young Scientist</Badge>
        <Badge tone="gold">Nature Explorer</Badge>
      </div>
    </div>
  );
}
