"use client";

import { teacherAssistantAction } from "@/features/ai/actions";
import { Badge, Button, Card, PageHeader, Textarea } from "@/components/ui";
import { useState, useTransition } from "react";

export default function TeacherAIPage() {
  const [prompt, setPrompt] = useState(
    "Buat analogi mitokondria untuk siswa SMP dan aktivitas 20 menit tanpa laboratorium.",
  );
  const [reply, setReply] = useState("");
  const [demo, setDemo] = useState(false);
  const [pending, start] = useTransition();

  return (
    <div>
      <PageHeader title="AI Teacher Assistant" subtitle="Minta ide lesson, analogi, eksperimen, atau remediasi." />
      <Card>
        <Textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={4} />
        <Button
          className="mt-3"
          disabled={pending}
          onClick={() =>
            start(async () => {
              const result = await teacherAssistantAction(prompt);
              setReply(result.reply);
              setDemo(result.demo);
            })
          }
        >
          {pending ? "Menyusun..." : "Minta bantuan AI"}
        </Button>
      </Card>
      {reply ? (
        <Card className="mt-4 whitespace-pre-wrap">
          {demo ? <Badge tone="gold">Demo AI</Badge> : <Badge>AI</Badge>}
          <p className="mt-3 text-sm leading-relaxed">{reply}</p>
        </Card>
      ) : null}
    </div>
  );
}
