import { createJournalAction } from "@/features/journals/actions";
import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Button, Card, EmptyState, Input, Label, Textarea } from "@/components/ui";
import Link from "next/link";

export default async function JournalListPage() {
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const journals = await prisma.observationJournal.findMany({
    where: { userId: user.id },
    include: { entries: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">Journal Observasi</h1>
      <Card>
        <form action={createJournalAction} className="space-y-3">
          <div>
            <Label>Judul</Label>
            <Input name="title" defaultValue="Pertumbuhan Kacang Hijau" />
          </div>
          <div>
            <Label>Objek</Label>
            <Input name="objectName" defaultValue="Kacang hijau" />
          </div>
          <div>
            <Label>Tanggal mulai</Label>
            <Input name="startDate" type="date" />
          </div>
          <Textarea name="hypothesis" placeholder="Hipotesis" />
          <Button type="submit">Mulai Observasi</Button>
        </form>
      </Card>
      {journals.length === 0 ? (
        <EmptyState title="Belum ada journal." hint="Mulai observasi objek di sekitarmu." />
      ) : (
        journals.map((j) => (
          <Link key={j.id} href={`/student/journal/${j.id}`}>
            <Card className="mb-2">
              <h3 className="font-bold">{j.title}</h3>
              <p className="text-sm text-muted">{j.entries.length} entri</p>
            </Card>
          </Link>
        ))
      )}
    </div>
  );
}
