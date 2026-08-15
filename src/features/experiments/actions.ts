"use server";

import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { awardXp, grantBadge } from "@/services/xp";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";

export async function submitExperimentAction(
  experimentId: string,
  result: Record<string, unknown>,
  notes: string,
  conclusion: string,
) {
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  await prisma.experimentSubmission.upsert({
    where: { experimentId_userId: { experimentId, userId: user.id } },
    update: { result: result as Prisma.InputJsonValue, notes, conclusion, status: "SUBMITTED" },
    create: {
      experimentId,
      userId: user.id,
      result: result as Prisma.InputJsonValue,
      notes,
      conclusion,
      status: "SUBMITTED",
    },
  });
  await awardXp(user.id, 30, "Eksperimen");
  await grantBadge(user.id, "lab-explorer");
  revalidatePath(`/student/experiment/${experimentId}`);
  return { ok: true };
}
