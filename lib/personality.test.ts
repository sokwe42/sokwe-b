import { describe, expect, it } from "vitest";
import { KEY, isComplete, levelFor, score, totalsFor } from "@/lib/personality";

// The sample answers from the design prototype, with the totals it shows.
const SAMPLE = [4,4,3,3,2,4,3,5,4,3,5,4,5,3,4,2,4,2,4,3,3,4,3,3,3,4,3,5,3,3,4,4,4,3,4,2,3,5,3,3];

describe("KEY", () => {
  it("uses each of the 40 statements exactly once", () => {
    const all = Object.values(KEY).flat().sort((a, b) => a - b);
    expect(all).toEqual(Array.from({ length: 40 }, (_, i) => i + 1));
  });
});

describe("totalsFor", () => {
  it("gives the known totals for the sample answers", () => {
    expect(totalsFor(SAMPLE)).toEqual({ r: 26, y: 45, g: 32, b: 37 });
  });

  it("gives 10 for all-1 answers and 50 for all-5 answers", () => {
    expect(totalsFor(Array(40).fill(1))).toEqual({ r: 10, y: 10, g: 10, b: 10 });
    expect(totalsFor(Array(40).fill(5))).toEqual({ r: 50, y: 50, g: 50, b: 50 });
  });
});

describe("score", () => {
  it("picks main, second and stretch colours and the pace and focus", () => {
    const r = score({ r: 26, y: 45, g: 32, b: 37 });
    expect(r.main).toBe("y");
    expect(r.second).toBe("b");
    expect(r.stretch).toBe("r");
    expect(r.pace).toBe(2);
    expect(r.focus).toBe(14);
    expect(r.shape).toBe("clear");
    // Yellow and Blue sit opposite each other on the map.
    expect(r.opposites).toBe(true);
  });

  it("calls a 5-point gap at the top a blend and a 6-point spread balanced", () => {
    expect(score({ r: 40, y: 35, g: 20, b: 15 }).shape).toBe("blend");
    expect(score({ r: 40, y: 34, g: 20, b: 15 }).shape).toBe("clear");
    expect(score({ r: 30, y: 28, g: 26, b: 24 }).shape).toBe("balanced");
  });

  it("caps the dot at the edge of the map", () => {
    const r = score({ r: 50, y: 50, g: 10, b: 10 });
    expect(r.pace).toBe(80);
    expect(r.dot.y).toBe(1);
    expect(r.dot.x).toBe(0);
  });
});

describe("levelFor", () => {
  it("uses the four bands", () => {
    expect([50, 40, 39, 30, 29, 20, 19, 10].map(levelFor)).toEqual([
      "very_strong", "very_strong", "clear", "clear", "moderate", "moderate", "low", "low",
    ]);
  });
});

describe("isComplete", () => {
  it("needs 40 whole answers from 1 to 5", () => {
    expect(isComplete(SAMPLE)).toBe(true);
    expect(isComplete(SAMPLE.slice(1))).toBe(false);
    expect(isComplete([...SAMPLE.slice(1), 0])).toBe(false);
    expect(isComplete([...SAMPLE.slice(1), 6])).toBe(false);
  });
});
