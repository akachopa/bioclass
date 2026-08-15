"use client";

import { natureGuideAction } from "@/features/ai/actions";
import { Badge, Button, Input } from "@/components/ui";
import { useState, useTransition } from "react";

export function NatureGuide() {
  const [objectName, setObjectName] = useState("");
  const [traits, setTraits] = useState("");
  const [prompt, setPrompt] = useState("");
  const [demo, setDemo] = useState(false);
  const [pending, start] = useTransition();

  return (
    <div className="space-y-3">
      <Input value={objectName} onChange={(e) => setObjectName(e.target.value)} placeholder="Nama objek, mis. daun mangga" />
      <Input value={traits} onChange={(e) => setTraits(e.target.value)} placeholder="Ciri yang kamu amati" />
      <Button
        type="button"
        variant="ghost"
        disabled={pending}
        onClick={() =>
          start(async () => {
            const result = await natureGuideAction(objectName, traits);
            setPrompt(result.prompt);
            setDemo(result.demo);
          })
        }
      >
        Minta pertanyaan pemantik
      </Button>
      {prompt ? (
        <div className="rounded-2xl bg-mint p-3 text-sm">
          {demo ? <Badge tone="gold">Demo AI</Badge> : null}
          <p className="mt-2">{prompt}</p>
        </div>
      ) : null}
    </div>
  );
}
