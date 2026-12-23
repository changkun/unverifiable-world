// What this book tells bookkit, the engine in a checkout beside this repository
// (../bookkit; its README documents every key). The structure of each edition is
// <lang>/book.yml; this file holds the rest.

import { existsSync } from "node:fs";
import { defineBook } from "bookkit/config.ts";
import { bareAddress, englishRefs, footerAuthor, frameInContents, head, lines, oldAddresses, refNotes } from "./src/hooks.ts";

export default defineBook({
  bookkit: "9ad028e08c7d82760858d69e752e47dc8e9f3622",
  // The Chinese edition is the original; the English one follows it once it exists.
  editions: existsSync(new URL("./en/book.yml", import.meta.url)) ? ["zh", "en"] : ["zh"],
  original: "zh",
  cover: "src/cover.ts",
  css: ["src/styles/book-extra.css"],
  titleNumber: true,
  i18n: {
    en: {
      pagerLabel: (kind: string, num: string, title: string, roman?: string) => {
        if (kind === "part") return `Part ${roman}: ${title}`;
        if (kind === "chapter") return `Chapter ${num}: ${title}`;
        if (kind === "appendix") return `Appendix ${num}: ${title}`;
        return title;
      },
    },
  },
  // Both editions are whole: a page without its English fails the build.
  checks: { status: true, brief: false, translated: true },
  tables: { keep: 8 },
  // Magenta, the ink that sea charts keep for compass roses and warnings.
  theme: {
    accent: "#9a2a6c", "accent-ink": "#7d1f57", "accent-soft": "#f9ecf4",
    dark: { accent: "#e58fc0", "accent-ink": "#efb3d5", "accent-soft": "#371f2d" },
  },
  header: { logo: "src/styles/logo.svg", repo: false },
  footer: {
    // The licence the book has had since its first edition; Creative Commons shows the
    // page in the reader's language.
    license: { name: "CC BY-NC-ND 4.0", url: "https://creativecommons.org/licenses/by-nc-nd/4.0/" },
    author: { name: "欧长坤", url: "https://changkun.de" },
    org: { name: "Latere AI", url: "https://latere.ai", mark: "src/styles/latere-mark.svg" },
    source: false,
  },
  // The cover breaks the Chinese title between its two phrases and the English subtitle
  // after "Acting", as the landing page does.
  ogCss: { zh: '.bc-title { font-size: 0 !important } .bc-title::before { content: "这个无法\\A 验证的世界"; white-space: pre; font-size: 37px }', en: ".bc-sub { max-width: 17ch !important }" },
  hooks: [englishRefs(), footerAuthor({ en: "Changkun Ou" }), refNotes(), lines(), frameInContents(), oldAddresses(), bareAddress(), head({
    zh: "大多数重要的事无法真正验证。先弄清楚缺的是什么，才知道该怎么办。",
    en: "Most things that matter cannot be verified. Knowing what is missing tells you what to do.",
  })],
});
