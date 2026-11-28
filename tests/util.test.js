const test = require("node:test");
const assert = require("node:assert/strict");
const util = require("../core/util.js");

test("escapeHTML escapes all five special characters", () => {
  assert.equal(util.escapeHTML(`<b>&"'`), "&lt;b&gt;&amp;&quot;&#39;");
  assert.equal(util.escapeHTML(null), "");
  assert.equal(util.escapeHTML(3), "3");
});

test("pick falls back current → en → zh → ja → any", () => {
  const v = { zh: "你好", ja: "こんにちは", en: "Hello" };
  assert.equal(util.pick(v, "ja"), "こんにちは");
  assert.equal(util.pick({ zh: "你好", en: "Hello" }, "ja"), "Hello");
  assert.equal(util.pick({ zh: "你好", ja: "こんにちは" }, "en"), "你好");
  assert.equal(util.pick({ ja: "こんにちは" }, "en"), "こんにちは");
  assert.equal(util.pick({ ja: "", zh: "", en: "" }, "en"), "");
  assert.equal(util.pick("plain", "ja"), "plain");
  assert.equal(util.pick(undefined, "en"), "");
});

test("merge keeps defaults for missing or wrongly typed values", () => {
  const defaults = { site: { title: "T", theme: "shokudo" }, order: { tabs: [], enabled: true } };
  const out = util.merge(defaults, { site: { theme: 5 }, order: { tabs: "oops", enabled: false } });
  assert.equal(out.site.title, "T");
  assert.equal(out.site.theme, "shokudo");
  assert.deepEqual(out.order.tabs, []);
  assert.equal(out.order.enabled, false);
});

test("merge accepts localized objects where defaults are strings", () => {
  const out = util.merge({ title: "T" }, { title: { zh: "标题", en: "Title" } });
  assert.deepEqual(out.title, { zh: "标题", en: "Title" });
});

test("merge does not mutate inputs", () => {
  const defaults = { a: { b: [1] } };
  const out = util.merge(defaults, {});
  out.a.b.push(2);
  assert.deepEqual(defaults.a.b, [1]);
});

test("detectLang maps browser languages", () => {
  assert.equal(util.detectLang(["ja-JP", "en"]), "ja");
  assert.equal(util.detectLang(["zh-TW"]), "zh");
  assert.equal(util.detectLang(["fr-FR", "en-US"]), "en");
  assert.equal(util.detectLang([]), "en");
});

test("format fills placeholders", () => {
  assert.equal(util.format("Place order ({n})", { n: 2 }), "Place order (2)");
  assert.equal(util.format("{x}", {}), "{x}");
});

test("merge keeps plain strings for translatable defaults", () => {
  const defaults = { title: { zh: "默认", ja: "既定", en: "Default" } };
  assert.equal(util.merge(defaults, { title: "Leo's Kitchen" }).title, "Leo's Kitchen");
  assert.deepEqual(util.merge(defaults, { title: { en: "Mine" } }).title, { en: "Mine" });
  assert.deepEqual(util.merge(defaults, { title: 42 }).title, defaults.title);
  assert.deepEqual(util.merge(defaults, {}).title, defaults.title);
});

function withLocalStorage(value, fn) {
  const desc = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, get: () => value });
  try {
    fn();
  } finally {
    if (desc) Object.defineProperty(globalThis, "localStorage", desc);
    else delete globalThis.localStorage;
  }
}

test("storage falls back to memory when localStorage throws", () => {
  const broken = {
    getItem() {
      throw new Error("SecurityError");
    },
    setItem() {
      throw new Error("SecurityError");
    },
    removeItem() {
      throw new Error("SecurityError");
    },
  };
  withLocalStorage(broken, () => {
    assert.deepEqual(util.storage.get("t1", {}), {});
    assert.equal(util.storage.set("t1", { a: 1 }), false);
    assert.deepEqual(util.storage.get("t1", {}), { a: 1 });
    util.storage.remove("t1");
    assert.deepEqual(util.storage.get("t1", "gone"), "gone");
  });
});

test("storage uses localStorage when it works", () => {
  const store = new Map();
  const ok = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };
  withLocalStorage(ok, () => {
    assert.equal(util.storage.set("t2", [1, 2]), true);
    assert.equal(store.get("ls:t2"), "[1,2]");
    assert.deepEqual(util.storage.get("t2", null), [1, 2]);
  });
});
