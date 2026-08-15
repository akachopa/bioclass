"use client";

export function DnaVisualizer() {
  const pairs = Array.from({ length: 10 }, (_, i) => i);
  return (
    <div>
      <svg viewBox="0 0 320 220" className="w-full rounded-3xl bg-mint">
        {pairs.map((i) => {
          const y = 20 + i * 18;
          const offset = Math.sin(i / 1.5) * 40;
          return (
            <g key={i}>
              <circle cx={120 + offset} cy={y} r="7" fill="#0f6b4c" />
              <circle cx={200 - offset} cy={y} r="7" fill="#0d9488" />
              <line x1={120 + offset} y1={y} x2={200 - offset} y2={y} stroke="#94a3b8" strokeWidth="3" />
            </g>
          );
        })}
      </svg>
      <p className="mt-3 text-sm text-muted">
        DNA berupa heliks ganda. Pasangan basa A-T dan C-G menyimpan informasi genetik yang diwariskan.
      </p>
    </div>
  );
}
