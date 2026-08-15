import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { Card, PageHeader } from "@/components/ui";
import Link from "next/link";

export default async function LibraryPage() {
  const { schoolId } = await requireSchoolId();
  const [lessons, activities, experiments, quizzes, projects] = await Promise.all([
    prisma.lesson.findMany({ where: { schoolId } }),
    prisma.activity.findMany({ where: { schoolId } }),
    prisma.experiment.findMany({ where: { schoolId } }),
    prisma.quiz.findMany({ where: { schoolId } }),
    prisma.project.findMany({ where: { schoolId } }),
  ]);

  const groups = [
    { title: "Lesson", items: lessons.map((i) => ({ id: i.id, title: i.title, href: `/teacher/lessons/${i.id}` })) },
    { title: "Aktivitas", items: activities.map((i) => ({ id: i.id, title: i.title, href: "/teacher/activities" })) },
    { title: "Eksperimen", items: experiments.map((i) => ({ id: i.id, title: i.title, href: "/teacher/experiments" })) },
    { title: "Quiz", items: quizzes.map((i) => ({ id: i.id, title: i.title, href: "/teacher/quizzes" })) },
    { title: "Project", items: projects.map((i) => ({ id: i.id, title: i.title, href: "/teacher/projects" })) },
  ];

  return (
    <div>
      <PageHeader title="Library" subtitle="Telusuri, favoritkan, dan assign ulang konten." />
      <div className="space-y-6">
        {groups.map((group) => (
          <section key={group.title}>
            <h2 className="mb-3 font-bold">{group.title}</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {group.items.map((item) => (
                <Link key={item.id} href={item.href}>
                  <Card>{item.title}</Card>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
