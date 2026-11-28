// Checks the shipped translations and the sample config stay complete.
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

global.window = global.window || globalThis;
require(path.join(__dirname, "../core/i18n.js"));
require(path.join(__dirname, "../config.js"));
const STRINGS = globalThis.LS.STRINGS;
const CONFIG = globalThis.LS_CONFIG;
const LANGS = ["zh", "ja", "en"];

test("every interface string exists in zh, ja and en", () => {
  for (const [group, entries] of Object.entries(STRINGS)) {
    for (const [key, value] of Object.entries(entries)) {
      for (const lang of LANGS) {
        assert.ok(typeof value[lang] === "string" && value[lang].length, `${group}.${key} is missing ${lang}`);
      }
    }
  }
});

test("placeholders match across languages", () => {
  for (const [group, entries] of Object.entries(STRINGS)) {
    for (const [key, value] of Object.entries(entries)) {
      const vars = LANGS.map((l) => (value[l].match(/\{\w+\}/g) || []).sort().join(","));
      assert.ok(new Set(vars).size === 1, `${group}.${key} uses different placeholders: ${vars.join(" | ")}`);
    }
  }
});

test("sample movies use defined moods and have all three titles", () => {
  const moods = new Set(CONFIG.movie.moods.map((m) => m.id));
  for (const m of CONFIG.movie.movies) {
    assert.ok(moods.has(m.mood), `${m.title.en} has unknown mood ${m.mood}`);
    for (const lang of LANGS) assert.ok(m.title[lang], `${m.title.en} is missing a ${lang} title`);
  }
});

test("sample menu dishes have names and descriptions in three languages", () => {
  for (const tab of CONFIG.order.tabs) {
    for (const d of tab.dishes) {
      for (const lang of LANGS) {
        assert.ok(d.name[lang] && d.desc[lang], `dish ${d.name.en} is missing ${lang}`);
      }
    }
  }
});
