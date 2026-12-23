// The same fault, released to everyone at once or in four steps. The area is what users
// lose before someone notices.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, g, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { exposed } from "../sim/chance.ts";

const STAGES = [1, 10, 50, 100], HOURS = 24, SPAN = 96;
const labels = {
  zh: {
    head: "错误在第 {h} 小时被发现：一次放开损失 100 份，分步放开损失 {r} 份。", all: "一次放开", step: "分四步放开", x: "上线后的小时数", found: "发现", users: "用户",
  },
  en: {
    head: "The fault is noticed after {h} hours: released to everyone, it costs 100 units; released in steps, it costs {r}.", all: "to everyone at once", step: "in four steps", x: "hours after the release", found: "noticed", users: "users",
  },
};
type P = { find: number };
const share = (h: number) => (100 * exposed(STAGES, HOURS, h)) / exposed([100], HOURS, h);
const sentences = (p: P, lang: Lang) => {
  const s = share(p.find);
  return [labels[lang].head.replace("{h}", String(p.find)).replace("{r}", s < 10 ? s.toFixed(1).replace(/\.0$/, "") : String(Math.round(s)))];
};

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], find = st.p.find, out: string[] = [];
  const top = say(sentences(st.p, lang), W);
  out.push(top.svg);
  const wide = W >= 560, gap = 34, pw = wide ? (W - gap) / 2 : W, ph = 112;
  const panel = (ox: number, oy: number, stages: number[], hours: number, name: string) => {
    const left = ox + 40, right = ox + pw - 8, x = (h: number) => left + ((right - left) * h) / SPAN, y = (u: number) => oy + 24 + ph * (1 - u / 100);
    let d = `M${x(0)} ${y(0)}`, lost = `M${x(0)} ${y(0)}`;
    stages.forEach((u, i) => {
      const a = i * hours, b = i === stages.length - 1 ? SPAN : (i + 1) * hours;
      d += `L${x(a)} ${y(u)}L${x(b)} ${y(u)}`;
      if (a < find) lost += `L${x(a)} ${y(u)}L${x(Math.min(b, find))} ${y(u)}`;
    });
    out.push(text(left, oy + 13, name, { "font-size": TYPE.label, fill: C.ink, class: "fig-t-strong" }));
    out.push(g({},
      ...[0, 50, 100].map((u) => el("line", { x1: left, x2: right, y1: y(u), y2: y(u), stroke: u ? C.grid : C.rule })),
      ...[0, 50, 100].map((u) => text(left - 6, y(u) + 4, `${u}%`, { "text-anchor": "end", "font-size": TYPE.small, class: "fig-t-muted fig-t-num" })),
      ...[0, 24, 48, 72, 96].map((h) => text(x(h), y(0) + 17, h, { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-muted fig-t-num" })),
      el("path", { d: `${lost}L${x(find)} ${y(0)}Z`, fill: R.fail, opacity: 0.24 }),
      el("path", { d, fill: "none", stroke: C.ink, "stroke-width": 1.8, "stroke-linejoin": "round" }),
      el("line", { x1: x(find), x2: x(find), y1: y(100) - 6, y2: y(0) + 3, stroke: R.mark, "stroke-width": 1.7, "stroke-dasharray": "5 4" }),
      text(x(find) + (find > 60 ? -6 : 6), y(100) + 14, L.found, { "text-anchor": find > 60 ? "end" : "start", "font-size": TYPE.body, fill: R.mark, class: "fig-t-halo" }),
      text((left + right) / 2, y(0) + 35, L.x, { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink2 }),
    ));
  };
  const y0 = top.bottom + 14, full = ph + 66;
  panel(0, y0, [100], SPAN, L.all);
  panel(wide ? pw + gap : 0, wide ? y0 : y0 + full + 6, STAGES, HOURS, L.step);
  return svg(W, y0 + (wide ? full : 2 * full + 6), sentences(st.p, lang).join(lang === "zh" ? "" : " "), ...out);
}

export default defineFigure({
  name: "rollout",
  title: { en: "One fault, two ways of releasing it", zh: "同一个错误，两种上线方式" },
  labels,
  params: { find: { kind: "range", label: { en: "Hours until noticed", zh: "多久才发现" }, min: 2, max: 96, default: 20, step: 2, unit: { en: " h", zh: " 小时" } } },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentences((st as State<P>).p, lang).join(lang === "zh" ? "" : " "),
});
