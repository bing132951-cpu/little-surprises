/* little-surprises · core/util.js
 * Small helpers shared by every tool. No dependencies.
 * Works in the browser (window.LS) and in Node (module.exports) for tests.
 */
(function (root) {
  "use strict";

  const LANGS = ["zh", "ja", "en"];

  /** Escape text before putting it into innerHTML. */
  function escapeHTML(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isPlainObject(v) {
    return v !== null && typeof v === "object" && !Array.isArray(v);
  }

  /** True when v looks like { zh: "...", ja: "...", en: "..." }. */
  function isLocalized(v) {
    return isPlainObject(v) && Object.keys(v).some((k) => LANGS.includes(k));
  }

  /**
   * Pick the text for `lang` from a value that is either a plain string
   * or a { zh, ja, en } object. Fallback: lang → en → zh → ja → any value.
   */
  function pick(value, lang) {
    if (value == null) return "";
    if (!isLocalized(value)) return typeof value === "object" ? "" : String(value);
    const order = [lang, "en", "zh", "ja"];
    for (const l of order) {
      if (typeof value[l] === "string" && value[l] !== "") return value[l];
    }
    const any = Object.values(value).find((v) => typeof v === "string" && v !== "");
    return any || "";
  }

  /**
   * Merge user config over defaults. Objects merge key by key; arrays and
   * plain values from the user replace the default. Missing or wrongly typed
   * user values keep the default, so a broken config never blanks the page.
   */
  function merge(defaults, user) {
    if (user === undefined || user === null) return clone(defaults);
    if (isLocalized(defaults)) {
      // A translatable text accepts a plain string or another { zh, ja, en }.
      if (typeof user === "string") return user;
      return isLocalized(user) ? clone(user) : clone(defaults);
    }
    if (isPlainObject(defaults)) {
      if (!isPlainObject(user)) return clone(defaults);
      if (isLocalized(user)) return clone(user);
      const out = {};
      for (const key of Object.keys(defaults)) out[key] = merge(defaults[key], user[key]);
      for (const key of Object.keys(user)) if (!(key in out)) out[key] = clone(user[key]);
      return out;
    }
    if (Array.isArray(defaults)) return Array.isArray(user) ? clone(user) : clone(defaults);
    if (typeof defaults === "string" && isLocalized(user)) return clone(user);
    if (defaults !== undefined && typeof user !== typeof defaults) return clone(defaults);
    return clone(user);
  }

  function clone(v) {
    if (Array.isArray(v)) return v.map(clone);
    if (isPlainObject(v)) {
      const o = {};
      for (const k of Object.keys(v)) o[k] = clone(v[k]);
      return o;
    }
    return v;
  }

  /** Map browser languages (e.g. ["ja-JP", "en"]) to zh / ja / en. */
  function detectLang(languages) {
    for (const raw of languages || []) {
      const l = String(raw).toLowerCase();
      if (l.startsWith("zh")) return "zh";
      if (l.startsWith("ja")) return "ja";
      if (l.startsWith("en")) return "en";
    }
    return "en";
  }

  /**
   * localStorage that never throws (private mode, file://, quota).
   * When the browser refuses storage, values live in memory for this visit,
   * so ratings and order numbers still work until the page is closed.
   */
  const memory = new Map();
  const storage = {
    get(key, fallback) {
      const k = "ls:" + key;
      try {
        const raw = root.localStorage.getItem(k);
        if (raw != null) return JSON.parse(raw);
      } catch {
        /* fall through to memory */
      }
      return memory.has(k) ? JSON.parse(memory.get(k)) : fallback;
    },
    set(key, value) {
      const k = "ls:" + key;
      const raw = JSON.stringify(value);
      memory.set(k, raw);
      try {
        root.localStorage.setItem(k, raw);
        return true;
      } catch {
        return false;
      }
    },
    remove(key) {
      const k = "ls:" + key;
      memory.delete(k);
      try {
        root.localStorage.removeItem(k);
      } catch {
        /* ignore */
      }
    },
  };

  /** Copy text; falls back to a hidden textarea for older in-app browsers. */
  async function copyText(text) {
    try {
      await root.navigator.clipboard.writeText(text);
      return true;
    } catch {
      try {
        const ta = root.document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        root.document.body.appendChild(ta);
        ta.select();
        const ok = root.document.execCommand("copy");
        ta.remove();
        return ok;
      } catch {
        return false;
      }
    }
  }

  /** Replace {name} placeholders. Values are not escaped here. */
  function format(template, vars) {
    return String(template).replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? vars[k] : m));
  }

  const api = { LANGS, escapeHTML, pick, merge, detectLang, storage, copyText, format, isLocalized };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.LS = Object.assign(root.LS || {}, api);
})(typeof window !== "undefined" ? window : globalThis);
