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

## Confetti — `confetti/`
The one-off burst on **"Your Shopify Store Is Live!"**. Pure CSS animation + a small script, no library.
- 70 pieces, squares 4–12 px, ~35 % are thin strips (3 px × 2× height).
- Colours: gold/300 `#dcc09c`, gold/200 `#edcfaa`, neutral/50 `#f5f5f5`, neutral/300 `#d1d0cc`, neutral/600 `#686868`.
- Each piece falls 2–3.6 s, starts within 0.6 s, drifts ±80 px and spins ±450°; the layer removes itself after 4.5 s.
- `prefers-reduced-motion: reduce` → no confetti.
- **When it plays:** on entering the "Store is live" step, and on the activation step's return only when the Shopify plan
  really is active (never on a failed or unverified payment).

How to add it: include `confetti.css`, load `confetti.js`, call `bysConfetti()` once when the step opens.
`demo.html` shows it (button to replay). Source of truth: `confetti()` in `funnel/index.html` and the
"Store is live — celebration" block in `funnel/funnel.css` — this is a copy.

## Shopify Partners badges — `shopify-partners/`
For the Register page, left column (under «What you get?»). Exported from Figma (fb-lior-1, «Sign up · Default»), 3×.
- `shopify-partners@3x.png` — 834×144, show at **278×48**. The «S» on the bag is black, so it stays visible on the
  white bag (the stage build uses a version where the «S» is lost — QA AD-8491, F5).
- `shopify-commerce-coach@3x.png` — 144×144, show at **48×48**, 16 px to the right of the logo.

Live prototype: `funnel/index.html` (run any static server from the repo root).
