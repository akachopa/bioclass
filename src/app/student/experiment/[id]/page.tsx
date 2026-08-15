import { submitExperimentAction } from "@/features/experiments/actions";
import { EnzymeLab, EcosystemLab, GeneticsLab, OsmosisLab, PhotosynthesisLab } from "@/components/VirtualLab";
import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Button, Card, Textarea } from "@/components/ui";
import { notFound } from "next/navigation";

export default async function StudentExperimentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const experiment = await prisma.experiment.findUnique({ where: { id } });
  if (!experiment) notFound();

  async function submit(formData: FormData) {
    "use server";
    await submitExperimentAction(
      id,
      { note: "submitted" },
      String(formData.get("notes") || ""),
      String(formData.get("conclusion") || ""),
    );
  }

  const tools = experiment.tools as string[];
  const procedure = experiment.procedure as string[];
  const safety = experiment.safety as string[];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">{experiment.title}</h1>
      <p className="text-sm text-muted">{experiment.objective}</p>
      <Card>
        <h2 className="font-bold">Alat & bahan</h2>
        <ul className="mt-2 list-disc pl-5 text-sm">
          {tools.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Card>
      <Card>
        <h2 className="font-bold">Prosedur</h2>
        <ol className="mt-2 list-decimal pl-5 text-sm">
          {procedure.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
      </Card>
      <Card>
        <h2 className="font-bold">Keselamatan</h2>
        <ul className="mt-2 list-disc pl-5 text-sm">
          {safety.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Card>
      {experiment.simulator === "photosynthesis" ? <PhotosynthesisLab /> : null}
      {experiment.simulator === "enzyme" ? <EnzymeLab /> : null}
      {experiment.kind === "VIRTUAL" && !experiment.simulator ? (
        <div className="space-y-3">
          <OsmosisLab />
          <GeneticsLab />
          <EcosystemLab />
        </div>
      ) : null}
      <Card>
        <form action={submit} className="space-y-3">
          <Textarea name="notes" placeholder="Catatan observasi" />
          <Textarea name="conclusion" placeholder="Kesimpulan" />
          <Button type="submit">Kumpulkan hasil</Button>
        </form>
      </Card>
    </div>
  );
}
