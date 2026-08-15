"use server";

import { getAIProvider } from "@/ai";
import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const plannerSchema = z.object({
  classroomId: z.string().optional(),
  gradeLabel: z.string().min(1),
  topic: z.string().min(2),
  objectives: z.string().optional(),
  durationMin: z.coerce.number().min(20).max(240),
  studentCount: z.coerce.number().min(1).max(60),
  facilities: z.string().optional(),
  hasLab: z.coerce.boolean().optional(),
  learningModel: z.string().optional(),
  location: z.string().optional(),
  abilityLevel: z.string().optional(),
});

export async function generateLessonPlanAction(formData: FormData) {
  const { user, schoolId } = await requireSchoolId();
  if (user.role === "STUDENT") throw new Error("FORBIDDEN");

  const parsed = plannerSchema.safeParse({
    classroomId: formData.get("classroomId") || undefined,
    gradeLabel: formData.get("gradeLabel"),
    topic: formData.get("topic"),
    objectives: formData.get("objectives") || undefined,
    durationMin: formData.get("durationMin"),
    studentCount: formData.get("studentCount"),
    facilities: formData.get("facilities") || undefined,
    hasLab: formData.get("hasLab") === "on",
    learningModel: formData.get("learningModel") || undefined,
    location: formData.get("location") || undefined,
    abilityLevel: formData.get("abilityLevel") || undefined,
  });
  if (!parsed.success) return;

  const plan = await getAIProvider().generateLessonPlan({
    ...parsed.data,
    hasLab: Boolean(parsed.data.hasLab),
  });

  const lesson = await prisma.lesson.create({
    data: {
      schoolId,
      classroomId: parsed.data.classroomId,
      createdById: user.id,
      title: plan.title,
      topicTitle: plan.topicTitle,
      gradeLabel: parsed.data.gradeLabel,
      durationMin: parsed.data.durationMin,
      studentCount: parsed.data.studentCount,
      facilities: parsed.data.facilities,
      hasLab: Boolean(parsed.data.hasLab),
      learningModel: parsed.data.learningModel,
      location: parsed.data.location,
      abilityLevel: parsed.data.abilityLevel,
      objectives: plan.objectives,
      journey: plan.steps,
      status: "READY",
      steps: {
        create: plan.steps.map((step, order) => ({ ...step, order })),
      },
    },
  });

  revalidatePath("/teacher/lessons");
  redirect(`/teacher/lessons/${lesson.id}`);
}

export async function saveLessonTemplateAction(lessonId: string) {
  const { user, schoolId } = await requireSchoolId();
  await prisma.lesson.update({
    where: { id: lessonId, schoolId },
    data: { isTemplate: true, updatedAt: new Date() },
  });
  void user;
  revalidatePath("/teacher/library");
}

export async function updateLessonStepsAction(lessonId: string, steps: { id: string; content: string; durationMin: number }[]) {
  const { schoolId } = await requireSchoolId();
  const lesson = await prisma.lesson.findFirst({ where: { id: lessonId, schoolId } });
  if (!lesson) throw new Error("NOT_FOUND");
  await prisma.$transaction(
    steps.map((step) =>
      prisma.lessonStep.update({
        where: { id: step.id },
        data: { content: step.content, durationMin: step.durationMin },
      }),
    ),
  );
  revalidatePath(`/teacher/lessons/${lessonId}`);
}

export async function startTeachingAction(lessonId: string) {
  const { user, schoolId } = await requireSchoolId();
  const lesson = await prisma.lesson.findFirst({ where: { id: lessonId, schoolId } });
  if (!lesson) throw new Error("NOT_FOUND");

  const session = await prisma.teachingSession.create({
    data: {
      lessonId,
      classroomId: lesson.classroomId,
      teacherId: user.id,
      status: "LIVE",
      liveCode: `BIO${Math.floor(100 + Math.random() * 900)}`,
    },
  });
  redirect(`/teacher/teach/${session.id}`);
}
