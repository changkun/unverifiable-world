// A question on its way to evidence: six conditions in a row, and where the chosen
// question about the used car is stopped. The reader picks the question; the gates it
// passes are drawn open, the first it fails is closed, and the ones behind it are faint.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

const labels = {
  zh: {
    g0: "说得清", g1: "已发生", g2: "造得出", g3: "看得见", g4: "查得起", g5: "没作假",
    q0: "这辆车好不好？", w0: "「好」还没有说定：省油、安全、保值，还是舒服。",
    q1: "明年变速箱会不会坏？", w1: "明年还没有到，现在没有东西能证明它。",
    q2: "它是不是没有任何毛病？", w2: "可能出毛病的地方列不完，没法一一排除。",
    q3: "它有没有泡过水？", w3: "卖家知道，买家不知道，卖家也没有说。",
    q4: "发动机里面磨损了多少？", w4: "拆开就能量，拆装的花费超过车价。",
    q5: "它真的只开了九万公里吗？", w5: "里程表就在眼前，但是可能被人调过。",
    q6: "车架号和行驶证对得上吗？", w6: "六个条件都满足：两个号码一对就知道，谁来对都一样。",
    stop: "停在「{g}」", pass: "可以验证", evidence: "凭据",
  },
  en: {
    g0: "stated", g1: "past", g2: "obtainable", g3: "visible", g4: "affordable", g5: "honest",
    q0: "Is this a good car?", w0: "What good means is not settled: economy, safety, resale value or comfort.",
    q1: "Will the transmission fail next year?", w1: "Next year has not come, and nothing here can prove it.",
    q2: "Is there nothing wrong with it?", w2: "The places where something could be wrong cannot all be listed.",
    q3: "Was it ever flooded?", w3: "The seller knows, the buyer does not, and the seller has not said.",
    q4: "How worn is the inside of the engine?", w4: "It can be measured once the engine is apart, at more than the car costs.",
    q5: "Has it really done only 90,000 km?", w5: "The odometer is in plain sight, but it may have been turned back.",
    q6: "Does the vehicle number match the papers?", w6: "All six conditions hold: compare two numbers, and anyone gets the same answer.",
    stop: 'Stopped at "{g}"', pass: "Can be verified", evidence: "evidence",
  },
};
type P = { q: number };
type K = keyof typeof labels.zh;
const at = (lang: Lang, k: string) => labels[lang][k as K];

function sentence(p: P, lang: Lang): string[] {
  const head = p.q === 6 ? at(lang, "pass") : at(lang, "stop").replace("{g}", at(lang, `g${p.q}`));
  return [`${at(lang, `q${p.q}`)}${lang === "zh" ? "" : " "}${head}${lang === "zh" ? "。" : "."}`, at(lang, `w${p.q}`)];
}

function render(st: State<P>, lang: Lang): string {
  const W = st.w, p = st.p, out: string[] = [];
  const top = say(sentence(p, lang), W);
  out.push(top.svg);
  const y = top.bottom + 52, left = 14, right = W - 14, step = (right - left) / 7;
  const x = (i: number) => left + step * (i + 0.75);
  const reach = p.q === 6 ? right - 10 : x(p.q);
  out.push(el("line", { x1: left, x2: right - 10, y1: y, y2: y, stroke: C.grid, "stroke-width": 3, "stroke-linecap": "round" }));
  out.push(el("line", { x1: left, x2: reach - (p.q === 6 ? 0 : 7), y1: y, y2: y, stroke: p.q === 6 ? R.pass : C.ink, "stroke-width": 3, "stroke-linecap": "round" }));
  out.push(el("circle", { cx: left, cy: y, r: 5, fill: C.ink }));
  for (let i = 0; i < 6; i++) {
    const closed = i === p.q, past = i < p.q;
    const tone = closed ? R.fail : past ? C.ink : C.ink3;
    if (closed) {
      out.push(el("line", { x1: x(i), x2: x(i), y1: y - 26, y2: y + 26, stroke: tone, "stroke-width": 5, "stroke-linecap": "round" }));
    } else {
      out.push(el("line", { x1: x(i), x2: x(i), y1: y - 26, y2: y - 10, stroke: tone, "stroke-width": 2.4, "stroke-linecap": "round", opacity: past ? 1 : 0.55 }));
      out.push(el("line", { x1: x(i), x2: x(i), y1: y + 10, y2: y + 26, stroke: tone, "stroke-width": 2.4, "stroke-linecap": "round", opacity: past ? 1 : 0.55 }));
    }
    // On a phone the names alternate between two rows.
    const low = W < 520 && i % 2 === 1 ? 17 : 0;
    out.push(text(x(i), y + 44 + low, at(lang, `g${i}`), { "text-anchor": "middle", "font-size": TYPE.label, fill: closed ? R.fail : past ? C.ink : C.ink2, class: closed ? "fig-t-strong" : "" }));
  }
  const done = p.q === 6;
  out.push(el("circle", { cx: right - 6, cy: y, r: 7, fill: done ? R.pass : C.paper, stroke: done ? R.pass : C.ink3, "stroke-width": 1.8 }));
  out.push(text(right, y - 16, at(lang, "evidence"), { "text-anchor": "end", "font-size": TYPE.body, fill: done ? R.pass : C.ink2 }));
  return svg(W, y + (W < 520 ? 70 : 54), describe(st, lang), ...out);
}
const describe = (st: State<P>, lang: Lang) => sentence(st.p, lang).join(lang === "zh" ? "" : " ");

export default defineFigure({
  name: "gates",
  title: { en: "Where a question about the car is stopped", zh: "关于这辆车的问题停在哪一关" },
  labels,
  params: {
    q: {
      kind: "choice", control: "select", label: { en: "Question", zh: "要查的问题" }, default: 3,
      options: [0, 1, 2, 3, 4, 5, 6].map((value) => ({ value, label: { en: labels.en[`q${value}` as K], zh: labels.zh[`q${value}` as K] } })),
    },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => describe(st as State<P>, lang),
});
