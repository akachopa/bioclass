import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Card, PageHeader } from "@/components/ui";

export default async function AdminSubscriptionPage() {
  await requireUser(["SUPER_ADMIN", "SCHOOL_ADMIN"]);
  const plans = await prisma.subscriptionPlan.findMany({ include: { subscriptions: true } });
  return (
    <div>
      <PageHeader title="Subscription" subtitle="FREE, Teacher Pro, School — gateway pembayaran menyusul." />
      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <Card key={p.id}>
            <h3 className="text-xl font-extrabold">{p.name}</h3>
            <p className="text-sm text-muted">{p.description}</p>
            <p className="mt-3 text-2xl font-extrabold text-brand">
              {p.priceMonthly ? `Rp ${p.priceMonthly.toLocaleString("id-ID")}/bln` : "Gratis"}
            </p>
            <p className="mt-2 text-sm">{p.subscriptions.length} langganan aktif</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
