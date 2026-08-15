export type MasteryInput = {
  quizPercents: number[];
  activityCompletion: number;
  journalCount: number;
  projectScore: number | null;
};

export function average(values: number[]) {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function calculateMastery(input: MasteryInput) {
  const quiz = average(input.quizPercents);
  const activity = Math.min(100, input.activityCompletion);
  const journal = Math.min(100, input.journalCount * 20);
  const project = input.projectScore ?? 0;

  const mastery =
    quiz * 0.5 + activity * 0.2 + journal * 0.15 + project * 0.15;

  return Math.round(Math.min(100, Math.max(0, mastery)));
}

export function masteryLabel(value: number) {
  if (value >= 85) return "Mahir";
  if (value >= 70) return "Berkembang";
  if (value >= 50) return "Perlu latihan";
  return "Perlu pendampingan";
}
