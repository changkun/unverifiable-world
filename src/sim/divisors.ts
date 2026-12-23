// Lagarias' inequality: for every n the sum of its divisors is at most
// H + exp(H) log(H), with H = 1 + 1/2 + ... + 1/n. It holds for every n exactly when the
// Riemann hypothesis is true. The ratio of the two sides, for n from 1 to max.
export function lagarias(max: number): { sum: Uint32Array; bound: Float64Array } {
  const sum = new Uint32Array(max + 1), bound = new Float64Array(max + 1);
  for (let d = 1; d <= max; d++) for (let m = d; m <= max; m += d) sum[m] += d;
  let h = 0;
  for (let n = 1; n <= max; n++) { h += 1 / n; bound[n] = h + Math.exp(h) * Math.log(h); }
  return { sum, bound };
}
