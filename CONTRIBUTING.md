# Contributing

Thanks for helping! Issues and pull requests are welcome in Chinese, Japanese or English.

## Ground rules

- **No build step.** Plain HTML, CSS and JavaScript loaded with classic `<script>` tags, so the site still works when opened from disk (`file://`). No ES modules, no bundlers, no frameworks.
- **No network.** No CDNs, fonts, analytics or third-party scripts. Everything ships in the repository.
- **Content lives in `config.js`.** Code reads it through `LS.start(ctx)`; never hard-code names, menus or messages.
- **Escape everything you render.** Use `ctx.esc()` (`LS.escapeHTML`) for any text that goes into `innerHTML`, including config values.
- **Use `LS.storage`**, not `localStorage` directly. It never throws.
- **Every interface string in three languages** in `core/i18n.js`.

## Run the checks

```bash
npm install
npm run check
```

This runs Prettier, ESLint, html-validate and the unit tests. CI runs the same command.

To preview with a local server: `python3 -m http.server` in the repository folder, then open `http://localhost:8000/`.

## Adding a tool

1. Create `tools/<name>/index.html`, `<name>.js` and (optionally) `<name>.css`. Copy the script tags from an existing tool.
2. In `<name>.js`, call `LS.start((ctx) => { ... })`. The callback runs on load and again on every language change, so make it safe to call twice (attach event listeners once).
3. Add defaults for your tool's settings to `DEFAULTS` in `core/app.js`, and sample content to `config.js` with comments.
4. Add `<name>.toolName` and `<name>.toolDesc` (and any other strings) to `core/i18n.js`.
5. Add the tool to the list in `index.html`.
6. Update the three READMEs and add a screenshot to `docs/`.

## Adding a language

Add the language code to `LANGS` in `core/util.js`, add it to `detectLang`, and add a value for every entry in `core/i18n.js`. Tests in `tests/` show the expected fallback behavior.
