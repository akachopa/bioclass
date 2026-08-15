import { submitActivityAction } from "@/features/activities/actions";
import { NatureGuide } from "@/components/NatureGuide";
import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Badge, Button, Card, Textarea } from "@/components/ui";
import { notFound } from "next/navigation";

export default async function StudentActivityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const activity = await prisma.activity.findUnique({
    where: { id },
    include: { submissions: { where: { userId: user.id } } },
  });
  if (!activity) notFound();

  async function submit(formData: FormData) {
    "use server";
    await submitActivityAction(id, formData);
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">{activity.title}</h1>
      <p className="text-sm text-muted">{activity.instructions}</p>
      {activity.submissions[0] ? <Badge>Sudah dikumpulkan</Badge> : null}
      <Card>
        <form action={submit} className="space-y-3">
          <Textarea name="response" placeholder="Jawaban / hasil observasi" rows={4} />
          <Textarea name="notes" placeholder="Catatan" rows={2} />
          <Button type="submit">Kumpulkan</Button>
        </form>
      </Card>
      {activity.kind === "NATURE" ? (
        <Card>
          <h2 className="font-bold">Biology Around Me</h2>
          <div className="mt-3">
            <NatureGuide />
          </div>
        </Card>
      ) : null}
    </div>
  );
}
