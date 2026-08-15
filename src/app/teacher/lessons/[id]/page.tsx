import { saveLessonTemplateAction, startTeachingAction, updateLessonStepsAction } from "@/features/lessons/actions";
import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { Badge, Button, Card, PageHeader, Textarea } from "@/components/ui";
import { notFound } from "next/navigation";

export default async function LessonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { schoolId } = await requireSchoolId();
  const lesson = await prisma.lesson.findFirst({
    where: { id, schoolId },
    include: { steps: { orderBy: { order: "asc" } }, classroom: true },
  });
  if (!lesson) notFound();
  const existingSteps = lesson.steps;

  async function save(formData: FormData) {
    "use server";
    const steps = existingSteps.map((step) => ({
      id: step.id,
      content: String(formData.get(`content-${step.id}`) || step.content),
      durationMin: Number(formData.get(`duration-${step.id}`) || step.durationMin),
    }));
    await updateLessonStepsAction(id, steps);
  }

  async function start() {
    "use server";
    await startTeachingAction(id);
  }

  async function template() {
    "use server";
    await saveLessonTemplateAction(id);
  }

  return (
    <div>
      <PageHeader
        title={lesson.title}
        subtitle={`${lesson.topicTitle} · ${lesson.gradeLabel} · ${lesson.classroom?.name ?? ""}`}
        action={
          <div className="flex gap-2">
            <form action={template}>
              <Button variant="outline" type="submit">
                Simpan template
              </Button>
            </form>
            <form action={start}>
              <Button type="submit">Mulai Mengajar</Button>
            </form>
          </div>
        }
      />
      <Card className="mb-4">
        <Badge>Tujuan</Badge>
        <p className="mt-2 text-sm">{lesson.objectives}</p>
      </Card>
      <form action={save} className="space-y-3">
        {lesson.steps.map((step, index) => (
          <Card key={step.id}>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-bold">
                {index + 1}. {step.title}
              </h3>
              <input
                name={`duration-${step.id}`}
                type="number"
                defaultValue={step.durationMin}
                className="w-20 rounded-xl border border-line px-2 py-1 text-sm"
              />
            </div>
            <Textarea name={`content-${step.id}`} defaultValue={step.content} rows={3} />
          </Card>
        ))}
        <Button type="submit">Simpan perubahan</Button>
      </form>
    </div>
  );
}
