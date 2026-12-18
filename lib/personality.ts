// Scoring for the personality colours test. Pure functions only, so the client
// can show results and the server can recompute them before saving.

export const COLOURS = ["r", "y", "g", "b"] as const;
export type Colour = (typeof COLOURS)[number];
export type Totals = Record<Colour, number>;

export const STATEMENT_COUNT = 40;

// Statement numbers (1-based) that add up to each colour. Each total is 10 to 50.
export const KEY: Record<Colour, readonly number[]> = {
  r: [3, 5, 10, 16, 18, 21, 27, 29, 36, 39],
  y: [2, 8, 11, 13, 19, 22, 28, 31, 33, 38],
  g: [4, 7, 9, 14, 20, 23, 25, 30, 35, 37],
  b: [1, 6, 12, 15, 17, 24, 26, 32, 34, 40],
};

// Colours that sit opposite each other on the map.
const OPPOSITE: Record<Colour, Colour> = { r: "g", g: "r", y: "b", b: "y" };

const MAP_CAP = 60;

export type Level = "very_strong" | "clear" | "moderate" | "low";
export type Shape = "clear" | "blend" | "balanced";

export interface Result {
  totals: Totals;
  // Colours from highest total to lowest.
  order: Colour[];
  main: Colour;
  second: Colour;
  stretch: Colour;
  shape: Shape;
  opposites: boolean;
  pace: number;
  focus: number;
  // Dot position on the map, each from -1 to 1 (focus left to right, pace bottom to top).
  dot: { x: number; y: number };
}

export function isComplete(answers: readonly number[]): boolean {
  return (
    answers.length === STATEMENT_COUNT &&
    answers.every((a) => Number.isInteger(a) && a >= 1 && a <= 5)
  );
}

export function totalsFor(answers: readonly number[]): Totals {
  const sum = (c: Colour) => KEY[c].reduce((n, i) => n + (answers[i - 1] || 0), 0);
  return { r: sum("r"), y: sum("y"), g: sum("g"), b: sum("b") };
}

export function levelFor(total: number): Level {
  if (total >= 40) return "very_strong";
  if (total >= 30) return "clear";
  if (total >= 20) return "moderate";
  return "low";
}

export function score(totals: Totals): Result {
  // Ties keep the fixed r, y, g, b order so the same totals always give the same result.
  const order = [...COLOURS].sort((a, b) => totals[b] - totals[a]);
  const vals = order.map((c) => totals[c]);

  let shape: Shape = "clear";
  if (vals[0] - vals[3] <= 6) shape = "balanced";
  else if (vals[0] - vals[1] <= 5) shape = "blend";

  const pace = totals.r + totals.y - (totals.g + totals.b);
  const focus = totals.y + totals.g - (totals.r + totals.b);
  const clamp = (v: number) => Math.max(-MAP_CAP, Math.min(MAP_CAP, v));

  return {
    totals,
    order,
    main: order[0],
    second: order[1],
    stretch: order[3],
    shape,
    opposites: OPPOSITE[order[0]] === order[1],
    pace,
    focus,
    dot: { x: clamp(focus) / MAP_CAP, y: clamp(pace) / MAP_CAP },
  };
}
