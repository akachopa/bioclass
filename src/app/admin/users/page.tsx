import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Card, PageHeader } from "@/components/ui";

export default async function AdminUsersPage() {
  const user = await requireUser(["SUPER_ADMIN", "SCHOOL_ADMIN"]);
  const users = await prisma.user.findMany({
    where: user.role === "SUPER_ADMIN" ? undefined : { schoolUsers: { some: { schoolId: user.schoolId ?? "__none__" } } },
    include: { schoolUsers: { include: { school: true } } },
    take: 50,
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <PageHeader title="Pengguna" />
      {users.map((u) => (
        <Card key={u.id} className="mb-2">
          <div className="flex justify-between">
            <div>
              <p className="font-bold">{u.name}</p>
              <p className="text-sm text-muted">{u.email}</p>
            </div>
            <p className="text-sm font-semibold">{u.role}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
