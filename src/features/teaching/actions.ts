"use server";

import { prisma } from "@/db/prisma";
import { requireUser } from "@/lib/session";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";

export async function setTeachingStepAction(sessionId: string, step: number) {
  const user = await requireUser(["TEACHER", "SUPER_ADMIN", "SCHOOL_ADMIN"]);
  await prisma.teachingSession.update({
    where: { id: sessionId },
    data: { currentStep: step },
  });
  void user;
  revalidatePath(`/teacher/teach/${sessionId}`);
}

export async function finishTeachingAction(sessionId: string) {
  await requireUser(["TEACHER", "SUPER_ADMIN", "SCHOOL_ADMIN"]);
  await prisma.teachingSession.update({
    where: { id: sessionId },
    data: { status: "COMPLETED", endedAt: new Date() },
  });
  revalidatePath("/teacher");
}

export async function submitTeachingResponseAction(
  sessionId: string,
  kind: string,
  payload: Record<string, unknown>,
) {
  const user = await requireUser();
  await prisma.teachingResponse.create({
    data: { sessionId, userId: user.id, kind, payload: payload as Prisma.InputJsonValue },
  });
  revalidatePath(`/teacher/teach/${sessionId}`);
}
