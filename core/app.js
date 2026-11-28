/* little-surprises · core/app.js
 * Loads config.js, fills in defaults, applies the theme and the language
 * switcher, then calls each page's render function.
 */
(function (root) {
  "use strict";
  const LS = root.LS;
  const doc = root.document;

  const DEFAULTS = {
    site: {
      title: { zh: "小惊喜", ja: "ちいさなサプライズ", en: "Little Surprises" },
      from: "",
      language: "auto",
      theme: "shokudo",
    },
    order: {
      enabled: true,
      shopName: { zh: "小厨房", ja: "おうち食堂", en: "Little Kitchen" },
      tagline: "",
      stamp: "",
      hours: "",
      currency: "",
      total: "",
      footer: "",
      tabs: [],
      when: [],
    },
    movie: { enabled: true, moods: [], movies: [] },
  };
  const THEMES = ["shokudo", "sakura", "night"];

  function readConfig() {
    const user = root.LS_CONFIG;
    if (!user || typeof user !== "object") {
      console.warn("[little-surprises] config.js is missing or broken. Using defaults.");
      return LS.merge(DEFAULTS, {});
    }
    const cfg = LS.merge(DEFAULTS, user);
    if (!THEMES.includes(cfg.site.theme)) {
      console.warn(`[little-surprises] Unknown theme "${cfg.site.theme}". Use one of: ${THEMES.join(", ")}.`);
      cfg.site.theme = "shokudo";
    }
    return cfg;
  }

  function currentLang(cfg) {
    const fromUrl = new URLSearchParams(root.location.search).get("lang");
    if (LS.LANGS.includes(fromUrl)) {
      LS.storage.set("lang", fromUrl); // remember it for the other pages
      return fromUrl;
    }
    const saved = LS.storage.get("lang", null);
    if (LS.LANGS.includes(saved)) return saved;
    if (LS.LANGS.includes(cfg.site.language)) return cfg.site.language;
    return LS.detectLang(root.navigator.languages || [root.navigator.language]);
  }

  /** Interface text: LS.ui("order.submit", { n: 2 }) */
  function makeUi(lang) {
    return function ui(path, vars) {
      const [group, key] = path.split(".");
      const entry = LS.STRINGS[group] && LS.STRINGS[group][key];
      if (!entry) return path;
      return vars ? LS.format(LS.pick(entry, lang), vars) : LS.pick(entry, lang);
    };
  }

  let toastTimer;
  function toast(text) {
    let el = doc.getElementById("ls-toast");
    if (!el) {
      el = doc.createElement("div");
      el.id = "ls-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      doc.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
  }

  function renderLangSwitch(lang, onChange) {
    const host = doc.getElementById("ls-lang");
    if (!host) return;
    const ui = makeUi(lang);
    host.innerHTML =
      `<label class="lang"><span class="sr-only">${LS.escapeHTML(ui("common.language"))}</span>` +
      `<select aria-label="${LS.escapeHTML(ui("common.language"))}">` +
      LS.LANGS.map(
        (l) =>
          `<option value="${l}"${l === lang ? " selected" : ""}>${LS.escapeHTML(
            LS.pick(LS.STRINGS.common.langName, l),
          )}</option>`,
      ).join("") +
      `</select></label>`;
    host.querySelector("select").addEventListener("change", (e) => {
      LS.storage.set("lang", e.target.value);
      try {
        const url = new URL(root.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", e.target.value);
          root.history.replaceState(null, "", url);
        }
      } catch {
        /* some browsers refuse replaceState on file:// pages */
      }
      onChange(e.target.value);
    });
  }

  /**
   * Start a page. `render(ctx)` is called on load and on every language change.
   * ctx = { cfg, lang, ui, t, esc, toast }
   */
  function start(render) {
    const cfg = readConfig();
    doc.documentElement.dataset.theme = cfg.site.theme;
    function run(lang) {
      doc.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
      const ui = makeUi(lang);
      const t = (v) => LS.pick(v, lang);
      renderLangSwitch(lang, run);
      const foot = doc.getElementById("ls-privacy");
      if (foot) foot.textContent = ui("common.privacy");
      render({ cfg, lang, ui, t, esc: LS.escapeHTML, toast });
    }
    run(currentLang(cfg));
  }

  LS.start = start;
  LS.DEFAULTS = DEFAULTS;
})(window);
