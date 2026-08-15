import type { QuestionType } from "@prisma/client";

export type ScoreableQuestion = {
  id: string;
  type: QuestionType;
  correctAnswer: string | null;
  points: number;
  options?: { label: string; isCorrect: boolean }[];
};

export type SubmittedAnswer = {
  questionId: string;
  value: string;
};

export type ScoredAnswer = {
  questionId: string;
  value: string;
  isCorrect: boolean | null;
  points: number;
};

export function normalizeAnswer(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function scoreQuestion(question: ScoreableQuestion, value: string): ScoredAnswer {
  if (question.type === "ESSAY") {
    return { questionId: question.id, value, isCorrect: null, points: 0 };
  }

  if (question.type === "MULTIPLE_CHOICE" || question.type === "TRUE_FALSE") {
    const correct =
      question.options?.find((option) => option.isCorrect)?.label ?? question.correctAnswer;
    const isCorrect = normalizeAnswer(value) === normalizeAnswer(correct ?? "");
    return {
      questionId: question.id,
      value,
      isCorrect,
      points: isCorrect ? question.points : 0,
    };
  }

  const isCorrect = normalizeAnswer(value) === normalizeAnswer(question.correctAnswer ?? "");
  return {
    questionId: question.id,
    value,
    isCorrect,
    points: isCorrect ? question.points : 0,
  };
}

export function scoreQuiz(questions: ScoreableQuestion[], answers: SubmittedAnswer[]) {
  const scored = questions.map((question) => {
    const answer = answers.find((item) => item.questionId === question.id);
    return scoreQuestion(question, answer?.value ?? "");
  });
  const score = scored.reduce((sum, item) => sum + item.points, 0);
  const maxScore = questions.reduce((sum, item) => sum + item.points, 0);
  const autoGraded = scored.filter((item) => item.isCorrect !== null);
  const correctCount = autoGraded.filter((item) => item.isCorrect).length;

  return {
    answers: scored,
    score,
    maxScore,
    percent: maxScore === 0 ? 0 : Math.round((score / maxScore) * 100),
    correctCount,
    autoGradedCount: autoGraded.length,
  };
}

export function answerDistribution(values: string[]) {
  const total = values.length || 1;
  const counts = values.reduce<Record<string, number>>((acc, value) => {
    acc[value] = (acc[value] ?? 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).map(([label, count]) => ({
    label,
    count,
    percent: Math.round((count / total) * 100),
  }));
}
