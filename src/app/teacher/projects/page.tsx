import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { Card, PageHeader } from "@/components/ui";

export default async function ProjectsPage() {
  const { schoolId } = await requireSchoolId();
  const projects = await prisma.project.findMany({
    where: { schoolId },
    include: { milestones: true, submissions: true, classroom: true },
  });
  return (
    <div>
      <PageHeader title="Project" subtitle="Project-based learning dengan milestone dan log harian." />
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <Card key={p.id}>
            <h3 className="text-lg font-bold">{p.title}</h3>
            <p className="text-sm text-muted">
              {p.classroom?.name} · {p.durationDays} hari · {p.submissions.length} pengumpulan
            </p>
            <p className="mt-2 text-sm">{p.objective}</p>
            <ul className="mt-3 list-disc pl-5 text-sm">
              {p.milestones.map((m) => (
                <li key={m.id}>{m.title}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
