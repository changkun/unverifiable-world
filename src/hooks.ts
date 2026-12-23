// Where bookkit's build calls into this book (book.config.ts lists these hooks): the
// head tags of pages without a synopsis, the author's name in the English footer, the
// references of the English edition, line breaks, the addresses of the first edition, and
// the book's own address.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { BuildCtx, EditionRender, Hooks } from "bookkit/config.ts";

// The book's name in full, title and subtitle, as an edition punctuates it.
const fullName = (ed: EditionRender) => ed.book.subtitle ? `${ed.book.title}${ed.lang === "zh" ? "：" : ": "}${ed.book.subtitle}` : ed.book.title;

// What a page says about itself in its head tags where the engine's defaults fall short
// for this book. The landing page's title carries the name in full, with the subtitle. A
// page without a synopsis (the landing page, a part's opening) would be described by the
// subtitle alone, so it carries a sentence about the book.
// A browser tab, a search result and a link preview show both.
export function head(sentences: Record<string, string>): Hooks {
  const attr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return {
    html(html, p, ed) {
      if (p.kind === "index") {
        const name = attr(fullName(ed));
        html = html.replace(/<title>[^<]*<\/title>/, `<title>${name}</title>`)
          .replace(/(<meta property="og:title" content=")[^"]*(">)/, (_m, open, close) => open + name + close);
      }
      const s = sentences[ed.lang];
      if (!s || p.meta.synopsis) return html;
      return html.replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*(">)/g, (_m, open, close) => open + attr(s) + close);
    },
  };
}

// The footer's author line takes the name from book.config.ts, which has one
// name for the book. An edition that writes the name differently is given here.
export function footerAuthor(names: Record<string, string>): Hooks {
  return {
    html(html, _p, ed) {
      const name = names[ed.lang];
      if (!name) return html;
      // The author line and the copyright line of the footer both carry the name.
      return html.replace(/<footer class="site-footer[\s\S]*?<\/footer>/, (footer) => footer.split("欧长坤").join(name));
    },
  };
}

// Line breaks that a stylesheet cannot decide (tools/lastline.ts measures the result).
// The stylesheet asks the browser to avoid a short last line; where a browser does not
// do that, or cannot (a narrow table column, a paragraph with mathematics), the page
// itself keeps a block's last characters together:
//   - a heading's anchor stays on the line of the heading's last word;
//   - a short table cell is one line, so a narrow column is never one character wide;
//   - a short cross-reference ("Section 2.4", "第 2.4 节") does not break inside;
//   - a block that ends in a Han character keeps its last two characters on one line,
//     and one that ends in a word of one or two characters keeps it with the word before.
//   - a locator keeps its number ("p. 3", "Theorem 2", "第 3 页", "定理 2");
//   - a closing mark after mathematics stays on the line of the mathematics.
// A Chinese title that wraps breaks after a punctuation mark before it breaks inside a
// phrase: in the contents lists, the page title and the links to the neighbouring pages,
// each phrase between marks is a piece that moves to the next line whole.
export function lines(): Hooks {
  const NBSP = " ";
  const HAN = /[⺀-鿿＀-￯]/;
  const units = (text: string) => { let n = 0; for (const ch of text) n += HAN.test(ch) ? 2 : 1; return n; };
  const plain = (body: string) => body
    .replace(/<span class="katex-mathml">[\s\S]*?<\/span>/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z#0-9]+;/g, "x")
    .trim();
  const BLOCK = "p|li|figcaption|td|th|dd|dt";
  // Where the unbreakable end of a block's last run of text starts: far enough back to
  // hold two letters, digits or symbols, and never inside a word in Latin letters. -1 when
  // the run is too short, or when its end is one such word, which does not break anyway.
  const COUNTED = /[\p{L}\p{N}\p{S}]/u;
  const LATIN = /[A-Za-z0-9\u00c0-\u024f]/;
  const tail = (text: string) => {
    if (text.includes("&")) return -1;
    let n = 0;
    let i = text.length;
    while (i > 0 && n < 2) { i--; if (COUNTED.test(text[i])) n++; }
    if (n < 2) return -1;
    while (i > 0 && LATIN.test(text[i - 1]) && LATIN.test(text[i])) i--;
    const end = text.slice(i);
    if (end.length > 24 || (!HAN.test(end) && !/\s/.test(end.trim()))) return -1;
    return i;
  };
  const NAMED = /\b(pp?\.|§§?|Ch\.|Sections?|Chapters?|Theorems?|Lemmas?|Definitions?|Tables?|Figures?|Parts?|Propositions?|Algorithms?|Steps?|steps?|Appendix|Examples?|Exercises?|Corollary|Equation) (\d|[IVX]+\b)/g;
  const NAMED_ZH = /(定理|引理|推论|命题|定义|算法|表|图|例|习题|练习|步骤|公式|附录) (\d)/g;
  const ORDINAL_ZH = /第 (\d[\d.\-–—]*) (页|节|章|讲|部分|步|卷|版|轮|行|条|期)/g;
  // The end of each rendered formula: a closing mark that follows it is joined to it.
  const WJ = "\u2060";
  const CLOSING = /[，。；：、！？）】」』”’,.;:!?)\]]/;
  const bindMath = (html: string) => {
    let out = "";
    let from = 0;
    for (;;) {
      const start = html.indexOf('<span class="katex">', from);
      if (start < 0) break;
      const tag = /<span\b|<\/span>/g;
      tag.lastIndex = start;
      let depth = 0;
      let end = -1;
      for (let m = tag.exec(html); m; m = tag.exec(html)) {
        depth += m[0] === "</span>" ? -1 : 1;
        if (depth === 0) { end = m.index + m[0].length; break; }
      }
      if (end < 0) break;
      // A short formula and its mark are one unbreakable piece; a long one, which may
      // break between its own parts, only has the mark joined to it.
      let stop = end;
      while (CLOSING.test(html[stop] ?? "")) stop++;
      if (stop === end) { out += html.slice(from, end); from = end; continue; }
      const formula = html.slice(start, end);
      if (plain(formula).length <= 14) out += `${html.slice(from, start)}<span class="nb">${formula}${html.slice(end, stop)}</span>`;
      else out += html.slice(from, end) + WJ + html.slice(end, stop);
      from = stop;
    }
    return out + html.slice(from);
  };
  const care = (html: string) => html
    .replace(NAMED, `$1${NBSP}$2`)
    .replace(NAMED_ZH, `$1${NBSP}$2`)
    .replace(ORDINAL_ZH, `第${NBSP}$1${NBSP}$2`)
    .replace(/ (<a class="anchor")/g, `${NBSP}$1`)
    .replace(/(<a class="xref"[^>]*>)([^<]*)(<\/a>)/g, (m, open, text, close) =>
      units(text) <= 14 && text.includes(" ") ? open + text.replace(/ /g, NBSP) + close : m)
    .replace(/<(td|th)((?:\s[^>]*)?)>((?:(?!<\/?(?:td|th|p|ul|ol|div|table|br)\b)[\s\S])*?)<\/\1>/g, (m, tag, attrs, body) => {
      const text = plain(body);
      if (!text || units(text) > 16) return m;
      const withClass = /\sclass="/.test(attrs) ? attrs.replace(/\sclass="/, ' class="cell-short ') : `${attrs} class="cell-short"`;
      return `<${tag}${withClass}>${body}</${tag}>`;
    })
    .replace(new RegExp(`([^<>]+)(</(?:${BLOCK})>)`, "g"), (m, text: string, close: string) => {
      const at = tail(text);
      return at < 0 ? m : `${text.slice(0, at)}<span class="nb">${text.slice(at)}</span>${close}`;
    });
  const phrases = (text: string) => {
    const parts = text.match(/[^：，、；]+[：，、；]?/g) ?? [];
    return parts.length < 2 ? text : parts.map((p) => `<span class="ph">${p}</span>`).join("");
  };
  const titles = (html: string) => html
    .replace(/(<span class="(?:nav-title|part-ch-title|pager-label|xref-title)">)([^<]+)(<\/span>)/g, (_m, open, text, close) => open + phrases(text) + close)
    .replace(/(<span class="bt-n">[^<]*<\/span><span>)([^<]+)(<\/span>)/g, (_m, open, text, close) => open + phrases(text) + close)
    .replace(/(<h1[^>]*>(?:<span class="chapter-num">[^<]*<\/span>)?)([^<]+)(<\/h1>)/g, (_m, open, text, close) => open + phrases(text) + close);
  // Scripts, styles, code and drawings are left as they are.
  const SKIP = /(<(script|style|pre|svg|code|textarea|math)\b[\s\S]*?<\/\2>)/g;
  return {
    html(html, _p, ed) {
      if (ed.lang === "zh") html = titles(html);
      return bindMath(html.split(SKIP).map((part, i) => (i % 3 === 0 ? care(part) : i % 3 === 1 ? part : "")).join(""));
    },
  };
}

// The landing page's table of contents lists the parts and their chapters; the engine
// leaves out the pages before and after them. The preface stands above the parts and
// the closing pages below them, each under its own title, so the contents show where
// the book begins and where it ends.
export function frameInContents(): Hooks {
  return {
    html(html, page, ed) {
      if (page.kind !== "index") return html;
      const row = (pages: typeof ed.book.front) => pages.length
        ? `<p class="toc-frame">${pages.map((p) => `<a href="@@ROOT@@${p.href}">${ed.titles.get(p.href) ?? ""}</a>`).join("")}</p>`
        : "";
      const before = row(ed.book.front.filter((p) => p.kind !== "index"));
      const after = row(ed.book.back);
      return html.replace(/(<nav class="book-toc"[\s\S]*?<\/nav>)/, `${before}$1${after}`);
    },
  };
}

// The references name some authors and places of publication in Chinese. refs/en.bib holds
// those entries again as an English reader needs them, each under its key with "-en" added,
// and the English edition cites that entry in place of the original.
export function englishRefs(file = "refs/en.bib"): Hooks {
  const keys = new Set(existsSync(file) ? [...readFileSync(file, "utf8").matchAll(/^@\w+\{(.+)-en,$/gm)].map((m) => m[1]) : []);
  return {
    source(src, _page, lang) {
      return lang !== "en" ? src : src.replace(/(?<![\w@])@([A-Za-z0-9_][\w:.+-]*\w)/g, (m, k: string) => (keys.has(k) ? `@${k}-en` : m));
    },
    // The list shortens a long line of authors as "A, and B, et al."; English has no "and" there.
    html(html, _page, ed) {
      return ed.lang !== "en" ? html : html.replace(/, and ([^<>,]+, (?:[^<>,\s]{1,3}\.[\s\u00a0-]*)+), et al\./g, ", $1, et al.");
    },
  };
}

// A work whose entry in refs/ carries `about` (Chinese) or `about-en` gets that paragraph
// under it in the chapter's reference list: what the work shows and why the book uses it.
export function refNotes(): Hooks {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return {
    html(html, page, ed) {
      if (page.kind !== "chapter" && page.kind !== "appendix" && page.kind !== "front") return html;
      return html.replace(/<li id="ref-([^"]+)">([\s\S]*?)<\/li>/g, (m, key: string, body: string) => {
        // The English form of an entry (englishRefs) keeps its note in the original entry.
        const entry = ed.lang === "zh" ? ed.bib.get(key) : ed.bib.get(key.replace(/-en$/, ""));
        const note = entry?.fields[ed.lang === "zh" ? "about" : "about-en"];
        return note ? `<li id="ref-${key}">${body}<p class="ref-about">${esc(note)}</p></li>` : m;
      });
    },
  };
}

