// The small calculations behind the book's figures and the numbers its chapters quote.
// test/chance.test.ts pins every number that a chapter states.

// The chance that n independent draws are all good when a share p of the lot is bad.
export const allGood = (n: number, p: number): number => (1 - p) ** n;

// The fewest clean draws after which a bad share of p or more is ruled out with the given
// confidence: the smallest n with (1 - p)^n <= 1 - confidence.
export const cleanDraws = (p: number, confidence: number): number => Math.ceil(Math.log(1 - confidence) / Math.log(1 - p) - 1e-9);

// Akerlof's used cars: quality spread evenly from 0 to `top`, a seller parts with a car
// worth x to him for x, a buyer values it at `k` times that and pays the value of the
// average car on offer. Each round the best sellers leave. The prices offered, in turn.
export function unravel(top: number, k: number, rounds: number): number[] {
  const out: number[] = [];
  let best = top;
  for (let i = 0; i < rounds; i++) {
    const price = (k * best) / 2;
    out.push(price);
    best = Math.min(best, price);
  }
  return out;
}

// Acting, asking or stopping, by cost (Chow's rule): act when the chance that the thing is
// fine is at least `act`; stop when it is at most `stop`; ask in between. `ask` is the cost
// of a question, `harm` that of a wrong go-ahead, `loss` that of a wrong refusal.
export function thresholds(ask: number, harm: number, loss: number): { act: number; stop: number; asks: boolean } {
  const act = 1 - ask / harm, stop = ask / loss;
  // When a question costs more than it can save, there is no middle: one line remains.
  if (stop >= act) { const one = harm / (harm + loss); return { act: one, stop: one, asks: false }; }
  return { act, stop, asks: true };
}

// The chance that a majority of n (odd) is right when each is right with probability m and
// a share s of the time all of them follow the same source, itself right with probability m.
export function majority(n: number, m: number): number {
  let sum = 0, logc = 0; // log of n choose k
  for (let k = 0; k <= n; k++) {
    if (k > 0) logc += Math.log(n - k + 1) - Math.log(k);
    if (k > n / 2) sum += Math.exp(logc + k * Math.log(m) + (n - k) * Math.log(1 - m));
  }
  return Math.min(1, sum);
}
export const majorityShared = (n: number, m: number, s: number): number => s * m + (1 - s) * majority(n, m);

// What a fault costs when a change goes out in steps. `stages` are the shares of users
// reached at each step, `hours` how long a step is watched, `find` the hours it takes
// to notice the fault, counted from the first step. Loss in user-hours per 100 users.
export function exposed(stages: number[], hours: number, find: number): number {
  let loss = 0, t = 0;
  for (let i = 0; i < stages.length && t < find; i++) {
    const last = i === stages.length - 1;
    const span = last ? find - t : Math.min(hours, find - t);
    loss += stages[i] * span;
    t += span;
  }
  return loss;
}

// The Mertens function: the running sum of the Möbius function up to n.
export function mertens(max: number): Int32Array {
  const mu = new Int8Array(max + 1).fill(1), composite = new Uint8Array(max + 1), primes: number[] = [];
  mu[0] = 0;
  for (let i = 2; i <= max; i++) {
    if (!composite[i]) { primes.push(i); mu[i] = -1; }
    for (const p of primes) {
      if (i * p > max) break;
      composite[i * p] = 1;
      if (i % p === 0) { mu[i * p] = 0; break; }
      mu[i * p] = -mu[i];
    }
  }
  const M = new Int32Array(max + 1);
  for (let i = 1; i <= max; i++) M[i] = M[i - 1] + mu[i];
  return M;
}
