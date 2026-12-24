// The guessing game behind Bell's theorem. The reader fixes the four answers two players
// could agree on in advance and sees which of the four cases they win: never all of them.
// Below, the best agreement against the rounds won in Delft in 2015 and the quantum limit.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { CASES, quantumWin, wins, type Plan } from "../sim/physics.ts";

const labels = {
  zh: {
    head: "这样约定，四种题目里赢 {n} 种。", three: "再改也赢不了四种。", less: "换几个答案试试，最多能赢三种。",
    c0: "蓝", c1: "红", q: "甲、乙的卡片", a: "甲、乙的回答", need: "要求", same: "相同", diff: "不同", yes: "是", no: "否", won: "赢", lost: "输",
    plan: "事先约定，最多", delft: "代尔夫特的实验，2015 年", quantum: "量子力学的上限",
  },
  en: {
    head: "This agreement wins {n} of the four cases.", three: "No change will win all four.", less: "Try other answers. Three is the most that can be won.",
    c0: "blue", c1: "red", q: "cards", a: "answers", need: "needed", same: "same", diff: "different", yes: "yes", no: "no", won: "won", lost: "lost",
    plan: "agreed in advance, at most", delft: "the experiment at Delft, 2015", quantum: "limit of quantum mechanics",
  },
};
type P = { ab: number; ar: number; bb: number; br: number };
const plan = (p: P): Plan => [p.ab, p.ar, p.bb, p.br];
const sentences = (p: P, lang: Lang) => {
  const n = wins(plan(p)).filter(Boolean).length, L = labels[lang];
  return [L.head.replace("{n}", String(n)), n === 3 ? L.three : L.less];
};

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], out: string[] = [], pl = plan(st.p), won = wins(pl), join = lang === "zh" ? "、" : ", ";
  const top = say(sentences(st.p, lang), W);
  out.push(top.svg);
  const w = Math.min(W - 8, 600), x0 = (W - w) / 2, cols = [0, W < 480 ? 0.45 : 0.36, W < 480 ? 0.72 : 0.66, 1].map((f) => x0 + f * w), y0 = top.bottom + 30, rh = 30;
  const put = (i: number, y: number, s: string, a: Record<string, string | number> = {}) =>
    out.push(text(cols[i], y, s, { "text-anchor": i === 0 ? "start" : i === 3 ? "end" : "middle", "font-size": TYPE.label, ...a }));
  [L.q, L.a, L.need].forEach((s, i) => put(i, y0 - 9, s, { "font-size": TYPE.body, fill: C.ink2 }));
  out.push(el("line", { x1: x0, x2: x0 + w, y1: y0, y2: y0, stroke: C.ink, "stroke-width": 1.4 }));
  const color = [L.c0, L.c1], word = [L.no, L.yes];
  CASES.forEach(([a, b], i) => {
    const y = y0 + 20 + i * rh, ok = won[i];
    // Two small cards in their own colors stand before their names.
    [a, b].forEach((c, k) => out.push(el("rect", { x: x0 + k * 15, y: y - 11, width: 10, height: 13, rx: 2, fill: c ? R.fail : R.aim })));
    out.push(text(x0 + 36, y, color[a] + join + color[b], { "font-size": TYPE.label }));
    put(1, y, word[pl[a]] + join + word[pl[2 + b]]);
    put(2, y, a && b ? L.diff : L.same);
    put(3, y, ok ? L.won : L.lost, { fill: ok ? R.pass : R.fail, class: "fig-t-strong" });
    out.push(el("line", { x1: x0, x2: x0 + w, y1: y + 10, y2: y + 10, stroke: C.grid }));
  });
  let y = y0 + 4 * rh + 30;
  const bars: [string, number, string][] = [[L.plan, 0.75, C.ink3], [L.delft, 196 / 245, R.mark], [L.quantum, quantumWin, C.ink]];
  for (const [name, v, c] of bars) {
    out.push(text(x0, y, name, { "font-size": TYPE.body, fill: C.ink2 }));
    out.push(text(x0 + w, y, `${Math.round(v * 100)}%`, { "text-anchor": "end", "font-size": TYPE.label, class: "fig-t-strong fig-t-num", fill: c === C.ink3 ? C.ink2 : c }));
    out.push(el("rect", { x: x0, y: y + 7, width: w, height: 7, rx: 3.5, fill: C.grid }));
    out.push(el("rect", { x: x0, y: y + 7, width: w * v, height: 7, rx: 3.5, fill: c }));
    y += 36;
  }
  return svg(W, y - 14, describe(st, lang), ...out);
}
const describe = (st: State<P>, lang: Lang) => {
  const L = labels[lang], sep = lang === "zh" ? "" : " ", stop = lang === "zh" ? "。" : ".";
  return sentences(st.p, lang).join(sep) + sep + [`${L.plan} 75%`, `${L.delft} 80%`, `${L.quantum} 85%`].join(lang === "zh" ? "，" : ", ") + stop;
};
const answer = (zh: string, en: string, d: number) => ({
  kind: "choice" as const, label: { en, zh }, default: d,
  options: [{ value: 1, label: { en: "yes", zh: "是" } }, { value: 0, label: { en: "no", zh: "否" } }],
});

export default defineFigure({
  name: "game",
  title: { en: "A game that no agreement wins every time", zh: "怎样约定都不能每次都赢的游戏" },
  labels,
  params: {
    ab: answer("甲见到蓝卡", "First player, blue", 1),
    ar: answer("甲见到红卡", "First player, red", 1),
    bb: answer("乙见到蓝卡", "Second player, blue", 1),
    br: answer("乙见到红卡", "Second player, red", 1),
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => describe(st as State<P>, lang),
});
