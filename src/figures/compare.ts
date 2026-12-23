// Judging which of two things is larger, by comparing them directly or by stating a value
// for each first: the share of wrong answers in five tasks (Shah and others 2014, table for
// the tasks that have a right answer).

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { legend } from "bookkit/figures/lib/plot.ts";
import { R } from "./lib/roles.ts";

const labels = {
  zh: { t0: "城市距离", t1: "圆的大小", t2: "琴键音高", t3: "错别字多少", t4: "照片年龄", a: "直接比较", b: "先说数值再换算", x: "答错的比例",
    describe: "五项任务里，直接比较都错得较少：城市距离 17% 对 46%，圆的大小 6% 对 18%，琴键音高 20% 对 31%，错别字多少 40% 对 46%，照片年龄 13% 对 17%。" },
  en: { t0: "city distance", t1: "circle size", t2: "piano pitch", t3: "spelling errors", t4: "age in a photo", a: "compared directly", b: "stated a value first", x: "share of wrong answers",
    describe: "In all five tasks direct comparison was wrong less often: city distance 17 against 46 percent, circle size 6 against 18, piano pitch 20 against 31, spelling errors 40 against 46, age in a photo 13 against 17." },
};
type P = Record<string, never>;
const DATA: [number, number][] = [[17, 46], [6, 18], [20, 31], [40, 46], [13, 17]];

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], left = lang === "zh" ? 88 : 108, right = W - 20, out: string[] = [], rh = 31, top = 8, bottom = top + 5 * rh;
  const x = (v: number) => left + ((right - left) * v) / 50;
  for (const t of [0, 10, 20, 30, 40, 50]) {
    out.push(el("line", { x1: x(t), x2: x(t), y1: top, y2: bottom, stroke: C.grid }));
    out.push(text(x(t), bottom + 17, `${t}%`, { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-muted fig-t-num" }));
  }
  DATA.forEach(([a, b], i) => {
    const y = top + rh * (i + 0.5);
    out.push(text(left - 12, y + 4, L[`t${i}` as "t0"], { "text-anchor": "end", "font-size": TYPE.label }));
    out.push(el("line", { x1: x(a), x2: x(b), y1: y, y2: y, stroke: C.rule, "stroke-width": 2.5 }));
    out.push(el("circle", { cx: x(a), cy: y, r: 5.5, fill: R.pass }), el("circle", { cx: x(b), cy: y, r: 5.5, fill: R.fail }));
  });
  out.push(text((left + right) / 2, bottom + 36, L.x, { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink2 }));
  const leg = legend(left, bottom + 58, W - left, [{ kind: "dot", color: R.pass, label: L.a }, { kind: "dot", color: R.fail, label: L.b }]);
  return svg(W, bottom + 58 + leg.height, L.describe, ...out, leg.svg);
}

export default defineFigure({
  name: "compare",
  title: { en: "Comparing against scoring", zh: "直接比较和先说数值" },
  labels, params: {},
  render: (st, lang) => render(st as State<P>, lang),
  describe: (_st, lang) => labels[lang].describe,
});
