import { classAnalytics } from "@/services/analytics";
import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { greetingForHour } from "@/lib/utils";
import { Badge, Button, Card, PageHeader, StatCard } from "@/components/ui";
import { auth } from "@/auth";
import Link from "next/link";
import { ProgressChart } from "@/components/ProgressChart";

export default async function TeacherDashboard() {
  const { user, schoolId } = await requireSchoolId();
  const session = await auth();
  const name = session?.user?.name ?? "Guru";

  const [classCount, students, activities, quizzes, classrooms, notifications] = await Promise.all([
    prisma.classroom.count({ where: { schoolId } }),
    prisma.schoolUser.count({ where: { schoolId, role: "STUDENT" } }),
    prisma.activitySubmission.count({ where: { activity: { schoolId } } }),
    prisma.quiz.count({ where: { schoolId } }),
    prisma.classroom.findMany({
      where: { schoolId, members: { some: { userId: user.id } } },
      include: { lessons: { take: 1, orderBy: { updatedAt: "desc" } } },
      take: 3,
    }),
    prisma.notification.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  const todayClass = classrooms[0];
  const analytics = todayClass ? await classAnalytics(todayClass.id) : null;
  const avg =
    analytics?.average ??
    Math.round(
      (await prisma.studentProgress.aggregate({ _avg: { averageScore: true } }))._avg.averageScore ?? 0,
    );

  return (
    <div>
      <PageHeader
        title={greetingForHour(new Date().getHours(), name)}
        subtitle="Siap mengubah materi Biologi menjadi pengalaman belajar hari ini?"
      />

      {todayClass ? (
        <Card className="mb-6 overflow-hidden bg-gradient-to-br from-brand to-brand-2 p-0 text-white">
          <div className="p-6">
            <p className="text-sm text-emerald-100">Kelas hari ini</p>
            <h2 className="mt-1 text-3xl font-extrabold">{todayClass.name}</h2>
            <p className="text-emerald-50">
              {todayClass.lessons[0]?.topicTitle ?? "Sistem Pernapasan"} · {todayClass.schedule}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {todayClass.lessons[0] ? (
                <Link href={`/teacher/lessons/${todayClass.lessons[0].id}`} className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand">
                  Mulai Mengajar
                </Link>
              ) : (
                <Link href="/teacher/planner" className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand">
                  Buat Lesson
                </Link>
              )}
              <Link href={`/teacher/classes/${todayClass.id}`} className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-bold">
                Lihat kelas
              </Link>
            </div>
          </div>
        </Card>
      ) : (
        <Card className="mb-6">
          <p className="font-bold">Belum ada kelas.</p>
          <Link href="/teacher/classes" className="mt-3 inline-flex">
            <Button>Buat Kelas Pertama</Button>
          </Link>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        <StatCard label="Kelas" value={classCount} />
        <StatCard label="Siswa aktif" value={students} />
        <StatCard label="Aktivitas selesai" value={activities} />
        <StatCard label="Tugas masuk" value={activities} />
        <StatCard label="Quiz" value={quizzes} />
        <StatCard label="Rata-rata nilai" value={avg} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h3 className="font-bold">Progress pemahaman siswa</h3>
          <ProgressChart
            data={(analytics?.progress ?? []).slice(0, 8).map((p) => ({
              name: p.user.name.split(" ")[0],
              nilai: Math.round(p.averageScore),
            }))}
          />
        </Card>
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-bold">AI Insight</h3>
            {analytics?.demoAI ? <Badge tone="gold">Demo AI</Badge> : <Badge>AI</Badge>}
          </div>
          <p className="text-sm text-muted">
            {analytics?.insight.insight ??
              "38% siswa masih kesulitan memahami pertukaran gas pada alveolus."}
          </p>
          <p className="mt-3 text-sm font-semibold text-brand">
            {analytics?.insight.recommendation ?? "Gunakan visualizer alveolus lalu quiz formatif."}
          </p>
          <Link href="/teacher/reports" className="mt-4 inline-flex">
            <Button variant="ghost">Lihat Rekomendasi</Button>
          </Link>
        </Card>
      </div>

      <Card className="mt-6">
        <h3 className="mb-3 font-bold">Aktivitas terbaru</h3>
        <ul className="space-y-3">
          {notifications.map((item) => (
            <li key={item.id} className="flex items-start justify-between gap-3 rounded-2xl bg-mint px-4 py-3">
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-muted">{item.body}</p>
              </div>
              {item.href ? (
                <Link href={item.href} className="text-sm font-bold text-brand">
                  Buka
                </Link>
              ) : null}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
