---
name: little-surprises
description: Help someone personalize the little-surprises toolbox (an order-from-me menu and a movie picker) for their partner by filling in config.js. Use when a user wants to make a small web gift, surprise page, "order menu" or movie night picker for a girlfriend, boyfriend or partner with this repository.
---

# little-surprises: personalize config.js

You are helping the user turn this repository into a gift for their partner. The only file you edit is `config.js` at the repository root. Do not change code in `core/` or `tools/` unless the user asks.

## 1. Ask first, in one message

Ask these together, and say the user can skip any:

1. Which language(s) does the partner read? (`zh`, `ja`, `en`; one or several)
2. Foods they love, and **allergies or foods they won't eat**.
3. Three to eight dishes the user can actually cook (or wants to learn).
4. Movie genres the partner likes, and any films they've already seen or want to see.
5. A name for the "restaurant" and the user's own name or nickname (optional).
6. Theme: warm diner (`shokudo`), soft pink (`sakura`) or dark (`night`).

Do not ask for or write the partner's full name, address, phone number or other identifying details: the page may be public on GitHub Pages. Say this once.

## 2. Fill in config.js

- Keep the existing structure and comments. Change values only.
- Write every user-facing text as `{ zh, ja, en }` with only the languages from question 1.
- **Menu:** use only dishes the user said they can make. Never include an ingredient on the allergy or dislike list; if a typical recipe for a dish contains it, rename or describe the version without it, or leave the dish out and say why.
- **Movies:** use only real films. Use each film's official or widely used title in each language; if you are not sure of a localized title, use the original title and tell the user which ones to check. Put each film under one of the `movie.moods` ids. Keep notes to one spoiler-free line.
- **Personal messages** (tagline, footer, total): offer two or three light options in the user's voice and let the user choose or rewrite. Do not write long love letters for them.
- Turn off a tool with `enabled: false` if the user doesn't want it.

## 3. Check before you finish

- `config.js` is valid JavaScript (run `node -e "global.window={};require('./config.js')"`).
- Search the file for every allergy and dislike from question 1; there must be no match.
- If `npm` is available, run `npm run check`.
- Open `index.html` (or `python3 -m http.server` and visit it) in each chosen language, and click through: order a dish and see the receipt; draw a movie and rate it.

## 4. Tell the user

Say what you filled in, which titles or dishes they should double-check, and how to publish:
fork → edit `config.js` → Settings → Pages → Deploy from a branch (`main`, `/ (root)`). Remind them the Pages link is public.
