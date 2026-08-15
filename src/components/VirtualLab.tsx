"use client";

import { ecosystemSeries, enzymeRate, osmosisChange, photosynthesisRate, punnettSquare } from "@/lib/lab";
import { Button, Card } from "@/components/ui";
import { useMemo, useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function PhotosynthesisLab() {
  const [light, setLight] = useState(80);
  const [co2, setCo2] = useState(350);
  const [temperature, setTemperature] = useState(25);
  const [water, setWater] = useState(40);
  const rate = photosynthesisRate({ light, co2, temperature, water });
  const data = useMemo(
    () =>
      [20, 40, 60, 80, 100].map((l) => ({
        light: l,
        rate: photosynthesisRate({ light: l, co2, temperature, water }),
      })),
    [co2, temperature, water],
  );

  return (
    <Card>
      <h3 className="font-bold">Photosynthesis Simulator</h3>
      <Slider label="Cahaya" value={light} max={120} onChange={setLight} />
      <Slider label="CO2" value={co2} max={600} onChange={setCo2} />
      <Slider label="Suhu" value={temperature} max={45} onChange={setTemperature} />
      <Slider label="Air" value={water} max={80} onChange={setWater} />
      <p className="mt-3 text-2xl font-extrabold text-brand">Laju: {rate}</p>
      <div className="mt-3 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="light" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="rate" stroke="#0f6b4c" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-sm text-muted">
        Formula deterministik: cahaya, CO2, dan air menjenuh; suhu optimal di 25°C.
      </p>
    </Card>
  );
}

function Slider({
  label,
  value,
  max,
  onChange,
}: {
  label: string;
  value: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="mt-3 block text-sm">
      <span className="font-semibold">
        {label}: {value}
      </span>
      <input
        type="range"
        className="w-full"
        min={0}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

export function EnzymeLab() {
  const [temperature, setTemperature] = useState(37);
  const [pH, setPH] = useState(7);
  const [substrate, setSubstrate] = useState(30);
  const rate = enzymeRate({ temperature, pH, substrate });
  return (
    <Card>
      <h3 className="font-bold">Enzyme Simulator</h3>
      <Slider label="Suhu" value={temperature} max={60} onChange={setTemperature} />
      <Slider label="pH" value={pH} max={14} onChange={setPH} />
      <Slider label="Substrat" value={substrate} max={80} onChange={setSubstrate} />
      <p className="mt-3 text-2xl font-extrabold text-brand">Laju: {rate}</p>
    </Card>
  );
}

export function OsmosisLab() {
  const [external, setExternal] = useState(1.2);
  const [duration, setDuration] = useState(10);
  const result = osmosisChange({ external, duration });
  return (
    <Card>
      <h3 className="font-bold">Osmosis Simulator</h3>
      <Slider label="Konsentrasi luar x10" value={external * 10} max={30} onChange={(v) => setExternal(v / 10)} />
      <Slider label="Durasi" value={duration} max={30} onChange={setDuration} />
      <p className="mt-3 font-bold">{result.condition}</p>
      <p className="text-sm text-muted">Perubahan massa: {result.massChange}</p>
    </Card>
  );
}

export function GeneticsLab() {
  const [p1, setP1] = useState<"AA" | "Aa" | "aa">("Aa");
  const [p2, setP2] = useState<"AA" | "Aa" | "aa">("Aa");
  const result = punnettSquare(p1, p2);
  return (
    <Card>
      <h3 className="font-bold">Genetics — Punnett Square</h3>
      <div className="mt-3 flex gap-2">
        <select value={p1} onChange={(e) => setP1(e.target.value as typeof p1)} className="rounded-xl border px-3 py-2">
          <option>AA</option>
          <option>Aa</option>
          <option>aa</option>
        </select>
        <select value={p2} onChange={(e) => setP2(e.target.value as typeof p2)} className="rounded-xl border px-3 py-2">
          <option>AA</option>
          <option>Aa</option>
          <option>aa</option>
        </select>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {result.cells.map((cell, i) => (
          <div key={`${cell}-${i}`} className="rounded-xl bg-mint p-3 text-center font-bold">
            {cell}
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm">
        Dominan {(result.ratios.dominant * 100).toFixed(0)}% · Resesif {(result.ratios.recessive * 100).toFixed(0)}%
      </p>
    </Card>
  );
}

export function EcosystemLab() {
  const [producer, setProducer] = useState(80);
  const [herbivore, setHerbivore] = useState(30);
  const [predator, setPredator] = useState(8);
  const data = ecosystemSeries({ producer, herbivore, predator });
  return (
    <Card>
      <h3 className="font-bold">Ecosystem Simulator</h3>
      <Slider label="Produsen" value={producer} max={200} onChange={setProducer} />
      <Slider label="Herbivora" value={herbivore} max={120} onChange={setHerbivore} />
      <Slider label="Predator" value={predator} max={40} onChange={setPredator} />
      <div className="mt-3 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="step" />
            <YAxis />
            <Tooltip />
            <Line dataKey="producer" stroke="#0f6b4c" />
            <Line dataKey="herbivore" stroke="#0d9488" />
            <Line dataKey="predator" stroke="#f59e0b" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <Button className="mt-3" type="button">
        Model diskrit deterministik
      </Button>
    </Card>
  );
}
