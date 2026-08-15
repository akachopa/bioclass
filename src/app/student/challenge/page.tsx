import { joinLiveQuizAction } from "@/features/quiz/actions";
import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Button, Card, Input } from "@/components/ui";
import Link from "next/link";

export default async function ChallengePage() {
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const challenges = await prisma.activity.findMany({
    where: { schoolId: user.schoolId ?? undefined, kind: { in: ["CHALLENGE", "NATURE"] } },
  });

  async function join(formData: FormData) {
    "use server";
    await joinLiveQuizAction(String(formData.get("code") || ""));
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">Challenge</h1>
      <Card>
        <h2 className="font-bold">Gabung Live Quiz</h2>
        <form action={join} className="mt-3 flex gap-2">
          <Input name="code" placeholder="BIO428" />
          <Button type="submit">Masuk</Button>
        </form>
      </Card>
      {challenges.map((c) => (
        <Link key={c.id} href={`/student/activity/${c.id}`}>
          <Card className="mb-2">
            <p className="text-xs font-bold text-brand">{c.kind}</p>
            <h3 className="font-bold">{c.title}</h3>
            <p className="text-sm text-muted">+{c.xpReward} XP</p>
          </Card>
        </Link>
      ))}
    </div>
  );
}
