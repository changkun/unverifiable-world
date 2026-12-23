// A record that shows when it has been changed. Every entry carries a short code computed
// from its own text and the code of the entry before it; change one entry and its code and
// all that follow no longer agree with the copies other people keep.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

const labels = {
  zh: {
    e0: "3 月 2 日　入库 40 箱", e1: "3 月 5 日　出库 12 箱", e2: "3 月 9 日　入库 20 箱", e3: "3 月 12 日　出库 8 箱", e4: "3 月 15 日　盘点 40 箱",
    f1: "3 月 5 日　出库 2 箱", f2: "3 月 9 日　入库 10 箱", f3: "3 月 12 日　出库 18 箱",
    none: "没有人改过：每一条的校验码都和别人手里的副本一致。", hit: "改了第 {n} 条：从这一条起，后面 {m} 条的校验码全部对不上。",
    entry: "记录", mine: "现在的码", kept: "别人留的码",
  },
  en: {
    e0: "2 March, 40 crates in", e1: "5 March, 12 crates out", e2: "9 March, 20 crates in", e3: "12 March, 8 crates out", e4: "15 March, 40 crates counted",
    f1: "5 March, 2 crates out", f2: "9 March, 10 crates in", f3: "12 March, 18 crates out",
    none: "Nothing was changed: every code agrees with the copy others keep.", hit: "Entry {n} was changed: from here on, {m} codes no longer agree.",
    entry: "entry", mine: "code now", kept: "code others kept",
  },
};
type P = { edit: number };
type K = keyof typeof labels.zh;
// A small checksum (FNV-1a), enough to show the idea; real logs use SHA-256.
function code(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, "0").slice(0, 6);
}
function codes(texts: string[]): string[] {
  let prev = "";
  return texts.map((t) => (prev = code(prev + t)));
}
const entries = (lang: Lang, edit: number) => [0, 1, 2, 3, 4].map((i) => labels[lang][(edit === i && i > 0 ? `f${i}` : `e${i}`) as K]);
const sentence = (p: P, lang: Lang) => p.edit === 0 ? labels[lang].none : labels[lang].hit.replace("{n}", String(p.edit + 1)).replace("{m}", String(5 - p.edit));

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], now = entries(lang, st.p.edit), mine = codes(now), kept = codes(entries(lang, 0)), out: string[] = [];
  const top = say([sentence(st.p, lang)], W);
  out.push(top.svg);
  const w = Math.min(W - 8, 600), x0 = (W - w) / 2, c2 = x0 + w - (W < 480 ? 74 : 150), c3 = x0 + w, y0 = top.bottom + 28, rh = 31;
  const head = (x: number, s: string, end = true) => out.push(text(x, y0 - 8, s, { "text-anchor": end ? "end" : "start", "font-size": TYPE.body, fill: C.ink2 }));
  head(x0, L.entry, false); head(c2, L.mine); head(c3, L.kept);
  out.push(el("line", { x1: x0, x2: x0 + w, y1: y0, y2: y0, stroke: C.ink, "stroke-width": 1.4 }));
  now.forEach((s, i) => {
    const y = y0 + 21 + i * rh, ok = mine[i] === kept[i], changed = st.p.edit === i && i > 0;
    out.push(text(x0, y, s, { "font-size": W < 480 ? TYPE.body : TYPE.label, fill: changed ? R.fail : C.ink, class: changed ? "fig-t-strong" : "" }));
    out.push(text(c2, y, mine[i], { "text-anchor": "end", "font-size": TYPE.label, fill: ok ? C.ink : R.fail, class: `fig-t-num${ok ? "" : " fig-t-strong"}`, "font-family": "var(--font-mono)" }));
    out.push(text(c3, y, kept[i], { "text-anchor": "end", "font-size": TYPE.label, fill: C.ink2, class: "fig-t-num", "font-family": "var(--font-mono)" }));
    out.push(el("line", { x1: x0, x2: x0 + w, y1: y + 10, y2: y + 10, stroke: C.grid }));
  });
  return svg(W, y0 + 14 + 5 * rh, sentence(st.p, lang), ...out);
}

export default defineFigure({
  name: "chain",
  title: { en: "A record that shows when it was changed", zh: "改过就会显出来的记录" },
  labels,
  params: {
    edit: {
      kind: "choice", control: "buttons", label: { en: "Change", zh: "改动" }, default: 2,
      options: [
        { value: 0, label: { en: "None", zh: "不改" } }, { value: 1, label: { en: "Entry 2", zh: "第 2 条" } },
        { value: 2, label: { en: "Entry 3", zh: "第 3 条" } }, { value: 3, label: { en: "Entry 4", zh: "第 4 条" } },
      ],
    },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
