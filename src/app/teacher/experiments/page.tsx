import { EnzymeLab, EcosystemLab, GeneticsLab, OsmosisLab, PhotosynthesisLab } from "@/components/VirtualLab";
import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { Card, PageHeader } from "@/components/ui";

export default async function ExperimentsPage() {
  const { schoolId } = await requireSchoolId();
  const labs = await prisma.experiment.findMany({ where: { schoolId } });

  return (
    <div>
      <PageHeader title="Eksperimen" subtitle="Virtual lab deterministik dan panduan praktikum nyata." />
      <div className="mb-6 grid gap-3 md:grid-cols-2">
        {labs.map((lab) => (
          <Card key={lab.id}>
            <p className="text-xs font-bold text-brand">{lab.kind}</p>
            <h3 className="font-bold">{lab.title}</h3>
            <p className="text-sm text-muted">{lab.objective}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <PhotosynthesisLab />
        <EnzymeLab />
        <OsmosisLab />
        <GeneticsLab />
        <div className="lg:col-span-2">
          <EcosystemLab />
        </div>
      </div>
    </div>
  );
}
