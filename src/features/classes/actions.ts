"use server";

import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  gradeLabel: z.string().min(1),
  schedule: z.string().optional(),
});

export async function createClassAction(formData: FormData) {
  const { user, schoolId } = await requireSchoolId();
  if (user.role === "STUDENT") throw new Error("FORBIDDEN");

  const parsed = schema.safeParse({
    name: formData.get("name"),
    gradeLabel: formData.get("gradeLabel"),
    schedule: formData.get("schedule") || undefined,
  });
  if (!parsed.success) return;

  const classroom = await prisma.classroom.create({
    data: {
      schoolId,
      name: parsed.data.name,
      gradeLabel: parsed.data.gradeLabel,
      schedule: parsed.data.schedule,
      createdById: user.id,
      members: { create: { userId: user.id, role: "TEACHER" } },
    },
  });

  revalidatePath("/teacher/classes");
  redirect(`/teacher/classes/${classroom.id}`);
}

export async function addStudentToClassAction(classroomId: string, email: string) {
  const { user, schoolId } = await requireSchoolId();
  if (user.role === "STUDENT") throw new Error("FORBIDDEN");

  const classroom = await prisma.classroom.findFirst({
    where: { id: classroomId, schoolId },
  });
  if (!classroom) throw new Error("NOT_FOUND");

  const student = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!student || student.role !== "STUDENT") return { error: "Siswa tidak ditemukan." };

  await prisma.classroomMember.upsert({
    where: { classroomId_userId: { classroomId, userId: student.id } },
    update: {},
    create: { classroomId, userId: student.id, role: "STUDENT" },
  });
  revalidatePath(`/teacher/classes/${classroomId}`);
  return { ok: true };
}
