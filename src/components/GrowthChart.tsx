"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function GrowthChart({ data }: { data: { date: string; value: number }[] }) {
  if (data.length === 0) return null;
  return (
    <div className="card h-48 p-3">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="date" fontSize={12} />
          <YAxis fontSize={12} />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#0f6b4c" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
