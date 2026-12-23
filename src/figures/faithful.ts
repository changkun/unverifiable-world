// Replacing one question by another, on two axes: does the answer still tell what one
// wanted to know, and is it easier to get. Four squares, each with cases from the book.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text, wrapText } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { R } from "./lib/roles.ts";

const labels = {
  zh: {
    easy: "更容易查", hard: "一样难查", true: "答案算数", false: "答案走样",
    a: "理想的替换", a1: "用乘法核对因数分解", b: "等价的难题", b1: "与黎曼猜想等价的命题",
    c: "走样的指标", c1: "用开户数代表客户关系", d: "白费力气", d1: "既难查，又答非所问",
    describe: "把一个问题换成另一个问题，有四种结果。答案仍然算数而且更容易查，是理想的替换；答案算数但一样难查，是等价的难题；更容易查但答案不再算数，是走样的指标；两样都不占，是白费力气。",
  },
  en: {
    easy: "easier to check", hard: "as hard to check", true: "still counts", false: "drifts",
    a: "The good exchange", a1: "checking a factorization by one multiplication", b: "An equivalent hard problem", b1: "statements equivalent to the Riemann hypothesis",
    c: "A measure that drifts", c1: "accounts opened, for customer relationships", d: "Wasted work", d1: "hard to check, and beside the point",
    describe: "Exchanging one question for another has four outcomes: the answer still counts and is easier to check, the good exchange; it counts but is as hard, an equivalent hard problem; it is easier but no longer counts, a measure that drifts; neither, wasted work.",
  },
};
type P = Record<string, never>;

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], side = 26, gap = 6, top = 24;
  const cw = (W - side - gap - 2) / 2;
  const inner = cw - 22;
  const cells = [["a", R.pass], ["b", C.c1], ["c", R.measure], ["d", C.ink3]] as const;
  const wrapped = cells.map(([k]) => ({ name: wrapText(L[k], inner, TYPE.title), note: wrapText(L[`${k}1` as "a1"], inner, TYPE.label) }));
  const ch = Math.max(...wrapped.map((c) => 26 + c.name.length * 20 + c.note.length * 18));
  const out: string[] = [];
  [L.easy, L.hard].forEach((s, i) => out.push(text(side + i * (cw + gap) + cw / 2, 14, s, { "text-anchor": "middle", "font-size": TYPE.label, fill: C.ink2 })));
  [L.true, L.false].forEach((s, i) => { const y = top + i * (ch + gap) + ch / 2; out.push(text(12, y, s, { "text-anchor": "middle", "font-size": TYPE.label, fill: C.ink2, transform: `rotate(-90 12 ${y})` })); });
  cells.forEach(([, tone], i) => {
    const x = side + (i % 2) * (cw + gap), y = top + Math.floor(i / 2) * (ch + gap), c = wrapped[i];
    out.push(el("rect", { x, y, width: cw, height: ch, rx: 6, fill: C.panel, stroke: tone, "stroke-width": 1.4 }));
    let ty = y + 24;
    c.name.forEach((s) => { out.push(text(x + 11, ty, s, { "font-size": TYPE.title, fill: tone === C.ink3 ? C.ink2 : tone, class: "fig-t-strong" })); ty += 20; });
    c.note.forEach((s) => { out.push(text(x + 11, ty + 1, s, { "font-size": TYPE.label, fill: C.ink })); ty += 18; });
  });
  return svg(W, top + 2 * ch + gap + 2, L.describe, ...out);
}

export default defineFigure({
  name: "faithful",
  title: { en: "Four outcomes of exchanging a question", zh: "换一个问题的四种结果" },
  labels, params: {},
  render: (st, lang) => render(st as State<P>, lang),
  describe: (_st, lang) => labels[lang].describe,
});
