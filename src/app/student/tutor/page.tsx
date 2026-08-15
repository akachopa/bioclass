"use client";

import { studentTutorAction } from "@/features/ai/actions";
import { Badge, Button, Card, Input } from "@/components/ui";
import { useState, useTransition } from "react";

export default function TutorPage() {
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [input, setInput] = useState("Mengapa tumbuhan membutuhkan cahaya?");
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [demo, setDemo] = useState(false);
  const [pending, start] = useTransition();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold">AI Tutor</h1>
        {demo ? <Badge tone="gold">Demo AI</Badge> : null}
      </div>
      <p className="text-sm text-muted">Tutor menuntun berpikir, bukan langsung memberi jawaban.</p>
      <div className="space-y-2">
        {messages.map((m, i) => (
          <Card key={`${m.role}-${i}`} className={m.role === "user" ? "bg-mint" : ""}>
            <p className="text-xs font-bold">{m.role === "user" ? "Kamu" : "BioClass Tutor"}</p>
            <p className="mt-1 text-sm">{m.content}</p>
          </Card>
        ))}
      </div>
      <div className="flex gap-2">
        <Input value={input} onChange={(e) => setInput(e.target.value)} />
        <Button
          disabled={pending}
          onClick={() =>
            start(async () => {
              const result = await studentTutorAction(conversationId, input, "Fotosintesis");
              setConversationId(result.conversationId);
              setDemo(result.demo);
              setMessages((prev) => [...prev, { role: "user", content: input }, { role: "assistant", content: result.reply }]);
              setInput("");
            })
          }
        >
          Kirim
        </Button>
      </div>
    </div>
  );
}
