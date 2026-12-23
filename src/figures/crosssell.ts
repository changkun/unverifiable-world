// Two numbers of one bank. The upper one was the target; the lower one, the share of new
// accounts that customers put money into, was known inside and nobody was paid by it.
// Values: Wells Fargo annual reports 1998 to 2010 and the independent directors' report of
// 2017. The definition of the upper number changed with the merger of 2009, so the line is
// broken there. The three values below are given in the report as "about 90", "below 80"
// and "above 95" percent and are drawn at those limits, joined by a dashed line.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { R } from "./lib/roles.ts";

const labels = {
  zh: { a: "平均每户的产品数", b: "新账户中存进了钱的比例", goal: "目标 8", merge: "合并后口径改变", low: "不足 80%", high: "超过 95%", mid: "约 90%",
    describe: "平均每户的产品数从 1998 年的 3.2 升到 2008 年的 5.7，合并后从 2010 年的 5.7 升到 2013 年的 6.2，离目标 8 还有距离。新账户中存进了钱的比例 2005 年约九成，2012 年不足八成，2016 年回到九成五以上。" },
  en: { a: "products per household", b: "new accounts that received money", goal: "goal 8", merge: "definition changed after the merger", low: "below 80%", high: "above 95%", mid: "about 90%",
    describe: "Products per household rose from 3.2 in 1998 to 5.7 in 2008 and, after the merger, from 5.7 in 2010 to 6.2 in 2013, short of the goal of 8. The share of new accounts that received money was about 90 percent in 2005, below 80 in 2012 and above 95 in 2016." },
};
type P = Record<string, never>;
const A1: [number, number][] = [[1998, 3.2], [1999, 3.4], [2000, 3.7], [2004, 4.6], [2006, 5.2], [2008, 5.7]];
const A2: [number, number][] = [[2010, 5.7], [2013, 6.16]];
const B: [number, number][] = [[2005, 90], [2012, 80], [2016, 95]];

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], left = 38, right = W - 14, out: string[] = [];
  const x = (yr: number) => left + ((right - left) * (yr - 1997.5)) / 19;
  const panel = (top: number, h: number, lo: number, hi: number, ticks: number[], unit: string, name: string) => {
    const y = (v: number) => top + h * (1 - (v - lo) / (hi - lo));
    out.push(text(left, top - 9, name, { "font-size": TYPE.label, fill: C.ink, class: "fig-t-strong" }));
    for (const t of ticks) {
      out.push(el("line", { x1: left, x2: right, y1: y(t), y2: y(t), stroke: C.grid }));
      out.push(text(left - 6, y(t) + 4, `${t}${unit}`, { "text-anchor": "end", "font-size": TYPE.small, class: "fig-t-muted fig-t-num" }));
    }
    return y;
  };
  const path = (pts: [number, number][], y: (v: number) => number, attrs: Record<string, string | number>) =>
    el("path", { d: pts.map(([a, b], i) => `${i ? "L" : "M"}${x(a).toFixed(1)} ${y(b).toFixed(1)}`).join(""), fill: "none", "stroke-width": 2.2, "stroke-linejoin": "round", ...attrs });
  const dot = (pts: [number, number][], y: (v: number) => number, fill: string) => pts.map(([a, b]) => el("circle", { cx: x(a), cy: y(b), r: 3.6, fill }));
  const ya = panel(26, 120, 2, 8, [2, 4, 6, 8], "", L.a);
  out.push(el("line", { x1: left, x2: right, y1: ya(8), y2: ya(8), stroke: R.mark, "stroke-width": 1.5, "stroke-dasharray": "5 4" }));
  out.push(text(right - 2, ya(8) + 16, L.goal, { "text-anchor": "end", "font-size": TYPE.body, fill: R.mark, class: "fig-t-halo" }));
  out.push(path(A1, ya, { stroke: R.measure }), path(A2, ya, { stroke: R.measure }), ...dot([...A1, ...A2], ya, R.measure));
  out.push(text(x(1998) + 2, ya(3.2) + 18, "3.2", { "font-size": TYPE.body, fill: C.ink, class: "fig-t-num" }));
  out.push(text(x(2013) + 8, ya(6.16) + 5, "6.2", { "font-size": TYPE.body, fill: C.ink, class: "fig-t-num" }));
  out.push(text(x(2009), ya(5.7) + (W < 480 ? 40 : 24), L.merge, { "font-size": TYPE.small, fill: C.ink2, class: "fig-t-halo", "text-anchor": W < 480 ? "middle" : "start" }));
  const yb = panel(192, 92, 70, 100, [70, 80, 90, 100], "%", L.b);
  out.push(path(B, yb, { stroke: R.aim, "stroke-dasharray": "2 5", "stroke-linecap": "round" }), ...dot(B, yb, R.aim));
  out.push(text(x(2005), yb(90) - 9, L.mid, { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink, class: "fig-t-halo" }));
  out.push(text(x(2012), yb(80) + 18, L.low, { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink, class: "fig-t-halo" }));
  out.push(text(x(2016) - 10, yb(95) - 1, L.high, { "text-anchor": "end", "font-size": TYPE.body, fill: C.ink, class: "fig-t-halo" }));
  for (const yr of W < 480 ? [2000, 2005, 2010, 2015] : [1998, 2001, 2004, 2007, 2010, 2013, 2016]) out.push(text(x(yr), 302, yr, { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-muted fig-t-num" }));
  return svg(W, 308, L.describe, ...out);
}

export default defineFigure({
  name: "crosssell",
  title: { en: "The number that was the goal, and one that was not", zh: "定为目标的数字，和没有定为目标的数字" },
  labels, params: {},
  render: (st, lang) => render(st as State<P>, lang),
  describe: (_st, lang) => labels[lang].describe,
});
