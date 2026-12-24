// Every number that the two appendices on physics state.
import test from "node:test";
import assert from "node:assert/strict";
import { STARTS, allPlans, atLeast, bell, left, merged, moments, quantumWin, wild, wins } from "../src/sim/physics.ts";

const near = (a: number, b: number, e = 1e-3) => assert.ok(Math.abs(a - b) <= e, `${a} is not within ${e} of ${b}`);

test("the game: no agreement wins all four cases, and the best wins three", () => {
  const scores = allPlans().map((p) => wins(p).filter(Boolean).length);
  assert.equal(scores.length, 16);
  assert.equal(Math.max(...scores), 3);
  assert.deepEqual(wins([1, 1, 1, 1]), [true, true, true, false]);
  near(quantumWin, 0.8536, 1e-4);
});

test("Delft 2015: 196 wins in 245 rounds are 80 percent, one chance in 26 at three quarters", () => {
  assert.equal(196 / 245, 0.8);
  near(atLeast(196, 245, 0.75), 0.039, 1e-3);
  assert.equal(Math.round(1 / atLeast(196, 245, 0.75)), 26);
});

test("a banknote of twenty systems: a copy passes less than once in three hundred tries", () => {
  near(0.75 ** 20, 0.00317, 1e-5);
  assert.ok(0.75 ** 20 < 1 / 300);
});

test("a short sound: 440 and 450 cycles differ by a tenth of a cycle in a hundredth of a second", () => {
  near((450 - 440) * 0.01, 0.1, 1e-12);
});

test("a car: the limit on its speed moves it less than an atom's width in ten billion years", () => {
  const speed = 1.054571817e-34 / (2 * 1500 * 1e-6);
  near(speed / 1e-32, 3.5, 0.05);
  assert.ok(speed * 1e10 * 3.156e7 < 1e-10 / 1000);
});

test("erasing one mark at room temperature: about 3e-21 joules", () => {
  const heat = 1.380649e-23 * 300 * Math.log(2);
  near(heat / 1e-21, 2.87, 0.01);
  // Raising a coarse grain of sand, about a milligram, by a millimeter: trillions of marks.
  const lift = 1e-6 * 9.8 * 1e-3;
  assert.ok(lift / heat > 2e12 && lift / heat < 9e12);
});

test("one part in a trillion of a thousand kilometers is a thousandth of a millimeter", () => {
  near(1e6 * 1e-12, 1e-6, 1e-12);
});

test("merging: chances add up, the spread stays one, and the start fades at a fixed rate", () => {
  for (const s of Object.values(STARTS)) near(merged(s, 5).reduce((a, b) => a + b, 0), 1, 1e-9);
  near(moments(STARTS.die).mean, 2.5); near(moments(merged(STARTS.die, 3)).mean, 20);
  for (const k of [1, 2, 3, 6]) {
    near(left(STARTS.coin, k), 2 ** -k, 1e-6);
    near(left(STARTS.die, k), 2 ** -k, 1e-6);
    near(left(STARTS.lot, k), 2 ** (-k / 2), 1e-6);
  }
});

test("merging: after six mergers dice lie on the bell curve, and the wild start never does", () => {
  const p = merged(STARTS.die, 6), { mean, sd } = moments(p);
  p.forEach((a, x) => near(a * sd, bell((x - mean) / sd), 2e-3));
  assert.ok(wild(0, 6) < bell(0) / 5);
  assert.ok(wild(5, 6) > 1000 * bell(5));
});
