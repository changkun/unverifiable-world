// What people said and what happened. Rain forecasts in Chicago to 1976 (points read off
// the plot in Lichtenstein, Fischhoff and Phillips 1982, so approximate), physicians'
// highest confidence that a patient has pneumonia, and general-knowledge answers called
// certain; both of the latter as given in the same review.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { R } from "./lib/roles.ts";

const labels = {
  zh: { x: "说的把握", y: "实际发生的比例", rain: "芝加哥的降雨预报", doc: "医生判断肺炎", sure: "常识题，说「百分之百确定」", line: "说几成就有几成", over: "说高了",
    describe: "横轴是说的把握，纵轴是实际发生的比例。芝加哥预报员的七个点都贴着对角线，略低一点。医生平均说到八成八的病人里，得肺炎的不到两成。说百分之百确定的常识题答案，对的占七成二到八成三。" },
  en: { x: "confidence stated", y: "share that came true", rain: "rain forecasts, Chicago", doc: "physicians, pneumonia", sure: "quiz answers called certain", line: "as often as stated", over: "overconfident",
    describe: "Stated confidence across, the share that came true upward. Seven points for the Chicago forecasters lie along the diagonal, slightly below it. Of the patients physicians were most sure about, 88 percent on average, fewer than one in five had pneumonia. Quiz answers called certain were right 72 to 83 percent of the time." },
};
type P = Record<string, never>;
const RAIN: [number, number][] = [[0.1, 0.085], [0.2, 0.18], [0.5, 0.45], [0.7, 0.665], [0.8, 0.72], [0.9, 0.86], [1, 0.965]];

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], pct = (v: number) => `${Math.round(v * 100)}%`;
  const f = frame({ w: W, top: 14, height: W < 480 ? 250 : 290, yDomain: [0, 1], xDomain: [0, 1.04], xTitle: L.x, yTitle: L.y, yFormat: pct, xFormat: pct });
  const leg = legend(f.left, f.bottom + 56, W - f.left - 8, [
    { kind: "dot", color: C.ink, label: L.rain }, { kind: "dot", color: R.fail, label: L.doc }, { kind: "line", color: R.mark, label: L.sure }, { kind: "dash", color: C.ink3, label: L.line },
  ]);
  return svg(W, f.bottom + 56 + leg.height, L.describe,
    el("path", { d: `M${f.x(0)} ${f.y(0)}L${f.x(1)} ${f.y(1)}L${f.x(1)} ${f.y(0)}Z`, fill: R.fail, opacity: 0.06 }),
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: pct, xFormat: pct }),
    curve(f, [0, 1], [0, 1], { stroke: C.ink3, "stroke-width": 1.5, "stroke-dasharray": "5 4" }),
    text(f.x(0.62), f.y(0.14), L.over, { "font-size": TYPE.label, fill: C.ink2, "text-anchor": "middle" }),
    curve(f, RAIN.map((p) => p[0]), RAIN.map((p) => p[1]), { stroke: C.ink, "stroke-width": 1.2 }),
    dots(f, RAIN, { fill: C.ink, r: 4.5 }),
    dots(f, [[0.88, 0.19]], { fill: R.fail, r: 5.5 }),
    el("line", { x1: f.x(1), x2: f.x(1), y1: f.y(0.72), y2: f.y(0.83), stroke: R.mark, "stroke-width": 5, "stroke-linecap": "round" }),
    leg.svg);
}

export default defineFigure({
  name: "calibration",
  title: { en: "What was said and what happened", zh: "说的把握和实际的比例" },
  labels, params: {},
  render: (st, lang) => render(st as State<P>, lang),
  describe: (_st, lang) => labels[lang].describe,
});
