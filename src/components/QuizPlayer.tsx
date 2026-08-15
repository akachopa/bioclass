"use client";

import { submitQuizAction } from "@/features/quiz/actions";
import { Button, Card } from "@/components/ui";
import { useState, useTransition } from "react";

type Q = {
  id: string;
  type: string;
  prompt: string;
  options: { label: string; text: string }[];
};

export function QuizPlayer({
  quizId,
  title,
  questions,
  previousPercent,
}: {
  quizId: string;
  title: string;
  questions: Q[];
  previousPercent: number | null;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<number | null>(previousPercent);
  const [pending, start] = useTransition();
  const q = questions[index];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">{title}</h1>
      {result != null ? (
        <Card>
          <p className="text-sm text-muted">Skor terakhir</p>
          <p className="text-3xl font-extrabold text-brand">{result}%</p>
        </Card>
      ) : null}
      {q ? (
        <Card>
          <p className="text-xs font-bold text-muted">
            Soal {index + 1} / {questions.length}
          </p>
          <p className="mt-2 font-semibold">{q.prompt}</p>
          <div className="mt-4 space-y-2">
            {q.options.length > 0
              ? q.options.map((o) => (
                  <button
                    key={o.label}
                    onClick={() => setAnswers((s) => ({ ...s, [q.id]: o.label }))}
                    className={`w-full rounded-2xl border px-4 py-3 text-left text-sm ${
                      answers[q.id] === o.label ? "border-brand bg-mint" : "border-line"
                    }`}
                  >
                    <b>{o.label}.</b> {o.text}
                  </button>
                ))
              : (
                  <textarea
                    className="w-full rounded-2xl border border-line p-3 text-sm"
                    value={answers[q.id] ?? ""}
                    onChange={(e) => setAnswers((s) => ({ ...s, [q.id]: e.target.value }))}
                  />
                )}
          </div>
          <div className="mt-4 flex justify-between">
            <Button variant="outline" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
              Kembali
            </Button>
            {index < questions.length - 1 ? (
              <Button onClick={() => setIndex((i) => i + 1)}>Selanjutnya</Button>
            ) : (
              <Button
                disabled={pending}
                onClick={() =>
                  start(async () => {
                    const res = await submitQuizAction(
                      quizId,
                      Object.entries(answers).map(([questionId, value]) => ({ questionId, value })),
                    );
                    setResult(res.percent);
                  })
                }
              >
                Kumpulkan
              </Button>
            )}
          </div>
        </Card>
      ) : null}
    </div>
  );
}
