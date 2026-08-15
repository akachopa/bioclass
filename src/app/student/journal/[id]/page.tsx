import { addJournalEntryAction } from "@/features/journals/actions";
import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Button, Card, Input, Textarea } from "@/components/ui";
import { GrowthChart } from "@/components/GrowthChart";
import { notFound } from "next/navigation";

export default async function JournalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const journal = await prisma.observationJournal.findFirst({
    where: { id, userId: user.id },
    include: { entries: { orderBy: { observedAt: "asc" } } },
  });
  if (!journal) notFound();

  async function add(formData: FormData) {
    "use server";
    await addJournalEntryAction(id, formData);
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">{journal.title}</h1>
      <p className="text-sm text-muted">{journal.hypothesis}</p>
      <GrowthChart
        data={journal.entries
          .filter((e) => e.measurement != null)
          .map((e) => ({
            date: e.observedAt.toISOString().slice(5, 10),
            value: e.measurement ?? 0,
          }))}
      />
      {journal.entries.map((e) => (
        <Card key={e.id}>
          <p className="text-xs text-muted">{e.observedAt.toLocaleDateString("id-ID")}</p>
          <p className="font-bold">
            {e.measurement} {e.unit}
          </p>
          <p className="text-sm">{e.notes}</p>
        </Card>
      ))}
      <Card>
        <form action={add} className="space-y-3">
          <Input name="observedAt" type="date" />
          <Input name="measurement" type="number" step="0.1" placeholder="Pengukuran" />
          <Input name="unit" defaultValue="cm" />
          <Textarea name="notes" placeholder="Catatan" />
          <Input name="environment" placeholder="Kondisi lingkungan" />
          <input type="file" name="photo" accept="image/*" />
          <Button type="submit">Tambah entri</Button>
        </form>
      </Card>
    </div>
  );
}
