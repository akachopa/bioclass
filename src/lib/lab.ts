import { clamp } from "./utils";

export type PhotosynthesisInput = {
  light: number;
  co2: number;
  temperature: number;
  water: number;
};

export function photosynthesisRate(input: PhotosynthesisInput) {
  const lightFactor = clamp(input.light / 100, 0, 1);
  const co2Factor = clamp(input.co2 / 400, 0, 1);
  const temperatureFactor = Math.exp(-0.5 * ((input.temperature - 25) / 10) ** 2);
  const waterFactor = clamp(input.water / 50, 0, 1);
  const rate = 100 * lightFactor * co2Factor * temperatureFactor * waterFactor;
  return Number(rate.toFixed(2));
}

export type EnzymeInput = {
  temperature: number;
  pH: number;
  substrate: number;
};

export function enzymeRate(input: EnzymeInput, vmax = 80, km = 20) {
  const temperatureFactor = Math.exp(-0.5 * ((input.temperature - 37) / 8) ** 2);
  const pHFactor = Math.exp(-0.5 * ((input.pH - 7) / 1.5) ** 2);
  const michaelis = (vmax * input.substrate) / (km + input.substrate);
  return Number((michaelis * temperatureFactor * pHFactor).toFixed(2));
}

export type OsmosisInput = {
  external: number;
  internal?: number;
  duration: number;
};

export function osmosisChange(input: OsmosisInput) {
  const internal = input.internal ?? 0.9;
  const flux = (input.external - internal) * input.duration * 0.12;
  return {
    waterOut: Number(flux.toFixed(2)),
    massChange: Number((-flux * 0.08).toFixed(2)),
    condition: flux > 0.15 ? "Plasmolisis" : flux < -0.15 ? "Turgid" : "Seimbang",
  };
}

export type Allele = "A" | "a";

export function punnettSquare(parent1: `${Allele}${Allele}`, parent2: `${Allele}${Allele}`) {
  const gametes1 = [parent1[0] as Allele, parent1[1] as Allele];
  const gametes2 = [parent2[0] as Allele, parent2[1] as Allele];
  const cells = gametes1.flatMap((a) =>
    gametes2.map((b) => (a === "A" || b === "A" ? (`${a === "A" ? "A" : b}${a === "A" ? b : a}` as const) : "aa")),
  );
  const sorted = cells.map((pair) => (pair[0] === "a" && pair[1] === "A" ? "Aa" : pair));
  const dominant = sorted.filter((g) => g.includes("A")).length;
  return {
    cells: sorted,
    ratios: {
      dominant: dominant / sorted.length,
      recessive: (sorted.length - dominant) / sorted.length,
    },
  };
}

export type EcosystemInput = {
  producer: number;
  herbivore: number;
  predator: number;
  steps?: number;
};

export function ecosystemSeries(input: EcosystemInput) {
  const steps = input.steps ?? 12;
  let { producer, herbivore, predator } = input;
  const series = [{ step: 0, producer, herbivore, predator }];

  for (let step = 1; step <= steps; step += 1) {
    const nextProducer = producer * (1 + 0.12 - 0.0025 * herbivore);
    const nextHerbivore = herbivore * (1 + 0.04 * (producer / 80) - 0.04 - 0.003 * predator);
    const nextPredator = predator * (1 + 0.025 * (herbivore / 40) - 0.06);
    producer = clamp(nextProducer, 0, 400);
    herbivore = clamp(nextHerbivore, 0, 250);
    predator = clamp(nextPredator, 0, 120);
    series.push({
      step,
      producer: Number(producer.toFixed(2)),
      herbivore: Number(herbivore.toFixed(2)),
      predator: Number(predator.toFixed(2)),
    });
  }

  return series;
}
