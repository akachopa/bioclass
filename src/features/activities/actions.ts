"use server";

import { prisma } from "@/db/prisma";
import { requireSchoolId, requireUser } from "@/lib/session";
import { awardXp, grantBadge } from "@/services/xp";
import { refreshStudentProgress } from "@/services/analytics";
import { revalidatePath } from "next/cache";

export async function submitActivityAction(activityId: string, formData: FormData) {
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const notes = String(formData.get("notes") ?? "");
  const answers = { response: String(formData.get("response") ?? "") };

  await prisma.activitySubmission.upsert({
    where: { activityId_userId: { activityId, userId: user.id } },
    update: { notes, answers, status: "SUBMITTED" },
    create: { activityId, userId: user.id, notes, answers, status: "SUBMITTED" },
  });

  const activity = await prisma.activity.findUnique({ where: { id: activityId } });
  await awardXp(user.id, activity?.xpReward ?? 20, `Aktivitas: ${activity?.title ?? ""}`);
  await grantBadge(user.id, "young-scientist");
  if (activity?.classroomId) await refreshStudentProgress(user.id, activity.classroomId);

  revalidatePath(`/student/activity/${activityId}`);
  return { ok: true };
}

export async function createActivityAction(formData: FormData) {
  const { user, schoolId } = await requireSchoolId();
  if (user.role === "STUDENT") throw new Error("FORBIDDEN");
  await prisma.activity.create({
    data: {
      schoolId,
      createdById: user.id,
      classroomId: String(formData.get("classroomId") || "") || null,
      title: String(formData.get("title") || "Aktivitas baru"),
      description: String(formData.get("description") || ""),
      instructions: String(formData.get("instructions") || ""),
      durationMin: Number(formData.get("durationMin") || 20),
    },
  });
  revalidatePath("/teacher/activities");
}

export async function createNatureMissionAction(formData: FormData) {
  const { user, schoolId } = await requireSchoolId();
  if (user.role === "STUDENT") throw new Error("FORBIDDEN");
  await prisma.activity.create({
    data: {
      schoolId,
      createdById: user.id,
      title: String(formData.get("title") || "Biology Around Me"),
      kind: "NATURE",
      description: String(formData.get("description") || ""),
      instructions: String(formData.get("instructions") || "Temukan organisme di sekitar sekolah."),
      durationMin: 30,
      xpReward: 30,
    },
  });
  revalidatePath("/teacher/activities");
}
