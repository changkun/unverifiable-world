// The cover art, computed rather than drawn.
//
//   a ship's reckoning on a sea chart   Low on the left a coast, with the lines of equal
//                 depth that follow it: the part that has been measured. A ship leaves a
//                 known point there. Each noon the navigator marks where the ship should be
//                 by now, and the circle in which it may really be grows from one mark to
//                 the next. The marks are the parts of the book. The meridians and parallels
//                 of the chart fade out to the upper right, where nothing has been measured.
//
// The title and author are HTML laid over the art (zh/index.md), so they use the book's
// fonts and stay text; the art is drawn on light paper and the stylesheet turns it for the
// dark theme.

import { rng } from "bookkit/figures/lib/random.ts";

const W = 400, H = 600;
const PAPER = "#f4f4f4", INK = "#0d0d0d";
export const MAGENTA = "#9a2a6c"; // the book's accent: the reckoned course

const f = (n: number) => n.toFixed(1);
type P = { x: number; y: number };

// A smooth line through the points (Catmull-Rom as cubic Béziers).
function smooth(p: P[]): string {
  let d = `M${f(p[0].x)} ${f(p[0].y)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)];
    d += `C${f(b.x + (c.x - a.x) / 6)} ${f(b.y + (c.y - a.y) / 6)} ${f(c.x - (e.x - b.x) / 6)} ${f(c.y - (e.y - b.y) / 6)} ${f(c.x)} ${f(c.y)}`;
  }
  return d;
}

export function coverArt(seed = 17140708): string {
  const r = rng(seed);
  const out: string[] = [];

  // The chart's net, fading toward the unmeasured corner.
  for (let k = 1; k < 8; k++) {
    const x = k * 50;
    out.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="url(#net)" stroke-width="0.7"/>`);
  }
  for (let k = 1; k < 12; k++) {
    const y = k * 50, o = 0.05 + 0.13 * (y / H);
    out.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${INK}" stroke-opacity="${o.toFixed(2)}" stroke-width="0.7"/>`);
  }

  // The coast, and lines of equal depth ever farther from it.
  const coast: P[] = [];
  for (let i = 0; i <= 12; i++) {
    const s = i / 12;
    coast.push({ x: -20 + 190 * s + (r() - 0.5) * 20, y: 430 + 190 * s ** 1.25 + (r() - 0.5) * 20 });
  }
  const shift = (d: number, w: number): P[] => coast.map((p) => ({ x: p.x + d * 0.72 + (r() - 0.5) * w, y: p.y - d * 0.72 + (r() - 0.5) * w }));
  [56, 36, 20, 9].forEach((d, k) => out.push(`<path d="${smooth(shift(d, 3 + d / 9))}" fill="none" stroke="${INK}" stroke-opacity="${(0.13 + k * 0.05).toFixed(2)}" stroke-width="0.9"/>`));
  out.push(`<path d="${smooth(coast)}L${W} ${H + 60}L-40 ${H + 60}Z" fill="${INK}" fill-opacity="0.07"/>`);
  out.push(`<path d="${smooth(coast)}" fill="none" stroke="${INK}" stroke-opacity="0.75" stroke-width="1.5" stroke-linecap="round"/>`);

  // The reckoned course: a known point, then a mark for each part, each less certain.
  const marks: Array<P & { c: number }> = [
    { x: 92, y: 446, c: 0 }, { x: 134, y: 398, c: 9 }, { x: 180, y: 356, c: 17 }, { x: 222, y: 304, c: 27 }, { x: 274, y: 262, c: 39 }, { x: 318, y: 204, c: 54 },
  ];
  for (const m of marks) if (m.c) out.push(`<circle cx="${m.x}" cy="${m.y}" r="${m.c}" fill="${MAGENTA}" fill-opacity="0.07" stroke="${MAGENTA}" stroke-opacity="0.8" stroke-width="1.1" stroke-dasharray="4 3.4"/>`);
  out.push(`<path d="M${marks.map((m) => `${m.x} ${m.y}`).join("L")}" fill="none" stroke="${MAGENTA}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>`);
  marks.forEach((m, k) => out.push(k === 0
    ? `<circle cx="${m.x}" cy="${m.y}" r="6.4" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/><circle cx="${m.x}" cy="${m.y}" r="1.8" fill="${INK}"/>`
    : `<circle cx="${m.x}" cy="${m.y}" r="2.9" fill="${MAGENTA}"/>`));

  // The compass rose of the chart, small, in the open water below the course.
  const cx = 312, cy = 478;
  const rose: string[] = [];
  for (let i = 0; i < 72; i++) {
    const a = (i * 5 * Math.PI) / 180, long = i % 6 === 0 ? 8 : i % 2 === 0 ? 5 : 3;
    rose.push(`M${f(cx + 46 * Math.sin(a))} ${f(cy - 46 * Math.cos(a))}L${f(cx + (46 - long) * Math.sin(a))} ${f(cy - (46 - long) * Math.cos(a))}`);
  }
  out.push(`<circle cx="${cx}" cy="${cy}" r="46" fill="none" stroke="${INK}" stroke-opacity="0.45" stroke-width="0.9"/>`);
  out.push(`<path d="${rose.join("")}" fill="none" stroke="${INK}" stroke-opacity="0.45" stroke-width="0.8"/>`);
  out.push(`<path d="M${cx} ${cy - 32}L${cx + 5} ${cy}L${cx} ${cy + 32}L${cx - 5} ${cy}Z" fill="none" stroke="${INK}" stroke-opacity="0.6" stroke-width="1"/><path d="M${cx} ${cy - 32}L${cx + 5} ${cy}H${cx - 5}Z" fill="${INK}" fill-opacity="0.6"/>`);
  out.push(`<path d="M${cx - 32} ${cy}H${cx + 32}" stroke="${INK}" stroke-opacity="0.35" stroke-width="0.8"/>`);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs><linearGradient id="net" x1="0" y1="${H}" x2="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${INK}" stop-opacity="0.18"/><stop offset="1" stop-color="${INK}" stop-opacity="0.04"/></linearGradient></defs><rect width="${W}" height="${H}" fill="${PAPER}"/>${out.join("")}</svg>`;
}
