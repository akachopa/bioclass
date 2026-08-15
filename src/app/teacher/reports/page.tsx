import { classAnalytics } from "@/services/analytics";
import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { Badge, Card, PageHeader } from "@/components/ui";
import { ProgressChart } from "@/components/ProgressChart";

export default async function ReportsPage() {
  const { schoolId } = await requireSchoolId();
  const classroom = await prisma.classroom.findFirst({
    where: { schoolId },
    orderBy: { createdAt: "asc" },
  });
  const analytics = classroom ? await classAnalytics(classroom.id) : null;

  return (
    <div>
      <PageHeader title="Laporan" subtitle="Analitik kelas, penguasaan topik, dan rekomendasi AI." />
      <div className="grid gap-4 lg:grid-cols-3">
        {analytics?.topics.map((t) => (
          <Card key={t.topic}>
            <p className="text-sm text-muted">{t.topic}</p>
            <p className="text-3xl font-extrabold text-brand">{t.value}%</p>
          </Card>
        ))}
      </div>
      <Card className="mt-6">
        <div className="mb-2 flex items-center gap-2">
          <h3 className="font-bold">Insight AI</h3>
          {analytics?.demoAI ? <Badge tone="gold">Demo AI</Badge> : null}
        </div>
        <p>{analytics?.insight.insight}</p>
        <p className="mt-2 font-semibold text-brand">{analytics?.insight.recommendation}</p>
      </Card>
      <Card className="mt-6">
        <ProgressChart
          data={(analytics?.progress ?? []).map((p) => ({
            name: p.user.name.split(" ")[0],
            nilai: Math.round(p.averageScore),
          }))}
        />
      </Card>
    </div>
  );
}
