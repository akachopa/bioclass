import { MockAIProvider } from "./mock";
import { OpenAIProvider } from "./openai";
import type { AIProvider } from "./types";

export type { AIProvider } from "./types";

export function getAIProvider(): AIProvider {
  const configured = process.env.AI_PROVIDER === "openai" && Boolean(process.env.AI_API_KEY);
  return configured ? new OpenAIProvider() : new MockAIProvider();
}
