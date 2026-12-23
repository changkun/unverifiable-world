// Akerlof's market for used cars, round by round: a hundred cars from worthless to 100,000,
// buyers who cannot tell them apart and pay the value of the average one still on offer,
// and sellers who leave when the offer is below what their car is worth to them.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { unravel } from "../sim/chance.ts";

const labels = {
  zh: {
    start: "一百辆车都在卖，买家分不出好坏，只肯按平均水平出价：{p}。", left: "第 {t} 轮：值得更多的车主走了，还剩 {n} 辆。买家重新出价：{p}。",
    x: "车在车主眼里值多少（万元）", gone: "已退出", here: "还在卖", offer: "出价",
  },
  en: {
    start: "A hundred cars are for sale. Buyers cannot tell them apart and offer what the average car is worth to them: {p}.", left: "Round {t}: owners of better cars have left and {n} cars remain. The new offer is {p}.",
    x: "what the car is worth to its owner, in thousands of dollars", gone: "withdrawn", here: "for sale", offer: "offer",
  },
};
type P = { round: number };
const OFFERS = unravel(10, 1.5, 9);
// The Chinese figure counts in units of ten thousand yuan, the English one in dollars; both
// run over the same hundred cars.
const money = (v: number, lang: Lang) => (lang === "zh" ? `${v.toFixed(1)} 万元` : `$${(Math.round(v * 10) * 1000).toLocaleString("en-US")}`);
const tick = (v: number, lang: Lang) => (lang === "zh" ? v : v * 10);
const limit = (k: number) => (k === 0 ? 10 : OFFERS[k - 1]);
const CARS = Array.from({ length: 100 }, (_, i) => (i + 0.5) / 10);
const sentence = (p: P, lang: Lang) => {
  const k = p.round, n = CARS.filter((v) => v <= limit(k)).length;
  return (k === 0 ? labels[lang].start : labels[lang].left).replace("{t}", String(k)).replace("{n}", String(n)).replace("{p}", money(OFFERS[k], lang));
};

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], k = st.p.round, out: string[] = [];
  const top = say([sentence(st.p, lang)], W);
  out.push(top.svg);
  const left = 12, right = W - 12, x = (v: number) => left + ((right - left) * v) / 10, base = top.bottom + 128;
  const step = (right - left) / 100, h = (v: number) => 14 + v * 7;
  for (const v of CARS) {
    const here = v <= limit(k);
    out.push(el("line", { x1: x(v), x2: x(v), y1: base, y2: base - h(v), stroke: here ? C.c1 : C.ink3, "stroke-width": Math.max(1.6, step * 0.55), opacity: here ? 1 : 0.28 }));
  }
  out.push(el("line", { x1: left, x2: right, y1: base + 0.5, y2: base + 0.5, stroke: C.rule }));
  const p = OFFERS[k];
  out.push(el("line", { x1: x(p), x2: x(p), y1: base - 102, y2: base + 5, stroke: R.mark, "stroke-width": 1.8, "stroke-dasharray": "5 4" }));
  const side = x(p) > W * 0.6 ? -7 : 7;
  out.push(text(x(p) + side, base - 93, `${L.offer} ${money(p, lang)}`, { "font-size": TYPE.label, "text-anchor": side < 0 ? "end" : "start", fill: R.mark, class: "fig-t-strong fig-t-halo" }));
  for (const t of [0, 2, 4, 6, 8, 10]) out.push(text(x(t), base + 19, tick(t, lang), { "text-anchor": t === 0 ? "start" : t === 10 ? "end" : "middle", "font-size": TYPE.small, class: "fig-t-muted fig-t-num" }));
  out.push(text(W / 2, base + 37, L.x, { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink2 }));
  return svg(W, base + 46, sentence(st.p, lang), ...out);
}

export default defineFigure({
  name: "lemons",
  title: { en: "How the good cars leave the market", zh: "好车怎样退出市场" },
  labels,
  params: { round: { kind: "range", label: { en: "Round", zh: "轮次" }, min: 0, max: 8, default: 3, step: 1 } },
  actions: [
    { label: { en: "Next round", zh: "下一轮" }, primary: true, run: (p) => ({ ...p, round: Math.min(8, p.round + 1) }), enabled: (p) => p.round < 8 },
  ],
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
