import { describe, expect, it } from "vitest";
import { ecosystemSeries, enzymeRate, osmosisChange, photosynthesisRate, punnettSquare } from "@/lib/lab";

describe("virtual lab formulas", () => {
  it("is deterministic for photosynthesis", () => {
    const input = { light: 80, co2: 350, temperature: 25, water: 40 };
    expect(photosynthesisRate(input)).toBe(photosynthesisRate(input));
    expect(photosynthesisRate({ ...input, light: 0 })).toBe(0);
    expect(photosynthesisRate({ ...input, temperature: 45 })).toBeLessThan(photosynthesisRate(input));
  });

  it("peaks enzyme activity near 37C and pH 7", () => {
    const base = enzymeRate({ temperature: 37, pH: 7, substrate: 40 });
    const hot = enzymeRate({ temperature: 60, pH: 7, substrate: 40 });
    const acid = enzymeRate({ temperature: 37, pH: 3, substrate: 40 });
    expect(base).toBeGreaterThan(hot);
    expect(base).toBeGreaterThan(acid);
  });

  it("classifies osmosis states", () => {
    expect(osmosisChange({ external: 2, duration: 10 }).condition).toBe("Plasmolisis");
    expect(osmosisChange({ external: 0.2, duration: 10 }).condition).toBe("Turgid");
  });

  it("computes punnett ratios", () => {
    const result = punnettSquare("Aa", "Aa");
    expect(result.cells).toHaveLength(4);
    expect(result.ratios.dominant).toBe(0.75);
  });

  it("produces a deterministic ecosystem series", () => {
    const a = ecosystemSeries({ producer: 80, herbivore: 30, predator: 8, steps: 5 });
    const b = ecosystemSeries({ producer: 80, herbivore: 30, predator: 8, steps: 5 });
    expect(a).toEqual(b);
    expect(a[a.length - 1].producer).toBeGreaterThan(0);
  });
});
