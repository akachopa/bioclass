"use client";

import { useState } from "react";

const parts = [
  { id: "membrane", name: "Membran sel", fn: "Mengatur keluar-masuk zat." },
  { id: "nucleus", name: "Nukleus", fn: "Pusat kendali berisi DNA." },
  { id: "mito", name: "Mitokondria", fn: "Pembangkit energi sel (ATP)." },
  { id: "ribo", name: "Ribosom", fn: "Tempat sintesis protein." },
  { id: "cyto", name: "Sitoplasma", fn: "Cairan tempat organel bekerja." },
  { id: "golgi", name: "Badan Golgi", fn: "Mengemas dan mengirim protein." },
  { id: "lyso", name: "Lisosoma", fn: "Mencerna sisa sel dan invader." },
];

export function CellVisualizer() {
  const [active, setActive] = useState("mito");
  const current = parts.find((p) => p.id === active)!;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <svg viewBox="0 0 300 240" className="w-full rounded-3xl bg-mint">
        <ellipse cx="150" cy="120" rx="130" ry="90" fill={active === "membrane" ? "#0f6b4c" : "#abebc6"} onClick={() => setActive("membrane")} />
        <ellipse cx="150" cy="120" rx="110" ry="72" fill={active === "cyto" ? "#58d68d" : "#d5f5e3"} onClick={() => setActive("cyto")} />
        <circle cx="120" cy="110" r="28" fill={active === "nucleus" ? "#0f6b4c" : "#5dade2"} onClick={() => setActive("nucleus")} />
        <ellipse cx="200" cy="90" rx="22" ry="12" fill={active === "mito" ? "#f59e0b" : "#f5b041"} onClick={() => setActive("mito")} />
        <circle cx="190" cy="150" r="8" fill={active === "ribo" ? "#0f6b4c" : "#af7ac5"} onClick={() => setActive("ribo")} />
        <rect x="80" y="150" width="36" height="16" rx="4" fill={active === "golgi" ? "#0f6b4c" : "#f1948a"} onClick={() => setActive("golgi")} />
        <circle cx="230" cy="140" r="10" fill={active === "lyso" ? "#0f6b4c" : "#e74c3c"} onClick={() => setActive("lyso")} />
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
