// How many clean draws rule out a bad share. The curve is the chance that n random draws
// are all good although the given share of the lot is bad; where it falls below what is
// left of the confidence, the lot may be called better than that.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { allGood, cleanDraws } from "../sim/chance.ts";

const labels = {
  zh: {
    head: "要排除坏的有 {p}% 或更多，得连抽 {n} 只都没有坏的。", more: "如果坏的真有 {p}%，连抽 {n} 只全好只有 {r}% 的机会。",
    x: "连续抽到好灯泡的只数", y: "全好的机会",
  },
  en: {
    head: "Ruling out that {p}% or more are bad takes {n} draws in a row without a bad one.", more: "If exactly {p}% were bad, {n} good ones in a row would happen {r}% of the time.",
    x: "good bulbs drawn in a row", y: "chance that all are good",
  },
};
type P = { p: number; c: number };
const share = (v: number) => String(Math.round(v * 10) / 10);
function sentences(p: P, lang: Lang): string[] {
  const n = cleanDraws(p.p / 100, 1 - p.c / 100), L = labels[lang];
  const fill = (s: string) => s.replaceAll("{p}", share(p.p)).replaceAll("{n}", n.toLocaleString("en-US")).replace("{r}", (100 * allGood(n, p.p / 100)).toFixed(1));
  return [fill(L.head), fill(L.more)];
}

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], { p, c } = st.p, n = cleanDraws(p / 100, 1 - c / 100);
  const top = say(sentences(st.p, lang), W);
  const max = Math.max(20, Math.ceil(n * 1.5));
  const pct = (v: number) => `${Math.round(v * 100)}%`;
  const f = frame({ w: W, top: top.bottom + 16, height: W < 480 ? 190 : 220, yDomain: [0, 1], xDomain: [0, max], xTitle: L.x, yTitle: L.y, yFormat: pct, xFormat: (v) => v.toLocaleString("en-US") });
  const xs = Array.from({ length: 121 }, (_, i) => (max * i) / 120);
  const left = c / 100;
  return svg(W, f.bottom + 44, sentences(st.p, lang).join(lang === "zh" ? "" : " "),
    top.svg,
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: pct, xFormat: (v) => v.toLocaleString("en-US") }),
    el("line", { x1: f.left, x2: f.right, y1: f.y(left), y2: f.y(left), stroke: R.mark, "stroke-width": 1.4, "stroke-dasharray": "5 4" }),
    curve(f, xs, xs.map((x) => allGood(x, p / 100)), { stroke: C.ink, "stroke-width": 2.2 }),
    el("line", { x1: f.x(n), x2: f.x(n), y1: f.y(left), y2: f.bottom, stroke: R.mark, "stroke-width": 1.4, "stroke-dasharray": "5 4" }),
    dots(f, [[n, allGood(n, p / 100)]], { fill: R.mark, r: 5 }),
    text(f.x(n) + 8, f.y(left) - 9, n.toLocaleString("en-US"), { "font-size": TYPE.title, fill: R.mark, class: "fig-t-strong fig-t-halo" }),
  );
}

export default defineFigure({
  name: "draws",
  title: { en: "How many clean draws are enough", zh: "连抽多少只才够" },
  labels,
  params: {
    p: { kind: "range", label: { en: "Bad share to rule out", zh: "要排除的坏灯泡比例" }, min: 0.5, max: 10, default: 1, step: 0.5, unit: { en: "%", zh: "%" } },
    c: { kind: "range", label: { en: "Luck allowed, at most", zh: "容许碰巧的机会" }, min: 1, max: 20, default: 5, step: 1, unit: { en: "%", zh: "%" } },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentences((st as State<P>).p, lang).join(lang === "zh" ? "" : " "),
});
