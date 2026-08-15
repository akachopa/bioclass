import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Card } from "@/components/ui";
import Link from "next/link";

export default async function ProfilePage() {
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const person = await prisma.user.findUnique({
    where: { id: user.id },
    include: {
      studentProfile: true,
      badges: { include: { badge: true } },
      journals: true,
      activitySubs: true,
      projectSubs: true,
      experimentSubs: true,
    },
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">{person?.name}</h1>
      <Card>
        <p className="text-sm text-muted">{person?.email}</p>
        <p className="mt-2">
          Level {person?.studentProfile?.level} · {person?.studentProfile?.xp} XP
        </p>
      </Card>
      <Card>
        <h2 className="font-bold">Portfolio</h2>
        <ul className="mt-2 space-y-1 text-sm">
          <li>Aktivitas: {person?.activitySubs.length}</li>
          <li>Jurnal: {person?.journals.length}</li>
          <li>Eksperimen: {person?.experimentSubs.length}</li>
          <li>Project: {person?.projectSubs.length}</li>
        </ul>
        <Link href="/student/progress" className="mt-3 inline-flex text-sm font-bold text-brand">
          Lihat progress
        </Link>
      </Card>
      <Card>
        <h2 className="font-bold">Lencana</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {person?.badges.map((b) => (
            <span key={b.id} className="rounded-full bg-mint px-3 py-1 text-xs font-bold">
              {b.badge.name}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}
