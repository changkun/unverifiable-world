// Finding the factors of a number against checking them: trial division has to try every
// candidate up to the smaller factor, a check is one multiplication. Steps are drawn on a
// logarithmic scale, with how long a person at one step a second would need.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

const CASES: { n: bigint; p: bigint; q: bigint }[] = [
  { n: 8051n, p: 83n, q: 97n },
  { n: 8388607n, p: 47n, q: 178481n }, // 2^23 - 1
  { n: 4294967297n, p: 641n, q: 6700417n }, // Euler, 2^32 + 1
  { n: 10967535067n, p: 104723n, q: 104729n },
  { n: 147573952589676412927n, p: 193707721n, q: 761838257287n }, // Cole, 2^67 - 1
];
const labels = {
  zh: { find: "找", check: "查", steps: "{n} 次试除", one: "1 次乘法", head: "{n} = {p} × {q}", more: "从 2 开始一个一个试，要试 {s} 次才碰到 {p}。每秒试一次，要用{t}。",
    sec: "{v} 秒", min: "{v} 分钟", hour: "{v} 小时", year: "{v} 年", x: "步数（每一格多十倍）" },
  en: { find: "find", check: "check", steps: "{n} trial divisions", one: "1 multiplication", head: "{n} = {p} × {q}", more: "Trying 2, 3, 4 and so on reaches {p} after {s} tries. At one a second that takes {t}.",
    sec: "{v} seconds", min: "{v} minutes", hour: "{v} hours", year: "{v} years", x: "steps (each mark is ten times more)" },
};
type P = { k: number };
const fmt = (v: bigint | number) => v.toLocaleString("en-US");
function time(s: number, lang: Lang): string {
  const L = labels[lang];
  if (s < 90) return L.sec.replace("{v}", String(s));
  if (s < 5400) return L.min.replace("{v}", String(Math.round(s / 60)));
  if (s < 86400 * 300) return L.hour.replace("{v}", String(Math.round(s / 3600)));
  return L.year.replace("{v}", (s / 31557600).toFixed(1));
}
const sentences = (p: P, lang: Lang) => {
  const c = CASES[p.k], s = Number(c.p) - 1, L = labels[lang];
  const fill = (t: string) => t.replace("{n}", fmt(c.n)).replaceAll("{p}", fmt(c.p)).replace("{q}", fmt(c.q)).replace("{s}", fmt(s)).replace("{t}", (lang === "zh" ? " " : "") + time(s, lang));
  return [fill(L.head), fill(L.more)];
};

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], s = Number(CASES[st.p.k].p) - 1, out: string[] = [];
  const top = say(sentences(st.p, lang), W);
  out.push(top.svg);
  const left = lang === "zh" ? 34 : 50, right = W - 14, y0 = top.bottom + 16, x = (v: number) => left + ((right - left) * Math.log10(v)) / 9;
  for (let e = 0; e <= 9; e++) out.push(el("line", { x1: x(10 ** e), x2: x(10 ** e), y1: y0, y2: y0 + 82, stroke: C.grid }));
  const bar = (y: number, v: number, name: string, note: string, tone: string) => {
    out.push(text(left - 10, y + 15, name, { "text-anchor": "end", "font-size": TYPE.label, class: "fig-t-strong" }));
    out.push(el("rect", { x: left, y, width: Math.max(4, x(v) - left), height: 21, rx: 3, fill: tone }));
    const inside = x(v) - left > (right - left) * 0.6;
    out.push(text(inside ? x(v) - 8 : Math.max(left + 4, x(v)) + 8, y + 15, note, { "text-anchor": inside ? "end" : "start", "font-size": TYPE.label, fill: inside ? C.paper : C.ink, class: inside ? "" : "fig-t-halo" }));
  };
  bar(y0 + 10, s, L.find, L.steps.replace("{n}", fmt(s)), C.c1);
  bar(y0 + 46, 1, L.check, L.one, R.pass);
  for (const e of W < 480 ? [0, 3, 6, 9] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) out.push(text(x(10 ** e), y0 + 98, e < 5 ? fmt(10 ** e) : `10${"⁰¹²³⁴⁵⁶⁷⁸⁹"[e]}`, { "text-anchor": e === 9 ? "end" : "middle", "font-size": TYPE.small, class: "fig-t-muted fig-t-num" }));
  out.push(text((left + right) / 2, y0 + 117, L.x, { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink2 }));
  return svg(W, y0 + 125, sentences(st.p, lang).join(lang === "zh" ? "。" : ". "), ...out);
}

export default defineFigure({
  name: "findcheck",
  title: { en: "Finding factors and checking them", zh: "找因数和核对因数" },
  labels,
  params: {
    k: { kind: "choice", control: "select", label: { en: "Number", zh: "要分解的数" }, default: 4,
      options: CASES.map((c, value) => ({ value, label: { en: fmt(c.n), zh: fmt(c.n) } })) },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentences((st as State<P>).p, lang).join(lang === "zh" ? "。" : ". "),
});
