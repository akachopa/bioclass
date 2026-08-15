import { describe, expect, it } from "vitest";
import { scoreQuiz } from "@/lib/quiz";
import { calculateMastery } from "@/lib/mastery";
import { homePathForRole } from "@/lib/permissions";
import { getAIProvider } from "@/ai";

describe("demo workflow integration", () => {
  it("covers login routing for seeded roles", () => {
    expect(homePathForRole("TEACHER")).toBe("/teacher");
    expect(homePathForRole("STUDENT")).toBe("/student");
  });

  it("creates a scored quiz attempt and mastery update payload", () => {
    const quiz = scoreQuiz(
      [
        { id: "1", type: "MULTIPLE_CHOICE", correctAnswer: "C", points: 1, options: [{ label: "C", isCorrect: true }] },
        { id: "2", type: "SHORT_ANSWER", correctAnswer: "trakea", points: 1 },
      ],
      [
        { questionId: "1", value: "C" },
        { questionId: "2", value: "trakea" },
      ],
    );
    const mastery = calculateMastery({
      quizPercents: [quiz.percent],
      activityCompletion: 100,
      journalCount: 1,
      projectScore: 80,
    });
    expect(quiz.percent).toBe(100);
    expect(mastery).toBeGreaterThan(70);
  });

  it("lesson planner and tutor work without an API key", async () => {
    const ai = getAIProvider();
    const plan = await ai.generateLessonPlan({
      gradeLabel: "XI IPA",
      topic: "Sistem Pernapasan",
      durationMin: 90,
      studentCount: 32,
      hasLab: false,
      learningModel: "Diskusi Kelompok",
    });
    expect(plan.steps.length).toBe(7);
    expect(plan.demo).toBe(true);
    const tutor = await ai.studentTutor([{ role: "user", content: "Mengapa tumbuhan butuh cahaya?" }]);
    expect(tutor.toLowerCase()).toContain("pertanyaan");
  });
});
