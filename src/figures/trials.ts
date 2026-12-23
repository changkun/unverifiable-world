// Fifty-five large cardiovascular trials funded by one institute, before and after 2000
// (Kaplan and Irvin 2015): a dot for each, filled where the primary outcome showed a benefit.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { R } from "./lib/roles.ts";

const labels = {
  zh: { a: "2000 年以前", b: "2000 年以后", an: "30 项，没有一项事先登记", bn: "25 项，全部事先登记", ar: "17 项有好处", br: "2 项有好处",
    describe: "2000 年以前的 30 项试验没有一项事先登记主要结果，其中 17 项显示治疗有好处；2000 年以后的 25 项全部事先登记，其中 2 项显示有好处。" },
  en: { a: "Before 2000", b: "After 2000", an: "30 trials, none registered in advance", bn: "25 trials, all registered in advance", ar: "17 with a benefit", br: "2 with a benefit",
    describe: "Of 30 trials before 2000, none of which registered its primary outcome in advance, 17 showed a benefit; of 25 after 2000, all registered in advance, 2 did." },
};
type P = Record<string, never>;

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], out: string[] = [], wide = W >= 560;
  const per = 10, colW = wide ? (W - 40) / 2 : W - 8, step = Math.min(30, (colW - 8) / per), r = step * 0.36;
  const block = (x: number, y: number, name: string, note: string, res: string, n: number, k: number) => {
    out.push(text(x, y + 14, name, { "font-size": TYPE.title, class: "fig-t-strong", fill: C.ink }));
    out.push(text(x, y + 33, note, { "font-size": TYPE.label, fill: C.ink2 }));
    for (let i = 0; i < n; i++) {
      const on = i < k;
      out.push(el("circle", { cx: x + step * ((i % per) + 0.5), cy: y + 58 + step * Math.floor(i / per), r, fill: on ? R.pass : C.paper, stroke: on ? R.pass : C.ink3, "stroke-width": 1.5 }));
    }
    out.push(text(x, y + 58 + 3 * step + 6, res, { "font-size": TYPE.label, class: "fig-t-strong", fill: R.pass }));
  };
  const h = 58 + 3 * step + 14;
  block(4, 0, L.a, L.an, L.ar, 30, 17);
  block(wide ? 4 + colW + 32 : 4, wide ? 0 : h + 14, L.b, L.bn, L.br, 25, 2);
  return svg(W, wide ? h : 2 * h + 14, L.describe, ...out);
}

export default defineFigure({
  name: "trials",
  title: { en: "Large trials before and after registration in advance", zh: "事先登记之前与之后的大型试验" },
  labels, params: {},
  render: (st, lang) => render(st as State<P>, lang),
  describe: (_st, lang) => labels[lang].describe,
});
