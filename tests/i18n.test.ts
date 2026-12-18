import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";
test("page carries EN/PT/ES dictionaries with identical keys and a selector", () => {
  const m = PAGINA.match(/const I18N=(\{.*?\});\nlet lang/s);
  assert.ok(m, "I18N dictionary present");
  const dict = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(dict).sort(), ["en", "es", "pt"]);
  const keys = Object.keys(dict.en).sort();
  assert.deepEqual(Object.keys(dict.pt).sort(), keys);
  assert.deepEqual(Object.keys(dict.es).sort(), keys);
  for (const l of ["en", "pt", "es"]) assert.match(PAGINA, new RegExp(`data-lang="${l}"`));
  assert.match(PAGINA, /localStorage\.getItem\('ara1485-lang'\)\|\|'en'/);
});
test("three READMEs exist and link each other", () => {
  const en = readFileSync("README.md", "utf8"), pt = readFileSync("README.pt-BR.md", "utf8"), es = readFileSync("README.es.md", "utf8");
  assert.match(en, /README\.pt-BR\.md/); assert.match(en, /README\.es\.md/);
  assert.match(pt, /README\.md/); assert.match(es, /README\.md/);
  for (const r of [en, pt, es]) { assert.match(r, /assets\/demo\.gif/); assert.match(r, /127\.0\.0\.1:14850/); }
});
