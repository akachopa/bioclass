"use server";

import { getAIProvider } from "@/ai";
import { prisma } from "@/db/prisma";
import { scoreQuiz } from "@/lib/quiz";
import { liveCode } from "@/lib/utils";
import { requireSchoolId, requireUser } from "@/lib/session";
import { refreshStudentProgress } from "@/services/analytics";
import { awardXp } from "@/services/xp";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function generateQuizAction(formData: FormData) {
  const { user, schoolId } = await requireSchoolId();
  if (user.role === "STUDENT") throw new Error("FORBIDDEN");

  const topic = String(formData.get("topic") || "Biologi");
  const difficulty = String(formData.get("difficulty") || "MEDIUM") as "EASY" | "MEDIUM" | "HARD";
  const questionType = String(formData.get("questionType") || "MULTIPLE_CHOICE") as
    | "MULTIPLE_CHOICE"
    | "TRUE_FALSE"
    | "SHORT_ANSWER"
    | "ESSAY";
  const count = Number(formData.get("count") || 5);
  const questions = await getAIProvider().generateQuiz({
    gradeLabel: String(formData.get("gradeLabel") || "XI IPA"),
    topic,
    difficulty,
    questionType,
    count,
    objective: String(formData.get("objective") || ""),
  });

  const quiz = await prisma.quiz.create({
    data: {
      schoolId,
      createdById: user.id,
      classroomId: String(formData.get("classroomId") || "") || null,
      title: `Quiz ${topic}`,
      description: "Dibuat dengan AI Question Generator. Edit sebelum dipublikasikan.",
      published: false,
      questions: {
        create: questions.map((q, order) => ({
          type: q.type,
          prompt: q.prompt,
          explanation: q.explanation,
          correctAnswer: q.correctAnswer,
          order,
          options: q.options
            ? { create: q.options.map((o, i) => ({ ...o, order: i })) }
            : undefined,
        })),
      },
    },
  });
  redirect(`/teacher/quizzes?created=${quiz.id}`);
}

export async function publishQuizAction(quizId: string) {
  const { schoolId } = await requireSchoolId();
  await prisma.quiz.update({
    where: { id: quizId },
    data: { published: true },
  });
  void schoolId;
  revalidatePath("/teacher/quizzes");
}

export async function startLiveQuizAction(quizId: string) {
  await requireSchoolId();
  const session = await prisma.quizSession.create({
    data: { quizId, code: liveCode(), isLive: true },
  });
  revalidatePath("/teacher/quizzes");
  return { code: session.code, id: session.id };
}

export async function submitQuizAction(quizId: string, rawAnswers: { questionId: string; value: string }[]) {
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const quiz = await prisma.quiz.findUnique({
    where: { id: quizId },
    include: { questions: { include: { options: true } } },
  });
  if (!quiz) throw new Error("NOT_FOUND");

  const result = scoreQuiz(
    quiz.questions.map((q) => ({
      id: q.id,
      type: q.type,
      correctAnswer: q.correctAnswer,
      points: q.points,
      options: q.options,
    })),
    rawAnswers,
  );

  const attempt = await prisma.quizAttempt.create({
    data: {
      quizId,
      userId: user.id,
      status: "SUBMITTED",
      score: result.score,
      maxScore: result.maxScore,
      submittedAt: new Date(),
      answers: {
        create: result.answers.map((a) => ({
          questionId: a.questionId,
          value: a.value,
          isCorrect: a.isCorrect,
          points: a.points,
        })),
      },
    },
  });

  if (quiz.topicId) {
    await prisma.topicMastery.upsert({
      where: { userId_topicId: { userId: user.id, topicId: quiz.topicId } },
      update: { mastery: result.percent },
      create: { userId: user.id, topicId: quiz.topicId, mastery: result.percent },
    });
  }
  if (quiz.classroomId) await refreshStudentProgress(user.id, quiz.classroomId);
  await awardXp(user.id, 25, `Quiz: ${quiz.title}`);
  revalidatePath(`/student/quiz/${quizId}`);
  return { attemptId: attempt.id, percent: result.percent };
}

export async function joinLiveQuizAction(code: string) {
  const session = await prisma.quizSession.findUnique({
    where: { code: code.toUpperCase() },
    include: { quiz: true },
  });
  if (!session) return { error: "Kode quiz tidak ditemukan." };
  redirect(`/student/quiz/${session.quizId}?live=${session.id}`);
}
