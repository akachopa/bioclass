export type LessonPlanInput = {
  gradeLabel: string;
  topic: string;
  objectives?: string;
  durationMin: number;
  studentCount: number;
  facilities?: string;
  hasLab: boolean;
  learningModel?: string;
  location?: string;
  abilityLevel?: string;
};

export type LessonStepDraft = {
  key: string;
  title: string;
  durationMin: number;
  content: string;
};

export type LessonPlanResult = {
  title: string;
  topicTitle: string;
  objectives: string;
  steps: LessonStepDraft[];
  demo: boolean;
};

export type QuizGenInput = {
  gradeLabel: string;
  topic: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  questionType: "MULTIPLE_CHOICE" | "TRUE_FALSE" | "SHORT_ANSWER" | "ESSAY";
  count: number;
  objective?: string;
};

export type GeneratedQuestion = {
  type: QuizGenInput["questionType"];
  prompt: string;
  options?: { label: string; text: string; isCorrect: boolean }[];
  correctAnswer?: string;
  explanation: string;
};

export type TutorMessage = { role: "user" | "assistant"; content: string };

export type InsightInput = {
  topic: string;
  mastery: { topic: string; value: number }[];
  recentMisses: string[];
};

export interface AIProvider {
  name: string;
  demo: boolean;
  generateLessonPlan(input: LessonPlanInput): Promise<LessonPlanResult>;
  generateQuiz(input: QuizGenInput): Promise<GeneratedQuestion[]>;
  teacherAssistant(prompt: string, context?: string): Promise<string>;
  studentTutor(messages: TutorMessage[], context?: string): Promise<string>;
  generateInsight(input: InsightInput): Promise<{ insight: string; recommendation: string }>;
  naturePrompt(objectName: string, traits: string): Promise<string>;
}