// The first version of the book kept its pages at other addresses. Each old address
// forwards to the page that took over its subject, so links and bookmarks still lead
// somewhere; before the English edition exists, its old addresses forward to the Chinese.
const OLD: Record<string, string> = {
  "00-preface": "preface", "ch01-luxury-of-verification": "evidence/01-verified", "ch02-five-faces": "evidence/02-missing",
  "ch03-falsifiable-not-verifiable": "together/13-science", "ch04-temptation-to-flatten": "together/16-doubts",
  "ch05-human-at-the-console": "judging/08-others", "ch06-agent-released": "errors/11-loss",
  "ch07-mathematician-at-the-wall": "rewording/04-equivalent", "ch08-organization-blind-to-itself": "rewording/05-measures",
  "ch09-compress-the-unknown": "judging/07-sampling", "ch10-borrowed-judgment": "judging/08-others",
  "ch11-swap-the-problem": "rewording/05-measures", "ch12-contain-consequences": "errors/11-loss",
  "ch13-eight-levers": "together/16-doubts", "ch14-theorem-or-pattern": "together/16-doubts",
  "ch15-knowledge-without-verification": "together/17-deciding", "99-afterword": "together/17-deciding",
  "changelog": "changelog", "toc": "index",
};

export function oldAddresses(): Hooks {
  const page = (to: string) => `<!doctype html><meta charset="utf-8"><title>…</title><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">${to}</a>\n`;
  return {
    write(ctx: BuildCtx, editions: EditionRender[]) {
      const langs = editions.map((e) => e.lang as string);
      const put = (file: string, to: string) => {
        const at = join(ctx.out, file);
        mkdirSync(dirname(at), { recursive: true });
        writeFileSync(at, page(to));
      };
      for (const [old, now] of Object.entries(OLD)) {
        put(`${old}.html`, `zh/${now}.html`);
        // The English changelog and contents keep the same address in the new edition.
        if (!langs.includes("en")) put(`en/${old}.html`, `../zh/${now}.html`);
        else if (old !== "changelog") put(`en/${old}.html`, `${now}.html`);
      }
      if (!langs.includes("en")) put("en/index.html", "../zh/index.html");
    },
  };
}

