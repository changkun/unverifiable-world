// Double entry: every payment is written twice, once on each side, so the two columns
// must add up to the same. The reader puts one mistake into the books and sees whether
// the totals give it away. The entries are made up.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

const labels = {
  zh: {
    debit: "借方", credit: "贷方", total: "合计", cash: "现金", cloth: "布匹", wool: "羊毛", sales: "售布收入", rent: "租金",
    none: "没有写错：两边合计都是 {a}。", typo: "一边写错一位数：合计 {a} 对 {b}，差了 {d}，账自己显出来。",
    skip: "漏记一整笔：两边同时少，合计都是 {a}，账是平的，错误看不见。", swap: "记进了错的账户：两边合计仍是 {a}，账是平的，错误看不见。",
  },
  en: {
    debit: "Debit", credit: "Credit", total: "Total", cash: "Cash", cloth: "Cloth", wool: "Wool", sales: "Cloth sales", rent: "Rent",
    none: "No mistake: both sides add up to {a}.", typo: "One digit wrong on one side: {a} against {b}, a difference of {d}. The books show it by themselves.",
    skip: "One sale left out: both sides are short by the same amount, the totals are both {a}, and the mistake is invisible.", swap: "Written to the wrong account: both sides still add up to {a}, and the mistake is invisible.",
  },
};
type Err = "none" | "typo" | "skip" | "swap";
type P = { err: Err };
type Row = { d: "cash" | "cloth" | "wool" | "rent"; dv: number; c: "cash" | "sales"; cv: number; mark?: "d" | "row" };

function rows(err: Err): Row[] {
  const r: Row[] = [
    { d: "cloth", dv: 120, c: "cash", cv: 120 },
    { d: "cash", dv: 180, c: "sales", cv: 180 },
    { d: "rent", dv: 30, c: "cash", cv: 30 },
    { d: "cash", dv: 95, c: "sales", cv: 95 },
  ];
  if (err === "typo") { r[1] = { ...r[1], dv: 130, mark: "d" }; }
  if (err === "skip") { r[3] = { ...r[3], mark: "row" }; }
  if (err === "swap") { r[0] = { ...r[0], d: "wool", mark: "d" }; }
  return r;
}
const sums = (err: Err) => {
  const r = rows(err).filter((x) => x.mark !== "row");
  return { a: r.reduce((s, x) => s + x.dv, 0), b: r.reduce((s, x) => s + x.cv, 0) };
};
const describe = (st: State<P>, lang: Lang) => {
  const s = sums(st.p.err);
  return labels[lang][st.p.err].replace("{a}", String(s.a)).replace("{b}", String(s.b)).replace("{d}", String(Math.abs(s.a - s.b)));
};

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], err = st.p.err, s = sums(err), out: string[] = [];
  const top = say([describe(st, lang)], W);
  out.push(top.svg);
  const w = Math.min(W - 8, 520), x0 = (W - w) / 2, mid = x0 + w / 2, pad = 16, rh = 30, y0 = top.bottom + 14;
  const cell = (x: number, y: number, name: string, v: number | string, tone: string, strong = false, struck = false) => {
    const half = w / 2 - pad;
    out.push(text(x, y, name, { "font-size": TYPE.label, fill: tone, class: strong ? "fig-t-strong" : "" }));
    out.push(text(x + half - (x < mid ? 0 : 0), y, v, { "font-size": TYPE.label, "text-anchor": "end", fill: tone, class: `fig-t-num${strong ? " fig-t-strong" : ""}` }));
    if (struck) out.push(el("line", { x1: x, x2: x + half, y1: y - 4, y2: y - 4, stroke: tone, "stroke-width": 1.3 }));
  };
  const lx = x0, rx = mid + pad;
  cell(lx, y0 + 16, L.debit, "", C.ink2); cell(rx, y0 + 16, L.credit, "", C.ink2);
  out.push(el("line", { x1: x0, x2: x0 + w, y1: y0 + 25, y2: y0 + 25, stroke: C.ink, "stroke-width": 1.4 }));
  rows(err).forEach((r, i) => {
    const y = y0 + 46 + i * rh, gone = r.mark === "row";
    cell(lx, y, L[r.d], r.dv, gone ? C.ink3 : r.mark === "d" ? R.fail : C.ink, r.mark === "d", gone);
    cell(rx, y, L[r.c], r.cv, gone ? C.ink3 : C.ink, false, gone);
    out.push(el("line", { x1: x0, x2: x0 + w, y1: y + 10, y2: y + 10, stroke: C.grid }));
  });
  const yb = y0 + 46 + 4 * rh, ok = s.a === s.b;
  out.push(el("line", { x1: mid, x2: mid, y1: y0 + 4, y2: yb + 12, stroke: C.rule }));
  cell(lx, yb + 2, L.total, s.a, ok ? C.ink : R.fail, true); cell(rx, yb + 2, L.total, s.b, ok ? C.ink : R.fail, true);
  return svg(W, yb + 18, describe(st, lang), ...out);
}

export default defineFigure({
  name: "ledger",
  title: { en: "What double entry catches and what it does not", zh: "复式记账查得出什么，查不出什么" },
  labels,
  params: {
    err: {
      kind: "choice", control: "buttons", label: { en: "Mistake", zh: "错误" }, default: "typo",
      options: [
        { value: "none", label: { en: "None", zh: "没有" } }, { value: "typo", label: { en: "Wrong digit", zh: "写错数字" } },
        { value: "skip", label: { en: "Left out", zh: "漏记一笔" } }, { value: "swap", label: { en: "Wrong account", zh: "记错账户" } },
      ],
    },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => describe(st as State<P>, lang),
});
