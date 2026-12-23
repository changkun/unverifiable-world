// The Mertens function, computed, against the square root of n. The conjecture said the
// jagged line never leaves the space between the two curves; as far as the plot goes it
// does not, and the conjecture is false all the same.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, frame, frameAxes } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { mertens } from "../sim/chance.ts";

const labels = {
  zh: { head: "算到 {n}：折线始终在两条曲线之间，最靠近边界时也只到边界的 {r}%。", x: "算到的数 n", y: "累计值", up: "边界 √n", low: "边界 −√n" },
  en: { head: "Computed to {n}: the line stays between the curves, and at its closest reaches {r}% of the way to them.", x: "n", y: "running total", up: "bound √n", low: "bound −√n" },
};
type P = { n: number };
const round = (v: number) => Math.round(v / 100) * 100;
const MAX = 100000;
let cache: Int32Array | undefined;
const M = () => (cache ??= mertens(MAX));

// The closest approach after the first few numbers, where the two sides are nearly equal.
function closest(n: number): number {
  let best = 0;
  for (let i = 200; i <= n; i++) best = Math.max(best, Math.abs(M()[i]) / Math.sqrt(i));
  return best;
}
const describe = (st: State<P>, lang: Lang) => {
  const n = round(st.p.n);
  return labels[lang].head.replace("{n}", n.toLocaleString("en-US")).replace("{r}", String(Math.round(closest(n) * 100)));
};

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], n = round(st.p.n);
  const top = say([describe(st, lang)], W);
  const lim = Math.ceil(Math.sqrt(n) / 10) * 10;
  const f = frame({ w: W, top: top.bottom + 16, height: W < 480 ? 220 : 250, yDomain: [-lim, lim], xDomain: [0, n], xTitle: L.x, yTitle: L.y, xFormat: (v) => v.toLocaleString("en-US") });
  const xs: number[] = [], up: number[] = [];
  for (let i = 0; i <= 120; i++) { const x = (n * i) / 120; xs.push(x); up.push(Math.sqrt(x)); }
  // One low and one high point per pixel column keep the line true without 100,000 vertices.
  const px: number[] = [], py: number[] = [], cols = Math.round(f.right - f.left);
  for (let c = 0; c < cols; c++) {
    const a = Math.max(1, Math.floor((n * c) / cols)), b = Math.max(a + 1, Math.floor((n * (c + 1)) / cols));
    let lo = Infinity, hi = -Infinity;
    for (let i = a; i < b && i <= n; i++) { lo = Math.min(lo, M()[i]); hi = Math.max(hi, M()[i]); }
    px.push(a, a); py.push(c % 2 ? hi : lo, c % 2 ? lo : hi);
  }
  return svg(W, f.bottom + 44, describe(st, lang),
    top.svg,
    frameAxes(f, { xTitle: L.x, yTitle: L.y, xFormat: (v) => v.toLocaleString("en-US") }),
    curve(f, xs, up, { stroke: R.fail, "stroke-width": 1.8, "stroke-dasharray": "6 4" }),
    curve(f, xs, up.map((v) => -v), { stroke: R.fail, "stroke-width": 1.8, "stroke-dasharray": "6 4" }),
    curve(f, px, py, { stroke: C.ink, "stroke-width": 1.1 }),
    text(f.right - 4, f.y(Math.sqrt(n)) + 18, L.up, { "text-anchor": "end", "font-size": TYPE.body, fill: R.fail, class: "fig-t-halo" }),
    text(f.right - 4, f.y(-Math.sqrt(n)) - 10, L.low, { "text-anchor": "end", "font-size": TYPE.body, fill: R.fail, class: "fig-t-halo" }),
  );
}

export default defineFigure({
  name: "mertens",
  title: { en: "A pattern that holds as far as anyone has computed", zh: "在算过的范围内一直成立的规律" },
  labels,
  params: {
    n: { kind: "range", label: { en: "Compute to", zh: "算到" }, min: 1000, max: 100000, default: 10000, scale: "log" },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => describe(st as State<P>, lang),
});
