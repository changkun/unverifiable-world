// Many judges and one source. Each is right equally often; some of the time they all
// repeat the same source. The majority of independent judges closes in on certainty as
// the number grows; the shared part puts a ceiling on it.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { majority, majorityShared } from "../sim/chance.ts";

const labels = {
  zh: {
    head: "每个人单独判断有 {m}% 的机会对。有 {s}% 的时候，所有人听的是同一个来源。", more: "11 个人投票，多数正确的机会是 {a}%；再加多少人，也不会超过 {c}%。",
    x: "投票的人数", y: "多数正确的机会", ind: "各自独立", sha: "部分同源", top: "上限",
  },
  en: {
    head: "Each judge alone is right {m}% of the time. {s}% of the time, all of them follow one source.", more: "The majority of 11 is right {a}% of the time, and no number of judges takes it beyond {c}%.",
    x: "number of judges", y: "chance that the majority is right", ind: "independent", sha: "partly one source", top: "ceiling",
  },
};
type P = { m: number; s: number };
const pc = (v: number) => String(Math.round(v * 100));
const sentences = (p: P, lang: Lang) => {
  const m = p.m / 100, s = p.s / 100, L = labels[lang];
  return [L.head.replace("{m}", String(p.m)).replace("{s}", String(p.s)), L.more.replace("{a}", pc(majorityShared(11, m, s))).replace("{c}", pc(s * m + 1 - s))];
};

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], m = st.p.m / 100, s = st.p.s / 100, cap = s * m + 1 - s;
  const top = say(sentences(st.p, lang), W);
  const pct = (v: number) => `${Math.round(v * 100)}%`;
  const f = frame({ w: W, top: top.bottom + 16, height: W < 480 ? 190 : 220, yDomain: [0.5, 1], xDomain: [1, 101], xTitle: L.x, yTitle: L.y, yFormat: pct });
  const ns = Array.from({ length: 51 }, (_, i) => 1 + 2 * i);
  const leg = legend(f.left, f.bottom + 56, W - f.left - 8, [
    { kind: "line", color: C.ink, label: L.sha }, { kind: "dash", color: C.ink3, label: L.ind }, { kind: "dash", color: R.mark, label: L.top },
  ]);
  return svg(W, f.bottom + 56 + leg.height, sentences(st.p, lang).join(lang === "zh" ? "" : " "),
    top.svg, frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: pct }),
    curve(f, ns, ns.map((n) => majority(n, m)), { stroke: C.ink3, "stroke-width": 1.8, "stroke-dasharray": "5 4" }),
    el("line", { x1: f.left, x2: f.right, y1: f.y(cap), y2: f.y(cap), stroke: R.mark, "stroke-width": 1.5, "stroke-dasharray": "5 4" }),
    curve(f, ns, ns.map((n) => majorityShared(n, m, s)), { stroke: C.ink, "stroke-width": 2.3 }),
    dots(f, [[11, majorityShared(11, m, s)]], { fill: R.mark, r: 5 }),
    s > 0 ? text(f.right - 4, f.y(cap) + 18, pct(cap), { "text-anchor": "end", "font-size": TYPE.title, fill: R.mark, class: "fig-t-strong fig-t-halo" }) : "",
    leg.svg);
}

export default defineFigure({
  name: "shared",
  title: { en: "A shared source puts a ceiling on the majority", zh: "来源相同，人再多也有上限" },
  labels,
  params: {
    m: { kind: "range", label: { en: "One judge is right", zh: "一个人判断对的机会" }, min: 55, max: 90, default: 70, step: 1, unit: { en: "%", zh: "%" } },
    s: { kind: "range", label: { en: "Same source", zh: "听同一个来源的比例" }, min: 0, max: 80, default: 40, step: 5, unit: { en: "%", zh: "%" } },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentences((st as State<P>).p, lang).join(lang === "zh" ? "" : " "),
});
