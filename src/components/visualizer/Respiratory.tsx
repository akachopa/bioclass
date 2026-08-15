"use client";

import { useState } from "react";

const parts = [
  { id: "hidung", name: "Hidung", fn: "Menyaring, menghangatkan, dan melembapkan udara." },
  { id: "faring", name: "Faring", fn: "Persimpangan saluran napas dan makanan." },
  { id: "laring", name: "Laring", fn: "Kotak suara, menjaga makanan tidak masuk trakea." },
  { id: "trakea", name: "Trakea", fn: "Pipa udara bercekungan tulang rawan menuju paru-paru." },
  { id: "bronkus", name: "Bronkus", fn: "Cabang trakea ke paru kiri dan kanan." },
  { id: "bronkiolus", name: "Bronkiolus", fn: "Cabang lebih kecil menuju alveolus." },
  { id: "alveolus", name: "Alveolus", fn: "Kantong tipis tempat pertukaran O2 dan CO2." },
  { id: "paru", name: "Paru-paru", fn: "Organ utama bernapas, kiri 2 lobus, kanan 3 lobus." },
  { id: "diafragma", name: "Diafragma", fn: "Otot yang mengubah volume rongga dada." },
];

export function RespiratoryVisualizer() {
  const [active, setActive] = useState("alveolus");
  const current = parts.find((p) => p.id === active)!;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <svg viewBox="0 0 280 360" className="w-full rounded-3xl bg-mint">
        <ellipse cx="140" cy="40" rx="28" ry="16" fill={active === "hidung" ? "#0f6b4c" : "#7dcea0"} onClick={() => setActive("hidung")} />
        <rect x="128" y="52" width="24" height="28" rx="8" fill={active === "faring" ? "#0f6b4c" : "#82c3b0"} onClick={() => setActive("faring")} />
        <rect x="124" y="78" width="32" height="18" rx="6" fill={active === "laring" ? "#0f6b4c" : "#5dade2"} onClick={() => setActive("laring")} />
        <rect x="132" y="96" width="16" height="50" rx="6" fill={active === "trakea" ? "#0f6b4c" : "#48c9b0"} onClick={() => setActive("trakea")} />
        <path d="M140 146 L90 190" stroke={active === "bronkus" ? "#0f6b4c" : "#1abc9c"} strokeWidth="10" onClick={() => setActive("bronkus")} />
        <path d="M140 146 L190 190" stroke={active === "bronkus" ? "#0f6b4c" : "#1abc9c"} strokeWidth="10" onClick={() => setActive("bronkus")} />
        <path d="M90 190 L70 230" stroke={active === "bronkiolus" ? "#0f6b4c" : "#76d7c4"} strokeWidth="6" onClick={() => setActive("bronkiolus")} />
        <path d="M190 190 L210 230" stroke={active === "bronkiolus" ? "#0f6b4c" : "#76d7c4"} strokeWidth="6" onClick={() => setActive("bronkiolus")} />
        <ellipse cx="95" cy="250" rx="50" ry="70" fill={active === "paru" ? "#0f6b4c" : "#a3e4d7"} opacity="0.85" onClick={() => setActive("paru")} />
        <ellipse cx="185" cy="250" rx="46" ry="66" fill={active === "paru" ? "#0f6b4c" : "#a3e4d7"} opacity="0.85" onClick={() => setActive("paru")} />
        <circle cx="80" cy="255" r="8" fill={active === "alveolus" ? "#f59e0b" : "#f9e79f"} onClick={() => setActive("alveolus")} />
        <circle cx="100" cy="270" r="8" fill={active === "alveolus" ? "#f59e0b" : "#f9e79f"} onClick={() => setActive("alveolus")} />
        <circle cx="200" cy="260" r="8" fill={active === "alveolus" ? "#f59e0b" : "#f9e79f"} onClick={() => setActive("alveolus")} />
        <rect x="70" y="330" width="140" height="16" rx="8" fill={active === "diafragma" ? "#0f6b4c" : "#d5a6bd"} onClick={() => setActive("diafragma")} />
      </svg>
      <div>
        <p className="text-xs font-bold uppercase text-brand">Klik bagian organ</p>
        <h3 className="mt-2 text-2xl font-extrabold">{current.name}</h3>
        <p className="mt-2 text-sm text-muted">{current.fn}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {parts.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`rounded-full px-3 py-1 text-xs font-bold ${active === p.id ? "bg-brand text-white" : "bg-mint text-brand"}`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
