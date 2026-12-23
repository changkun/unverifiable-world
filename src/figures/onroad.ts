// Nitrogen oxides on the road as multiples of the US standard, for the three diesel cars
// of the West Virginia University study of 2014. Ranges over the routes driven; car C met
// the standard except on rural hills, where it reached about ten times.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text, wrapText } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { R } from "./lib/roles.ts";

const labels = {
  zh: { a: "A 车", b: "B 车", c: "C 车", ra: "15 至 35 倍", rb: "5 至 20 倍", rc: "大体达标，只在乡间坡路上约 10 倍", std: "标准", x: "公路上的排放是标准的多少倍",
    describe: "公路上的氮氧化物排放：A 车是标准的 15 至 35 倍，B 车 5 至 20 倍，C 车大体达标，只在乡间坡路上约 10 倍。" },
  en: { a: "Car A", b: "Car B", c: "Car C", ra: "15 to 35 times", rb: "5 to 20 times", rc: "within the standard, except about 10 times on rural hills", std: "standard", x: "emissions on the road, as multiples of the standard",
    describe: "Nitrogen oxides on the road: car A emitted 15 to 35 times the standard, car B 5 to 20 times, and car C met it except on rural hills, where it reached about 10 times." },
};
type P = Record<string, never>;

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], left = lang === "zh" ? 46 : 52, right = W - 16, out: string[] = [];
  const x = (v: number) => left + ((right - left) * v) / 36, top = 22, rh = 50, bottom = top + 3 * rh + 4;
  for (const t of [0, 10, 20, 30]) {
    out.push(el("line", { x1: x(t), x2: x(t), y1: top, y2: bottom, stroke: C.grid }));
    out.push(text(x(t), bottom + 17, t, { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-muted fig-t-num" }));
  }
  const row = (i: number, name: string, a: number, b: number, note: string, tone: string) => {
    const y = top + i * rh + 18;
    out.push(text(left - 10, y + 5, name, { "text-anchor": "end", "font-size": TYPE.label, class: "fig-t-strong" }));
    if (b > a) out.push(el("rect", { x: x(a), y: y - 8, width: x(b) - x(a), height: 16, rx: 4, fill: tone }));
    wrapText(note, W - x(1) - 24, TYPE.body).slice(0, 1).forEach((s) => out.push(text(a >= 5 && (W >= 480 || a < 12) ? x(a) : x(1) + 6, y + 23, s, { "font-size": TYPE.body, fill: C.ink2, class: "fig-t-halo" })));
  };
  row(0, L.a, 15, 35, L.ra, R.fail); row(1, L.b, 5, 20, L.rb, R.fail); row(2, L.c, 0, 0, L.rc, C.ink2);
  const yc = top + 2 * rh + 18;
  out.push(el("circle", { cx: x(1), cy: yc, r: 5, fill: R.pass }), el("circle", { cx: x(10), cy: yc, r: 5, fill: C.paper, stroke: R.fail, "stroke-width": 2 }));
  out.push(el("line", { x1: x(1), x2: x(1), y1: top - 6, y2: bottom, stroke: R.mark, "stroke-width": 1.7, "stroke-dasharray": "5 4" }));
  out.push(text(x(1), top - 10, L.std, { "text-anchor": "middle", "font-size": TYPE.body, fill: R.mark }));
  out.push(text((left + right) / 2, bottom + 36, L.x, { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink2 }));
  return svg(W, bottom + 44, L.describe, ...out);
}

export default defineFigure({
  name: "onroad",
  title: { en: "Three diesel cars on the road", zh: "三辆柴油车在公路上" },
  labels, params: {},
  render: (st, lang) => render(st as State<P>, lang),
  describe: (_st, lang) => labels[lang].describe,
});
