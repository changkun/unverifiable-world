// Every number's sum of divisors as a share of its limit in Lagarias' inequality. The
// Riemann hypothesis holds exactly when no number above 1 reaches the line at the top.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { frame, frameAxes } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { lagarias } from "../sim/divisors.ts";

const labels = {
  zh: { head: "从 2 算到 {n}，没有一个数到达上限。", near: "最接近的是 {k}：约数之和 {s}，上限 {b}。", x: "数", y: "约数之和占上限的比例", lim: "上限" },
  en: { head: "From 2 to {n}, no number reaches its limit.", near: "The closest is {k}: its divisors add up to {s}, against a limit of {b}.", x: "number", y: "sum of divisors, as a share of the limit", lim: "limit" },
};
type P = { n: number };
const MAX = 5000;
let cache: ReturnType<typeof lagarias> | undefined;
const T = () => (cache ??= lagarias(MAX));
const ratio = (n: number) => T().sum[n] / T().bound[n];

function sentences(p: P, lang: Lang): string[] {
  let k = 2;
  for (let i = 3; i <= p.n; i++) if (ratio(i) > ratio(k)) k = i;
  return [labels[lang].head.replace("{n}", p.n.toLocaleString("en-US")), labels[lang].near.replace("{k}", String(k)).replace("{s}", String(T().sum[k])).replace("{b}", T().bound[k].toFixed(1))];
}

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], n = st.p.n;
  const top = say(sentences(st.p, lang), W);
  const pct = (v: number) => `${Math.round(v * 100)}%`, num = (v: number) => v.toLocaleString("en-US");
  const f = frame({ w: W, top: top.bottom + 22, height: W < 480 ? 210 : 240, yDomain: [0, 1.05], xDomain: [0, n], xTitle: L.x, yTitle: L.y, yFormat: pct, xFormat: num });
  // One path with a tiny round stroke per number: thousands of points in one element.
  let d = "";
  for (let i = 2; i <= n; i++) d += `M${f.x(i).toFixed(1)} ${f.y(ratio(i)).toFixed(1)}h0`;
  return svg(W, f.bottom + 44, sentences(st.p, lang).join(lang === "zh" ? "" : " "),
    top.svg,
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: pct, xFormat: num }),
    el("path", { d, fill: "none", stroke: C.c1, "stroke-width": n > 1500 ? 1.7 : n > 400 ? 2.6 : 4.2, "stroke-linecap": "round", opacity: n > 1500 ? 0.55 : 0.8 }),
    el("line", { x1: f.left, x2: f.right, y1: f.y(1), y2: f.y(1), stroke: R.fail, "stroke-width": 1.8, "stroke-dasharray": "6 4" }),
    text(f.right - 4, f.y(1) - 7, L.lim, { "text-anchor": "end", "font-size": TYPE.body, fill: R.fail, class: "fig-t-halo" }));
}

export default defineFigure({
  name: "lagarias",
  title: { en: "An elementary form of the Riemann hypothesis", zh: "黎曼猜想的一种初等说法" },
  labels,
  params: { n: { kind: "range", label: { en: "Compute to", zh: "算到" }, min: 50, max: MAX, default: 1000, scale: "log" } },
  render: (st, lang) => render({ ...(st as State<P>), p: { n: Math.round((st as State<P>).p.n) } }, lang),
  describe: (st, lang) => sentences({ n: Math.round((st as State<P>).p.n) }, lang).join(lang === "zh" ? "" : " "),
});