// The book's own address opens an edition in the reader's language, chosen as changkun.de's
// books page and blog choose theirs: the last choice made there (`lang` in localStorage),
// then the first of the browser's languages that is English or Chinese, then English.
// WeChat's browser gets Chinese. Without scripts, it opens the original, as the engine's
// page does.
export const OPEN_EDITION = `(function () {
  var l = null;
  try { l = localStorage.getItem("lang"); } catch (e) {}
  if (l !== "zh" && l !== "en") {
    var first = (navigator.languages || [navigator.language || ""]).filter(function (s) { return /^(zh|en)\\b/i.test(s); })[0] || "en";
    l = /MicroMessenger/i.test(navigator.userAgent) || /^zh/i.test(first) ? "zh" : "en";
  }
  location.replace(l + "/index.html");
})();`;

export function bareAddress(): Hooks {
  return {
    write(ctx: BuildCtx, editions: EditionRender[]) {
      const title = (lang: string) => editions.find((e) => e.lang === lang)?.book.title;
      const zh = title("zh");
      const en = title("en");
      if (!zh || !en) return;
      // The engine's checks pass over a page that has this refresh near its start.
      writeFileSync(join(ctx.out, "index.html"), `<!doctype html><meta charset="utf-8"><title>${zh} · ${en}</title><noscript><meta http-equiv="refresh" content="0; url=zh/index.html"></noscript>
<script>${OPEN_EDITION}</script>
<link rel="alternate" hreflang="zh" href="zh/index.html"><link rel="alternate" hreflang="en" href="en/index.html">
<p><a href="zh/index.html" lang="zh">${zh}</a></p><p><a href="en/index.html" lang="en">${en}</a></p>
`);
    },
  };
}
