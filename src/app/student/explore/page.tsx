import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Card } from "@/components/ui";
import Link from "next/link";

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const { q } = await searchParams;
  const query = q?.trim();
  const [lessons, activities, experiments, quizzes, projects] = await Promise.all([
    prisma.lesson.findMany({
      where: {
        schoolId: user.schoolId ?? undefined,
        title: query ? { contains: query, mode: "insensitive" } : undefined,
      },
      take: 8,
    }),
    prisma.activity.findMany({ where: { schoolId: user.schoolId ?? undefined }, take: 8 }),
    prisma.experiment.findMany({ where: { schoolId: user.schoolId ?? undefined }, take: 8 }),
    prisma.quiz.findMany({ where: { schoolId: user.schoolId ?? undefined, published: true }, take: 8 }),
    prisma.project.findMany({ where: { schoolId: user.schoolId ?? undefined }, take: 8 }),
  ]);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold">Explore</h1>
      <form>
        <input
          name="q"
          defaultValue={q}
          placeholder="Cari topik, lab, quiz..."
          className="w-full rounded-2xl border border-line px-4 py-3"
        />
      </form>
      <section>
        <h2 className="mb-2 font-bold">Lesson</h2>
        {lessons.map((i) => (
          <Link key={i.id} href={`/student/lesson/${i.id}`}>
            <Card className="mb-2">{i.title}</Card>
          </Link>
        ))}
      </section>
      <section>
        <h2 className="mb-2 font-bold">Visual & Activity</h2>
        <Link href="/student/visual">
          <Card className="mb-2">Biology Visualizer</Card>
        </Link>
        {activities.map((i) => (
          <Link key={i.id} href={`/student/activity/${i.id}`}>
            <Card className="mb-2">{i.title}</Card>
          </Link>
        ))}
      </section>
      <section>
        <h2 className="mb-2 font-bold">Experiment</h2>
        {experiments.map((i) => (
          <Link key={i.id} href={`/student/experiment/${i.id}`}>
            <Card className="mb-2">{i.title}</Card>
          </Link>
        ))}
      </section>
      <section>
        <h2 className="mb-2 font-bold">Quiz & Project</h2>
        {quizzes.map((i) => (
          <Link key={i.id} href={`/student/quiz/${i.id}`}>
            <Card className="mb-2">{i.title}</Card>
          </Link>
        ))}
        {projects.map((i) => (
          <Link key={i.id} href={`/student/project/${i.id}`}>
            <Card className="mb-2">{i.title}</Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
