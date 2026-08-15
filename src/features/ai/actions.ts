"use server";

import { getAIProvider } from "@/ai";
import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";

export async function teacherAssistantAction(prompt: string) {
  const { user, schoolId } = await requireSchoolId();
  const conversation = await prisma.aIConversation.create({
    data: {
      schoolId,
      userId: user.id,
      type: "TEACHER_ASSISTANT",
      topic: prompt.slice(0, 80),
      messages: {
        create: { role: "user", content: prompt },
      },
    },
  });
  const reply = await getAIProvider().teacherAssistant(prompt);
  await prisma.aIMessage.create({
    data: { conversationId: conversation.id, role: "assistant", content: reply },
  });
  return { reply, demo: getAIProvider().demo, conversationId: conversation.id };
}

export async function studentTutorAction(conversationId: string | null, content: string, topic?: string) {
  const { user, schoolId } = await requireSchoolId();
  const conversation = conversationId
    ? await prisma.aIConversation.findFirst({
        where: { id: conversationId, userId: user.id },
        include: { messages: { orderBy: { createdAt: "asc" } } },
      })
    : await prisma.aIConversation.create({
        data: {
          schoolId,
          userId: user.id,
          type: "STUDENT_TUTOR",
          topic: topic ?? "Biologi",
        },
        include: { messages: true },
      });
  if (!conversation) throw new Error("NOT_FOUND");

  await prisma.aIMessage.create({
    data: { conversationId: conversation.id, role: "user", content },
  });
  const history = [
    ...conversation.messages.map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
    { role: "user" as const, content },
  ];
  const reply = await getAIProvider().studentTutor(history, topic);
  await prisma.aIMessage.create({
    data: { conversationId: conversation.id, role: "assistant", content: reply },
  });
  return { reply, conversationId: conversation.id, demo: getAIProvider().demo };
}

export async function natureGuideAction(objectName: string, traits: string) {
  await requireSchoolId();
  const prompt = await getAIProvider().naturePrompt(objectName, traits);
  return { prompt, demo: getAIProvider().demo };
}
