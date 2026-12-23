// A figure's sentence: the text above a plot that states what the current settings give.
// It wraps to the figure's width, and the first line is set strong.

import { text, wrapText } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";

// Wrapped lines, narrowed a little when the last one would hold only two or three characters.
function lines(s: string, w: number): string[] {
  let best = wrapText(s, w, TYPE.label);
  const count = best.length;
  for (let k = 1; count > 1 && k <= 12 && best[best.length - 1].trim().length < 7; k++) {
    const next = wrapText(s, w * (1 - 0.02 * k), TYPE.label);
    if (next.length > count) break;
    best = next;
  }
  return best;
}

export function say(sentences: string[], w: number, y0 = 16): { svg: string; bottom: number } {
  const out: string[] = [];
  let y = y0;
  sentences.filter(Boolean).forEach((s, i) => {
    for (const ln of lines(s, w - 8)) {
      out.push(text(4, y, ln, { "font-size": TYPE.label, fill: i ? C.ink2 : C.ink, class: i ? "" : "fig-t-strong" }));
      y += 19;
    }
  });
  return { svg: out.join(""), bottom: y - 10 };
}
