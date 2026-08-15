import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Card, PageHeader } from "@/components/ui";

export default async function AdminSchoolsPage() {
  const user = await requireUser(["SUPER_ADMIN", "SCHOOL_ADMIN"]);
  const schools = await prisma.school.findMany({
    where: user.role === "SUPER_ADMIN" ? undefined : { id: user.schoolId ?? "__none__" },
    include: { _count: { select: { users: true, classrooms: true } }, subscription: { include: { plan: true } } },
  });
  return (
    <div>
      <PageHeader title="Sekolah" />
      {schools.map((s) => (
        <Card key={s.id} className="mb-3">
          <h3 className="font-bold">{s.name}</h3>
          <p className="text-sm text-muted">
            {s.city} · {s._count.users} pengguna · {s._count.classrooms} kelas · {s.subscription?.plan.name}
          </p>
        </Card>
      ))}
    </div>
  );
}
