import { MockAIProvider } from "./mock";
import type {
  AIProvider,
  GeneratedQuestion,
  InsightInput,
  LessonPlanInput,
  LessonPlanResult,
  QuizGenInput,
  TutorMessage,
} from "./types";

async function chat(system: string, user: string) {
  const base = process.env.AI_BASE_URL || "https://api.openai.com/v1";
  const res = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.AI_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.AI_MODEL || "gpt-4o-mini",
      temperature: 0.4,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
  if (!res.ok) {
    throw new Error(`AI_HTTP_${res.status}`);
  }
  const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  return data.choices?.[0]?.message?.content ?? "";
}

export class OpenAIProvider implements AIProvider {
  name = "openai";
  demo = false;
  private fallback = new MockAIProvider();

  async generateLessonPlan(input: LessonPlanInput): Promise<LessonPlanResult> {
    try {
      const raw = await chat(
        "You are a biology lesson planner for Indonesian schools. Reply JSON only.",
        JSON.stringify(input),
      );
      const parsed = JSON.parse(raw) as LessonPlanResult;
      return { ...parsed, demo: false };
    } catch {
      return this.fallback.generateLessonPlan(input);
    }
  }

  async generateQuiz(input: QuizGenInput): Promise<GeneratedQuestion[]> {
    try {
      const raw = await chat(
        "Generate biology quiz questions as JSON array.",
        JSON.stringify(input),
      );
      return JSON.parse(raw) as GeneratedQuestion[];
    } catch {
      return this.fallback.generateQuiz(input);
    }
  }

  async teacherAssistant(prompt: string, context?: string) {
    try {
      return await chat(
        "You are BioClass teacher assistant. Be structured, practical, Indonesian.",
        `${context ?? ""}\n\n${prompt}`,
      );
    } catch {
      return this.fallback.teacherAssistant(prompt);
    }
  }

  async studentTutor(messages: TutorMessage[], context?: string) {
    try {
      return await chat(
        "Socratic biology tutor for teens. Guide thinking, do not dump answers. Indonesian, friendly.",
        `${context ?? ""}\n${messages.map((m) => `${m.role}: ${m.content}`).join("\n")}`,
      );
    } catch {
      return this.fallback.studentTutor(messages);
    }
  }

  async generateInsight(input: InsightInput) {
    try {
      const raw = await chat("Return JSON {insight, recommendation} in Indonesian.", JSON.stringify(input));
      return JSON.parse(raw) as { insight: string; recommendation: string };
    } catch {
      return this.fallback.generateInsight(input);
    }
  }

  async naturePrompt(objectName: string, traits: string) {
    try {
      return await chat(
        "Ask one guiding observation question, not the answer.",
        `${objectName}: ${traits}`,
      );
    } catch {
      return this.fallback.naturePrompt(objectName, traits);
    }
  }
}
