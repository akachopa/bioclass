import { CellVisualizer } from "@/components/visualizer/Cell";
import { CirculationVisualizer } from "@/components/visualizer/Circulation";
import { DnaVisualizer } from "@/components/visualizer/Dna";
import { RespiratoryVisualizer } from "@/components/visualizer/Respiratory";
import { Card, PageHeader } from "@/components/ui";

export default function VisualizerPage() {
  return (
    <div>
      <PageHeader
        title="Biology Visualizer"
        subtitle="Klik struktur untuk melihat nama dan fungsi. Siap di-upgrade ke 3D."
      />
      <div className="space-y-6">
        <Card>
          <h2 className="mb-4 text-xl font-bold">Sistem Pernapasan</h2>
          <RespiratoryVisualizer />
        </Card>
        <Card>
          <h2 className="mb-4 text-xl font-bold">Sel</h2>
          <CellVisualizer />
        </Card>
        <Card>
          <h2 className="mb-4 text-xl font-bold">Sistem Peredaran Darah</h2>
          <CirculationVisualizer />
        </Card>
        <Card>
          <h2 className="mb-4 text-xl font-bold">DNA</h2>
          <DnaVisualizer />
        </Card>
      </div>
    </div>
  );
}
