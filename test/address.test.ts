import test from "node:test";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
import { OPEN_EDITION } from "../src/hooks.ts";

// Where the book's own address sends a reader with these languages and this last choice.
function opens(languages: string[], chosen: string | null = null, userAgent = "Chrome") {
  let to = "";
  runInNewContext(OPEN_EDITION, {
    navigator: { languages, language: languages[0], userAgent },
    localStorage: { getItem: (k: string) => (k === "lang" ? chosen : null) },
    location: { replace: (href: string) => { to = href; } },
  });
  return to;
}

test("the book's address opens the first of the reader's languages that has an edition", () => {
  assert.equal(opens(["en-US", "de-SE", "zh-Hans-SE", "sv-SE"]), "en/index.html");
  assert.equal(opens(["zh-CN", "en"]), "zh/index.html");
  assert.equal(opens(["de", "zh-CN", "en"]), "zh/index.html");
  assert.equal(opens(["de", "sv"]), "en/index.html");
  assert.equal(opens([]), "en/index.html");
});

test("a choice made on changkun.de comes before the browser's languages, and WeChat reads Chinese", () => {
  assert.equal(opens(["en-US"], "zh"), "zh/index.html");
  assert.equal(opens(["zh-CN"], "en"), "en/index.html");
  assert.equal(opens(["en-US"], null, "MicroMessenger/8.0"), "zh/index.html");
});
