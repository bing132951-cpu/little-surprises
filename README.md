# little-surprises

**Tiny web gifts for your partner. Edit one file, share one link.**

English · [中文](README.zh-CN.md) · [日本語](README.ja.md)

A small toolbox of private, playful pages you can personalize and send to someone you love:

- **Order** — a menu "restaurant" that serves only them. They pick dishes, add a note, and get a receipt to send you. You cook.
- **Movie picker** — choose a mood, draw tonight's movie, rate it afterwards. A shared watch log builds up over time.

More tools (advent calendar, date lottery, memory map…) are planned. Ideas welcome.

| Home                      | Order (日本語)              | Receipt                         | Movie picker (中文)                |
| ------------------------- | --------------------------- | ------------------------------- | ---------------------------------- |
| ![Home](docs/home-zh.jpg) | ![Order](docs/order-ja.jpg) | ![Receipt](docs/receipt-en.jpg) | ![Movie picker](docs/movie-zh.jpg) |

## Why this one

- **One file to edit.** Everything personal lives in `config.js`. You never touch the code.
- **No build, no server, no account.** Plain HTML, CSS and JavaScript. Double-click `index.html` and it works.
- **Private by design.** No network requests, no analytics, no third-party scripts. Orders and ratings stay in the visitor's own browser.
- **Three languages.** Chinese, Japanese and English, switchable on every page. Your own content can be written per language too.
- **Made with AI in mind.** `skill/SKILL.md` teaches Claude, Codex or other coding agents to fill in `config.js` for you.

## Quick start (about 5 minutes, no coding)

1. **Fork** this repository (button at the top right). You need a free GitHub account.
2. In your fork, open **`config.js`**, click the pencil icon, and change the text:
   - `site.title`: the title on the home page;
   - `order.shopName`, `order.tabs`: your restaurant name and dishes;
   - `movie.movies`: movies you'd like to watch together.
     Click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute, your page is live at `https://<your-username>.github.io/little-surprises/`. Send that link.

Want to try it first? Download the ZIP, unzip, and double-click `index.html`.

> **Privacy note:** a GitHub Pages site is public. Anyone with the link can open it. Don't put addresses, phone numbers or anything you wouldn't want strangers to read into `config.js`.

## Customizing `config.js`

Any text can be a plain string or one string per language:

```js
shopName: "Leo's Kitchen",
// or
shopName: { zh: "小李食堂", ja: "レオ食堂", en: "Leo's Kitchen" },
```

Missing languages fall back in this order: current → English → Chinese → Japanese.

| Setting                          | What it does                                                                            |
| -------------------------------- | --------------------------------------------------------------------------------------- |
| `site.language`                  | `"auto"` follows the browser; or force `"zh"`, `"ja"`, `"en"`                           |
| `site.theme`                     | `"shokudo"` (warm diner), `"sakura"` (soft pink), `"night"` (dark)                      |
| `order.tabs`                     | Menu sections, each with `title`, `note`, and `dishes` (`name`, `desc`, optional `tag`) |
| `order.when`                     | Choices for "when do you want it?"                                                      |
| `order.currency`, `order.total`  | The price shown on each dish and the receipt total (try `"One hug"`)                    |
| `movie.moods`                    | Mood buttons: `id`, `emoji`, `label`                                                    |
| `movie.movies`                   | `title`, `year`, `mood` (one of the mood ids), `note`                                   |
| `order.enabled`, `movie.enabled` | Set to `false` to hide a tool                                                           |

If you make a typo or delete a field, the page falls back to a default instead of breaking. A missing `config.js` or an unknown theme name also shows a warning in the browser console.

**Tip for the menu:** write down allergies and food dislikes before you plan it.

## Let an AI agent set it up

If you use Claude Code, Codex or a similar agent, point it at [`skill/SKILL.md`](skill/SKILL.md) and say something like "help me make a little-surprises page for my girlfriend". It will ask about your partner and fill in `config.js`. It writes your words, not generic love notes: you'll still be asked to write the personal messages yourself.

## Development

```bash
npm install
npm run check   # Prettier, ESLint, html-validate, unit tests
```

Project layout:

```
config.js        the only file users edit
core/            shared helpers, translations, theme
tools/order/     the Order tool
tools/movie/     the Movie picker
skill/SKILL.md   instructions for AI agents
tests/           unit tests (node --test)
```

See [CONTRIBUTING.md](CONTRIBUTING.md) to add a tool or a translation.

## License

[MIT](LICENSE). Movie titles in the sample config are used only to name the films; no posters or other copyrighted material are included.
