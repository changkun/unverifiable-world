import test from "node:test";
import assert from "node:assert/strict";
import { allGood, cleanDraws, exposed, majority, majorityShared, mertens, thresholds, unravel } from "../src/sim/chance.ts";
import { lagarias } from "../src/sim/divisors.ts";

const near = (a: number, b: number, e = 1e-3) => assert.ok(Math.abs(a - b) <= e, `${a} is not within ${e} of ${b}`);

test("clean draws: 299 rule out one bad in a hundred at 95 percent", () => {
  assert.equal(cleanDraws(0.01, 0.95), 299);
  near(allGood(299, 0.01), 0.0495);
  assert.equal(cleanDraws(0.1, 0.95), 29);
  assert.equal(cleanDraws(0.001, 0.95), 2995);
});

test("used cars: the price falls by a quarter each round when a buyer values a car at 1.5 times", () => {
  const p = unravel(10, 1.5, 4);
  near(p[0], 7.5); near(p[1], 5.625); near(p[2], 4.21875);
});

test("ask thresholds follow from the costs", () => {
  const t = thresholds(1, 20, 5);
  near(t.act, 0.95); near(t.stop, 0.2); assert.ok(t.asks);
  assert.ok(!thresholds(10, 5, 5).asks);
});

test("majorities: independent ones rise with size, shared sources set a ceiling", () => {
  near(majority(1, 0.7), 0.7); near(majority(3, 0.7), 0.784); near(majority(11, 0.7), 0.9218);
  near(majorityShared(1001, 0.7, 0.5), 0.85);
});

test("staged release: a fault found in the first step reaches one percent", () => {
  assert.equal(exposed([1, 10, 50, 100], 24, 12), 12);
  assert.equal(exposed([100], 24, 12), 1200);
  assert.equal(exposed([1, 10, 50, 100], 24, 30), 24 + 60);
});

test("Mertens function: known values, and inside the square root this far", () => {
  const M = mertens(10000);
  assert.equal(M[10], -1); assert.equal(M[100], 1); assert.equal(M[1000], 2); assert.equal(M[10000], -23);
  for (let n = 2; n <= 10000; n++) assert.ok(Math.abs(M[n]) < Math.sqrt(n), `n = ${n}`);
});

test("sum of divisors: 12 gives 28 against a limit of 28.3, and nothing passes its limit up to 5000", () => {
  const { sum, bound } = lagarias(5000);
  assert.equal(sum[12], 28); near(bound[12], 28.34, 0.05);
  for (let n = 2; n <= 5000; n++) assert.ok(sum[n] < bound[n], `n = ${n}`);
});
