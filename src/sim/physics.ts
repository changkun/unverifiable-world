// The arithmetic behind the two appendices on physics. test/physics.test.ts pins every
// number they state.

// The guessing game (CHSH). Each player is asked blue (0) or red (1) and answers yes or no.
// The two answers must differ when both are asked red, and agree in the other three cases.
// An agreement made in advance is four answers: what each player says to each colour.
export type Plan = [aBlue: number, aRed: number, bBlue: number, bRed: number];
export const CASES: [number, number][] = [[0, 0], [0, 1], [1, 0], [1, 1]];
export function wins(plan: Plan): boolean[] {
  return CASES.map(([a, b]) => (plan[a] !== plan[2 + b]) === (a === 1 && b === 1));
}
export const allPlans = (): Plan[] => Array.from({ length: 16 }, (_, i) => [i & 1, (i >> 1) & 1, (i >> 2) & 1, (i >> 3) & 1] as Plan);
// The most that measurements on a shared quantum state can win (Tsirelson's bound).
export const quantumWin = Math.cos(Math.PI / 8) ** 2;

// The chance of at least k wins in n independent rounds that are each won with chance p.
export function atLeast(k: number, n: number, p: number): number {
  let logc = 0, sum = 0; // log of n choose i
  for (let i = 0; i <= n; i++) {
    if (i > 0) logc += Math.log(n - i + 1) - Math.log(i);
    if (i >= k) sum += Math.exp(logc + i * Math.log(p) + (n - i) * Math.log(1 - p));
  }
  return sum;
}

// Averaging in pairs, again and again. A start is the chances of the values 0, 1, 2, …
// After k mergers a number is the sum of 2^k draws, seen on a scale on which its spread
// is always one.
export const STARTS: Record<"coin" | "die" | "lot", number[]> = {
  coin: [1 / 2, 1 / 2],
  die: Array(6).fill(1 / 6),
  lot: [9 / 10, 1 / 10],
};
export function merged(start: number[], k: number): number[] {
  let p = start;
  for (let i = 0; i < k; i++) {
    const q = new Array(2 * p.length - 1).fill(0);
    p.forEach((a, x) => p.forEach((b, y) => { q[x + y] += a * b; }));
    p = q;
  }
  return p;
}
export function moments(p: number[]): { mean: number; sd: number; skew: number; excess: number } {
  const mean = p.reduce((s, a, x) => s + a * x, 0);
  const m = (r: number) => p.reduce((s, a, x) => s + a * (x - mean) ** r, 0);
  const sd = Math.sqrt(m(2));
  return { mean, sd, skew: m(3) / sd ** 3, excess: m(4) / sd ** 4 - 3 };
}
// How much of the start's difference from the bell curve is left after k mergers: the skewness where the start
// has one, which falls by the square root of two each time, and otherwise the excess
// kurtosis, which falls by half.
export function left(start: number[], k: number): number {
  const a = moments(start), b = moments(merged(start, k));
  return Math.abs(a.skew) > 1e-9 ? b.skew / a.skew : b.excess / a.excess;
}
export const bell = (x: number): number => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI);

// A start with huge values now and then (the Cauchy distribution), whose spread is not
// finite. The sum of n draws is n times as wide as one draw, so on a scale that shrinks by
// the square root of n it keeps widening. The first scale puts half the draws where the
// bell curve has half.
const HALF = 0.67449;
export const wild = (x: number, k: number): number => {
  const s = HALF * Math.sqrt(2 ** k);
  return s / (Math.PI * (s * s + x * x));
};
