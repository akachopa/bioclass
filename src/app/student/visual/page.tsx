import { CellVisualizer } from "@/components/visualizer/Cell";
import { CirculationVisualizer } from "@/components/visualizer/Circulation";
import { DnaVisualizer } from "@/components/visualizer/Dna";
import { RespiratoryVisualizer } from "@/components/visualizer/Respiratory";
import { Card } from "@/components/ui";

export default function StudentVisualPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">Visualizer</h1>
      <Card>
        <RespiratoryVisualizer />
      </Card>
      <Card>
        <CellVisualizer />
      </Card>
      <Card>
        <CirculationVisualizer />
      </Card>
      <Card>
        <DnaVisualizer />
      </Card>
    </div>
  );
}
