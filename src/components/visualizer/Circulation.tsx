"use client";

import { useState } from "react";

const parts = [
  { id: "heart", name: "Jantung", fn: "Memompa darah ke seluruh tubuh." },
  { id: "artery", name: "Arteri", fn: "Membawa darah dari jantung, dinding tebal." },
  { id: "vein", name: "Vena", fn: "Mengembalikan darah ke jantung." },
  { id: "cap", name: "Kapiler", fn: "Pembuluh paling tipis, tempat pertukaran zat." },
];

export function CirculationVisualizer() {
  const [active, setActive] = useState("heart");
  const current = parts.find((p) => p.id === active)!;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <svg viewBox="0 0 300 240" className="w-full rounded-3xl bg-mint">
        <path d="M150 90 c20-30 60-10 40 24 c-10 20-40 40-40 40 s-30-20-40-40 c-20-34 20-54 40-24z" fill={active === "heart" ? "#c0392b" : "#e74c3c"} onClick={() => setActive("heart")} />
        <path d="M160 80 C200 40 250 80 240 140" fill="none" stroke={active === "artery" ? "#0f6b4c" : "#e74c3c"} strokeWidth="8" onClick={() => setActive("artery")} />
        <path d="M140 80 C80 40 40 90 60 150" fill="none" stroke={active === "vein" ? "#0f6b4c" : "#5dade2"} strokeWidth="8" onClick={() => setActive("vein")} />
        <circle cx="240" cy="160" r="6" fill={active === "cap" ? "#f59e0b" : "#f5b041"} onClick={() => setActive("cap")} />
        <circle cx="250" cy="175" r="5" fill={active === "cap" ? "#f59e0b" : "#f5b041"} onClick={() => setActive("cap")} />
      </svg>
      <div>
        <h3 className="text-2xl font-extrabold">{current.name}</h3>
        <p className="mt-2 text-sm text-muted">{current.fn}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {parts.map((p) => (
            <button key={p.id} onClick={() => setActive(p.id)} className={`rounded-full px-3 py-1 text-xs font-bold ${active === p.id ? "bg-brand text-white" : "bg-mint"}`}>
              {p.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
