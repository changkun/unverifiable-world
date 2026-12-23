// When to act, when to ask, when to stop: two lines on the scale of confidence, placed by
// what a question, a wrong go-ahead and a wrong refusal cost (Chow's rule, as used for an
// AI agent's actions in the author's paper).

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { thresholds } from "../sim/chance.ts";

const labels = {
  zh: {
    three: "把握高于 {a}% 就做，低于 {s}% 就停，中间先问人。", two: "问一次太贵，省下的抵不过花掉的，中间那段消失：把握高于 {a}% 就做，否则停。",
    stop: "停", ask: "先问", act: "做", x: "认为这件事没有问题的把握",
  },
  en: {
    three: "Act when at least {a}% sure, stop below {s}%, and ask in between.", two: "Asking costs more than it can save, and the middle disappears: act when at least {a}% sure, otherwise stop.",
    stop: "stop", ask: "ask", act: "act", x: "how sure one is that nothing is wrong",
  },
};
type P = { ask: number; harm: number; loss: number };
const pct = (v: number) => String(Math.round(v * 100));
const sentence = (p: P, lang: Lang) => {
  const t = thresholds(p.ask, p.harm, p.loss);
  return (t.asks ? labels[lang].three : labels[lang].two).replace("{a}", pct(t.act)).replace("{s}", pct(t.stop));
};

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], t = thresholds(st.p.ask, st.p.harm, st.p.loss), out: string[] = [];
  const top = say([sentence(st.p, lang)], W);
  out.push(top.svg);
  const left = 12, right = W - 12, x = (v: number) => left + (right - left) * v, y = top.bottom + 28, h = 54;
  const zone = (a: number, b: number, tone: string, name: string) => {
    if (b - a < 1e-6) return;
    out.push(el("rect", { x: x(a), y, width: x(b) - x(a), height: h, fill: tone, opacity: 0.2 }));
    out.push(el("line", { x1: x(a), x2: x(b), y1: y + h, y2: y + h, stroke: tone, "stroke-width": 3 }));
    if (x(b) - x(a) > 30) out.push(text((x(a) + x(b)) / 2, y + h / 2 + 5, name, { "text-anchor": "middle", "font-size": TYPE.title, fill: C.ink, class: "fig-t-strong" }));
  };
  zone(0, t.stop, R.fail, L.stop); zone(t.stop, t.act, C.c4, L.ask); zone(t.act, 1, R.pass, L.act);
  for (const v of t.asks ? [t.stop, t.act] : [t.act]) {
    out.push(el("line", { x1: x(v), x2: x(v), y1: y - 6, y2: y + h + 5, stroke: C.ink, "stroke-width": 1.8 }));
    out.push(text(Math.min(right - 12, Math.max(left + 12, x(v))), y - 11, `${pct(v)}%`, { "text-anchor": "middle", "font-size": TYPE.label, fill: C.ink, class: "fig-t-strong fig-t-num" }));
  }
  [0, 25, 50, 75, 100].forEach((v) => out.push(text(x(v / 100), y + h + 21, `${v}%`, { "text-anchor": v === 0 ? "start" : v === 100 ? "end" : "middle", "font-size": TYPE.small, class: "fig-t-muted fig-t-num" })));
  out.push(text(W / 2, y + h + 40, L.x, { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink2 }));
  return svg(W, y + h + 48, sentence(st.p, lang), ...out);
}

export default defineFigure({
  name: "thresholds",
  title: { en: "Act, ask or stop: the lines follow the costs", zh: "做、问、停：界线由代价决定" },
  labels,
  params: {
    ask: { kind: "range", label: { en: "Cost of asking", zh: "问一次的代价" }, min: 1, max: 10, default: 1, step: 1 },
    harm: { kind: "range", label: { en: "Cost of wrongly acting", zh: "做错的代价" }, min: 2, max: 100, default: 20, step: 1 },
    loss: { kind: "range", label: { en: "Cost of wrongly stopping", zh: "错停的代价" }, min: 2, max: 100, default: 5, step: 1 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
