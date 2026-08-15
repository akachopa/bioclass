"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function ProgressChart({ data }: { data: { name: string; nilai: number }[] }) {
  if (data.length === 0) {
    return <p className="py-10 text-sm text-muted">Belum ada data progress.</p>;
  }
  return (
    <div className="mt-4 h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" fontSize={12} />
          <YAxis fontSize={12} domain={[0, 100]} />
          <Tooltip />
          <Bar dataKey="nilai" fill="#0f6b4c" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
