// Averaging in pairs, again and again, on a scale that keeps the spread the same. Coins,
// dice and lopsided draws all end on one curve; a start with huge values now and then
// never does. The simplest case of what physicists call renormalization.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg } from "bookkit/figures/lib/svg.ts";
import { C } from "bookkit/figures/lib/theme.ts";
import { curve, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { STARTS, bell, left, merged, moments, wild } from "../sim/physics.ts";

const labels = {
  zh: {
    none: "还没有合并，看到的是起点自己的形状。", head: "合并 {k} 次，每 {n} 个数合成一个。", rest: "和钟形曲线的差别，大约还剩起点的 {r}%。",
    wild: "极大的数压过其余所有的数，合并多少次都不会变成钟形。", x: "离中间多远", y: "多常见", now: "合并以后", bell: "钟形曲线",
  },
  en: {
    none: "Nothing is merged yet, and what shows is the shape of the start.", head: "Merged {k} times: every {n} numbers have become one.", rest: "About {r}% of the first difference from the bell curve is left.",
    wild: "A single huge number outweighs all the others, and no amount of merging gives a bell.", x: "distance from the middle", y: "how common", now: "after merging", bell: "bell curve",
  },
};
type P = { start: string; k: number };
const ONCE = { zh: "合并 1 次，每 2 个数合成一个。", en: "Merged once: every 2 numbers have become one." };
function sentences(p: P, lang: Lang): string[] {
  const L = labels[lang];
  const first = p.k === 0 ? L.none : p.k === 1 ? ONCE[lang] : L.head.replace("{k}", String(p.k)).replace("{n}", String(2 ** p.k));
  if (p.start === "wild") return [first, L.wild];
  return p.k === 0 ? [first] : [first, L.rest.replace("{r}", String(Math.round(100 * left(STARTS[p.start as "die"], p.k))))];
}

const LIM = 4;
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], { start, k } = st.p;
  const top = say(sentences(st.p, lang), W);
  const f = frame({ w: W, top: top.bottom + 16, height: W < 480 ? 190 : 220, yDomain: [0, 0.5], xDomain: [-LIM, LIM], xTitle: L.x, yTitle: L.y });
  // Bars that touch, each as wide as the step between two values. Their areas add up to
  // one, so the heights compare with the bell curve and are not chances themselves.
  const bars: string[] = [];
  const bar = (x: number, width: number, h: number) => {
    const a = Math.max(-LIM, x - width / 2), b = Math.min(LIM, x + width / 2);
    if (b > a) bars.push(el("rect", { x: f.x(a), y: f.y(Math.min(0.5, h)), width: f.x(b) - f.x(a), height: f.bottom - f.y(Math.min(0.5, h)), fill: R.mark, opacity: 0.32, stroke: R.mark, "stroke-width": 0.6 }));
  };
  if (start === "wild") {
    for (let i = -20; i < 20; i++) bar((i + 0.5) / 5, 1 / 5, wild((i + 0.5) / 5, k));
  } else {
    const p = merged(STARTS[start as "die"], k), { mean, sd } = moments(p);
    p.forEach((a, x) => bar((x - mean) / sd, 1 / sd, a * sd));
  }
  const xs = Array.from({ length: 121 }, (_, i) => -LIM + (2 * LIM * i) / 120);
  const leg = legend(f.left, f.bottom + 56, W - f.left - 8, [{ kind: "band", color: R.mark, label: L.now, opacity: 0.32 }, { kind: "line", color: C.ink, label: L.bell }]);
  return svg(W, f.bottom + 56 + leg.height, sentences(st.p, lang).join(lang === "zh" ? "" : " "),
    top.svg, frameAxes(f, { xTitle: L.x, yTitle: L.y }), ...bars,
    curve(f, xs, xs.map(bell), { stroke: C.ink, "stroke-width": 2 }), leg.svg);
}

export default defineFigure({
  name: "merge",
  title: { en: "Merging in pairs wipes out the details of the start", zh: "两个两个地合并，起点的细节会消失" },
  labels,
  params: {
    start: {
      kind: "choice", label: { en: "Start from", zh: "起点" }, default: "die",
      options: [
        { value: "die", label: { en: "a die", zh: "骰子" } }, { value: "coin", label: { en: "a coin", zh: "硬币" } },
        { value: "lot", label: { en: "a one-in-ten draw", zh: "十中一的抽签" } }, { value: "wild", label: { en: "rare huge values", zh: "偶尔极大" } },
      ],
    },
    k: { kind: "range", label: { en: "Times merged", zh: "合并的次数" }, min: 0, max: 7, default: 2, step: 1 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentences((st as State<P>).p, lang).join(lang === "zh" ? "" : " "),
});
