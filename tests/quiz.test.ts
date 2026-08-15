import { describe, expect, it } from "vitest";
import { answerDistribution, scoreQuestion, scoreQuiz } from "@/lib/quiz";

describe("quiz scoring", () => {
  it("scores multiple choice exactly", () => {
    const result = scoreQuestion(
      {
        id: "q1",
        type: "MULTIPLE_CHOICE",
        correctAnswer: "C",
        points: 2,
        options: [
          { label: "A", isCorrect: false },
          { label: "C", isCorrect: true },
        ],
      },
      "C",
    );
    expect(result.isCorrect).toBe(true);
    expect(result.points).toBe(2);
  });

  it("scores short answer case-insensitively", () => {
    const result = scoreQuestion(
      { id: "q2", type: "SHORT_ANSWER", correctAnswer: "Trakea", points: 1 },
      "  trakea ",
    );
    expect(result.isCorrect).toBe(true);
  });

  it("leaves essay for manual grading", () => {
    const result = scoreQuestion(
      { id: "q3", type: "ESSAY", correctAnswer: null, points: 5 },
      "karena luas permukaan",
    );
    expect(result.isCorrect).toBeNull();
    expect(result.points).toBe(0);
  });

  it("aggregates a quiz", () => {
    const result = scoreQuiz(
      [
        { id: "1", type: "TRUE_FALSE", correctAnswer: "F", points: 1, options: [{ label: "F", isCorrect: true }] },
        { id: "2", type: "SHORT_ANSWER", correctAnswer: "alveolus", points: 1 },
      ],
      [
        { questionId: "1", value: "F" },
        { questionId: "2", value: "paru" },
      ],
    );
    expect(result.score).toBe(1);
    expect(result.percent).toBe(50);
  });

  it("builds answer distribution", () => {
    const dist = answerDistribution(["A", "C", "C", "C"]);
    expect(dist.find((d) => d.label === "C")?.percent).toBe(75);
  });
});
