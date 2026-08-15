import { prisma } from "@/db/prisma";
import { levelFromXp } from "@/lib/utils";

export async function awardXp(userId: string, amount: number, reason: string) {
  await prisma.$transaction([
    prisma.xPTransaction.create({ data: { userId, amount, reason } }),
    prisma.studentProfile.updateMany({
      where: { userId },
      data: { xp: { increment: amount }, lastActive: new Date() },
    }),
  ]);
  const profile = await prisma.studentProfile.findUnique({ where: { userId } });
  if (profile) {
    const level = levelFromXp(profile.xp);
    if (level !== profile.level) {
      await prisma.studentProfile.update({ where: { userId }, data: { level } });
    }
  }
}

export async function grantBadge(userId: string, key: string) {
  const badge = await prisma.badge.findUnique({ where: { key } });
  if (!badge) return;
  await prisma.studentBadge.upsert({
    where: { userId_badgeId: { userId, badgeId: badge.id } },
    update: {},
    create: { userId, badgeId: badge.id },
  });
}
