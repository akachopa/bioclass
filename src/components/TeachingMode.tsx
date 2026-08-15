"use client";

import { finishTeachingAction, setTeachingStepAction } from "@/features/teaching/actions";
import { Badge, Button } from "@/components/ui";
import { RespiratoryVisualizer } from "@/components/visualizer/Respiratory";
import Link from "next/link";
import { useTransition } from "react";

const labels = ["Hook", "Visual", "Activity", "Experiment", "Discussion", "Quiz", "Conclusion"];

export function TeachingMode({
  sessionId,
  currentStep,
  status,
  liveCode,
  online,
  questions,
  steps,
  topic,
  activityId,
  quizId,
}: {
  sessionId: string;
  currentStep: number;
  status: string;
  liveCode: string | null;
  online: number;
  questions: number;
  steps: { id: string; title: string; content: string; durationMin: number }[];
  topic: string;
  activityId?: string;
  quizId?: string;
}) {
  const [pending, start] = useTransition();
  const step = steps[currentStep] ?? steps[0];

  return (
    <div className="-mx-4 -mt-6 min-h-[calc(100vh-64px)] bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-emerald-300">Teaching Mode</p>
            <h1 className="text-2xl font-extrabold">{topic}</h1>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Badge>{online} siswa online</Badge>
            {liveCode ? <Badge tone="gold">Kode {liveCode}</Badge> : null}
            <Badge tone="navy">{questions} pertanyaan</Badge>
          </div>
        </div>
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {steps.map((item, index) => (
            <button
              key={item.id}
              disabled={pending}
              onClick={() => start(() => setTeachingStepAction(sessionId, index))}
              className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                index === currentStep ? "bg-emerald-400 text-slate-950" : "bg-white/10"
              }`}
            >
              {index + 1}. {labels[index] ?? item.title}
            </button>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-3xl bg-white p-5 text-ink lg:col-span-2">
            <p className="text-sm font-bold text-brand">
              {step?.title} · {step?.durationMin} menit
            </p>
            <p className="mt-3 text-lg leading-relaxed">{step?.content}</p>
            {currentStep === 1 ? (
              <div className="mt-6">
                <RespiratoryVisualizer />
              </div>
            ) : null}
          </div>
          <div className="space-y-3">
            <div className="rounded-3xl bg-white/10 p-4">
              <p className="font-bold">Respons siswa</p>
              <p className="mt-2 text-sm text-emerald-100">😊 14 · 😐 6 · 😕 3</p>
              <p className="mt-2 text-sm">Quiz status: {status === "LIVE" ? "Siap diluncurkan" : status}</p>
            </div>
            <div className="flex flex-col gap-2">
              <Button
                disabled={pending || currentStep === 0}
                onClick={() => start(() => setTeachingStepAction(sessionId, currentStep - 1))}
              >
                Sebelumnya
              </Button>
              <Button
                disabled={pending || currentStep >= steps.length - 1}
                onClick={() => start(() => setTeachingStepAction(sessionId, currentStep + 1))}
              >
                Berikutnya
              </Button>
              {activityId ? (
                <Link href={`/teacher/activities`} className="text-center text-sm font-bold text-emerald-300">
                  Start Activity
                </Link>
              ) : null}
              {quizId ? (
                <Link href="/teacher/quizzes" className="text-center text-sm font-bold text-emerald-300">
                  Start Quiz
                </Link>
              ) : null}
              <Button variant="outline" onClick={() => start(() => finishTeachingAction(sessionId))}>
                Finish
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
