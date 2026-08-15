import { describe, expect, it } from "vitest";
import { calculateMastery, masteryLabel } from "@/lib/mastery";

describe("mastery calculation", () => {
  it("weights quiz, activity, journal, and project", () => {
    const value = calculateMastery({
      quizPercents: [80, 70],
      activityCompletion: 100,
      journalCount: 3,
      projectScore: 80,
    });
    expect(value).toBeGreaterThan(70);
    expect(value).toBeLessThanOrEqual(100);
  });

  it("returns labels", () => {
    expect(masteryLabel(90)).toBe("Mahir");
    expect(masteryLabel(40)).toBe("Perlu pendampingan");
  });
});
