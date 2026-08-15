import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Card, PageHeader } from "@/components/ui";

export default async function AdminContentPage() {
  await requireUser(["SUPER_ADMIN", "SCHOOL_ADMIN"]);
  const topics = await prisma.topic.findMany({ include: { chapter: true } });
  return (
    <div>
      <PageHeader title="Konten kurikulum" subtitle="Struktur fleksibel: Curriculum → Grade → Subject → Chapter → Topic." />
      {topics.map((t) => (
        <Card key={t.id} className="mb-2">
          <p className="text-xs text-muted">{t.chapter.title}</p>
          <p className="font-bold">{t.title}</p>
        </Card>
      ))}
    </div>
  );
}
