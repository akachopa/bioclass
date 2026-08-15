import { generateLessonPlanAction } from "@/features/lessons/actions";
import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { Badge, Button, Card, Input, Label, PageHeader, Select, Textarea } from "@/components/ui";

export default async function PlannerPage() {
  const { schoolId } = await requireSchoolId();
  const classes = await prisma.classroom.findMany({ where: { schoolId } });

  return (
    <div>
      <PageHeader
        title="AI Lesson Planner"
        subtitle="Isi konteks kelas. AI menyusun learning journey yang bisa langsung diajarkan."
        action={<Badge tone="gold">Demo AI siap tanpa API key</Badge>}
      />
      <Card>
        <form action={generateLessonPlanAction} className="grid gap-4 md:grid-cols-2">
          <div>
            <Label>Kelas</Label>
            <Select name="classroomId" defaultValue={classes[0]?.id}>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label>Jenjang</Label>
            <Input name="gradeLabel" defaultValue="XI IPA" />
          </div>
          <div className="md:col-span-2">
            <Label>Topik</Label>
            <Input name="topic" defaultValue="Sistem Pernapasan" required />
          </div>
          <div className="md:col-span-2">
            <Label>Tujuan pembelajaran</Label>
            <Textarea name="objectives" rows={2} placeholder="Siswa mampu menjelaskan pertukaran gas pada alveolus." />
          </div>
          <div>
            <Label>Durasi (menit)</Label>
            <Input name="durationMin" type="number" defaultValue={90} />
          </div>
          <div>
            <Label>Jumlah siswa</Label>
            <Input name="studentCount" type="number" defaultValue={32} />
          </div>
          <div>
            <Label>Fasilitas</Label>
            <Input name="facilities" defaultValue="Proyektor + Smartphone" />
          </div>
          <div>
            <Label>Model pembelajaran</Label>
            <Select name="learningModel" defaultValue="Diskusi Kelompok">
              <option>Diskusi Kelompok</option>
              <option>Inquiry</option>
              <option>Project Based Learning</option>
              <option>Discovery</option>
            </Select>
          </div>
          <div>
            <Label>Lokasi</Label>
            <Input name="location" defaultValue="Ruang kelas" />
          </div>
          <div>
            <Label>Tingkat kemampuan</Label>
            <Select name="abilityLevel" defaultValue="Campuran">
              <option>Dasar</option>
              <option>Campuran</option>
              <option>Mahir</option>
            </Select>
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold">
            <input type="checkbox" name="hasLab" /> Laboratorium tersedia
          </label>
          <div className="md:col-span-2">
            <Button type="submit">Buat Rencana dengan AI</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
