"use server";

import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";

export async function addProjectLogAction(
  projectId: string,
  log: { date: string; condition: string; temperature?: string; humidity?: string; notes?: string },
) {
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const existing = await prisma.projectSubmission.findUnique({
    where: { projectId_userId: { projectId, userId: user.id } },
  });
  const logs = [
    ...((existing?.logs as { date: string }[] | null) ?? []),
    log,
  ];
  await prisma.projectSubmission.upsert({
    where: { projectId_userId: { projectId, userId: user.id } },
    update: { logs: logs as Prisma.InputJsonValue, status: "SUBMITTED" },
    create: {
      projectId,
      userId: user.id,
      logs: logs as Prisma.InputJsonValue,
      status: "SUBMITTED",
    },
  });
  revalidatePath(`/student/project/${projectId}`);
}
