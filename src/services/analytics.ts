import { prisma } from "@/db/prisma";
import { getAIProvider } from "@/ai";
import { calculateMastery } from "@/lib/mastery";

export async function refreshStudentProgress(userId: string, classroomId: string) {
  const [attempts, activities, journals, projects] = await Promise.all([
    prisma.quizAttempt.findMany({
      where: { userId, status: { in: ["SUBMITTED", "GRADED"] }, quiz: { classroomId } },
    }),
    prisma.activitySubmission.count({
      where: { userId, activity: { classroomId } },
    }),
    prisma.observationJournal.count({ where: { userId } }),
    prisma.projectSubmission.findMany({
      where: { userId, project: { classroomId } },
    }),
  ]);

  const quizPercents = attempts
    .filter((a) => a.maxScore && a.score != null)
    .map((a) => ((a.score ?? 0) / (a.maxScore || 1)) * 100);
  const activityTotal = await prisma.activity.count({ where: { classroomId } });
  const mastery = calculateMastery({
    quizPercents,
    activityCompletion: activityTotal ? (activities / activityTotal) * 100 : 0,
    journalCount: journals,
    projectScore: projects[0]?.score ?? null,
  });

  await prisma.studentProgress.upsert({
    where: { userId_classroomId: { userId, classroomId } },
    update: {
      completionPct: mastery,
      averageScore: quizPercents.length
        ? quizPercents.reduce((s, v) => s + v, 0) / quizPercents.length
        : 0,
    },
    create: {
      userId,
      classroomId,
      completionPct: mastery,
      averageScore: quizPercents.length
        ? quizPercents.reduce((s, v) => s + v, 0) / quizPercents.length
        : 0,
    },
  });

  return mastery;
}

export async function classAnalytics(classroomId: string) {
  const [progress, mastery, attempts] = await Promise.all([
    prisma.studentProgress.findMany({
      where: { classroomId },
      include: { user: true },
    }),
    prisma.topicMastery.findMany({
      include: { topic: true, user: true },
    }),
    prisma.quizAttempt.findMany({
      where: { quiz: { classroomId }, status: { in: ["SUBMITTED", "GRADED"] } },
      include: { answers: { include: { question: true } }, user: true },
    }),
  ]);

  const topicMap = new Map<string, number[]>();
  for (const row of mastery) {
    const list = topicMap.get(row.topic.title) ?? [];
    list.push(row.mastery);
    topicMap.set(row.topic.title, list);
  }
  const topics = [...topicMap.entries()].map(([topic, values]) => ({
    topic,
    value: Math.round(values.reduce((s, v) => s + v, 0) / values.length),
  }));

  const misses = attempts
    .flatMap((attempt) => attempt.answers.filter((a) => a.isCorrect === false))
    .map((a) => a.question.prompt)
    .slice(0, 5);

  const ai = getAIProvider();
  const insight = await ai.generateInsight({
    topic: "Biologi",
    mastery: topics,
    recentMisses: misses,
  });

  return {
    progress,
    topics,
    insight,
    demoAI: ai.demo,
    average:
      progress.length === 0
        ? 0
        : Math.round(progress.reduce((s, p) => s + p.averageScore, 0) / progress.length),
  };
}
