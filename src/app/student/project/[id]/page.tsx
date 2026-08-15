import { addProjectLogAction } from "@/features/projects/actions";
import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Button, Card, Input, Textarea } from "@/components/ui";
import { notFound } from "next/navigation";

export default async function StudentProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const project = await prisma.project.findUnique({
    where: { id },
    include: { milestones: true, submissions: { where: { userId: user.id } } },
  });
  if (!project) notFound();
  const logs = (project.submissions[0]?.logs as { date: string; condition: string; notes?: string }[]) ?? [];

  async function add(formData: FormData) {
    "use server";
    await addProjectLogAction(id, {
      date: String(formData.get("date") || new Date().toISOString().slice(0, 10)),
      condition: String(formData.get("condition") || ""),
      temperature: String(formData.get("temperature") || ""),
      humidity: String(formData.get("humidity") || ""),
      notes: String(formData.get("notes") || ""),
    });
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">{project.title}</h1>
      <p className="text-sm text-muted">{project.objective}</p>
      <Card>
        <p className="text-sm">
          Progress {logs.length}/{project.durationDays} hari
        </p>
        <div className="mt-2 h-2 rounded-full bg-mint">
          <div
            className="h-2 rounded-full bg-brand"
            style={{ width: `${Math.min(100, (logs.length / project.durationDays) * 100)}%` }}
          />
        </div>
      </Card>
      {logs.map((log, i) => (
        <Card key={`${log.date}-${i}`}>
          <p className="text-xs text-muted">{log.date}</p>
          <p className="font-bold">{log.condition}</p>
          <p className="text-sm">{log.notes}</p>
        </Card>
      ))}
      <Card>
        <form action={add} className="space-y-3">
          <Input name="date" type="date" />
          <Input name="condition" placeholder="Kondisi" />
          <Input name="temperature" placeholder="Suhu" />
          <Input name="humidity" placeholder="Kelembapan" />
          <Textarea name="notes" placeholder="Catatan" />
          <Button type="submit">Tambah log harian</Button>
        </form>
      </Card>
    </div>
  );
}
