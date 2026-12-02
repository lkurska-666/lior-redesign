# Lior redesign — assets for development

Everything here is ready to copy into the app.

## Fonts — `fonts/`
- **JetBrains Mono 2.304** (official release, [github.com/JetBrains/JetBrainsMono](https://github.com/JetBrains/JetBrainsMono)), SIL Open Font License 1.1 — `OFL.txt`.
- `JetBrainsMono-Regular.woff2` (400), `JetBrainsMono-SemiBold.woff2` (600), `JetBrainsMono-Bold.woff2` (700).
- `fonts.css` — the `@font-face` rules and the `--font` stack. Include it once, keep the `.woff2` files next to it.

| Text style (Figma) | Weight | Size / line height | Notes |
|---|---|---|---|
| Lior/Desktop/Funnel Title | 600 | 28 / 120% | uppercase, letter-spacing −0.03em |
| Lior/Mobile/Title | 600 | 20 / 120% | uppercase, letter-spacing −0.03em (also tablet) |
| Lior/Body | 400 | 16 / 150% | |
| Lior/Label | 600 | 16 / 120% | uppercase — buttons, card titles, links |
| Lior/Small | 400 | 14 / 160% | |
| Lior/Small Upper | 400 | 14 / 150% | uppercase, letter-spacing 0.04em |

Titles switch at 1100 px: 20 px below, `clamp(22px, 3.2vh, 28px)` from 1100 px up (the title
shrinks on short windows, see `funnel/funnel.css`). Weight 700 is used only by the landing page buttons. The prototype loads the same font from
Google Fonts (`funnel/index.html`); self-hosting with these files gives the same result.

## Background pattern — `pattern/`
The background is not an image: `pattern.js` draws it on a `<canvas>`.
- 24 px grid; ~7 % of cells hold an 8×12 px block in `--c-line` (#686868) at 35 % opacity.
- Blocks slowly fade in and out; blocks within 140 px of the pointer light up.
- `prefers-reduced-motion: reduce` → a still pattern, no animation.
- Under 768 px (no panel behind the content) a block is not drawn where it would touch text,
  a button, a card or an image.

How to add it: include `pattern.css`, then load `pattern.js` at the end of `<body>`
(it creates the canvas itself). Source of truth: `funnel/pattern.js` in this repo — this is a copy.

Live prototype: `funnel/index.html` (run any static server from the repo root).
