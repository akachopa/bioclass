"use server";

import { prisma } from "@/db/prisma";
import { requireSchoolId, requireUser } from "@/lib/session";
import { storeUpload } from "@/lib/storage";
import { awardXp, grantBadge } from "@/services/xp";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createJournalAction(formData: FormData) {
  const { user, schoolId } = await requireSchoolId();
  const journal = await prisma.observationJournal.create({
    data: {
      schoolId,
      userId: user.id,
      title: String(formData.get("title") || "Jurnal observasi"),
      objectName: String(formData.get("objectName") || "Objek"),
      startDate: new Date(String(formData.get("startDate") || Date.now())),
      hypothesis: String(formData.get("hypothesis") || "") || null,
    },
  });
  await awardXp(user.id, 15, "Membuat jurnal observasi");
  await grantBadge(user.id, "nature-explorer");
  redirect(`/student/journal/${journal.id}`);
}

export async function addJournalEntryAction(journalId: string, formData: FormData) {
  const user = await requireUser();
  const journal = await prisma.observationJournal.findFirst({
    where: { id: journalId, userId: user.id },
  });
  if (!journal) throw new Error("NOT_FOUND");

  const file = formData.get("photo");
  let photoUrl: string | undefined;
  if (file instanceof File && file.size > 0) {
    photoUrl = (await storeUpload(file)).url;
  }

  await prisma.observationEntry.create({
    data: {
      journalId,
      observedAt: new Date(String(formData.get("observedAt") || Date.now())),
      measurement: formData.get("measurement") ? Number(formData.get("measurement")) : null,
      unit: String(formData.get("unit") || "") || null,
      notes: String(formData.get("notes") || "") || null,
      environment: String(formData.get("environment") || "") || null,
      result: String(formData.get("result") || "") || null,
      conclusion: String(formData.get("conclusion") || "") || null,
      photoUrl,
    },
  });
  await awardXp(user.id, 10, "Entri jurnal");
  revalidatePath(`/student/journal/${journalId}`);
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
