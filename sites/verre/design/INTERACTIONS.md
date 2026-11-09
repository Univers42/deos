# verre — Interactions & motion
> Owner: motion-designer (played by claude, delegated by dlesieur, 2026-11-09) · Recipes: `three-hero` (gate, poster-first, on-demand rendering, DPR clamp; adapted to vanilla three.js) and `scroll-sequence` (its pin/track CSS, captions by `data-seq-from/to`, and its reduced-motion layout only: no frames are fetched).
> **Direction change, 2026-11-09 (dlesieur's decision, "VERRE: 3D glass moment"):** the signature "Pale to dark" is now **live 3D**, not a 60-frame sequence. It uses the same six glasses, the same camera path, captions and readout, the same absorption numbers (`design/assets/facts.json`), and the same pin and track.
> Appetite (ART_DIRECTION): **M1 plus one signature.** Colours are named by their tokens (DESIGN_SYSTEM, "Art-direction names → tokens").

## Motion principles for this brand
1. **Only light and liquid move.** The one moving image is the camera passing the glasses, and the candles breathing while you scroll. Type, panels and sections do not animate in.
2. **The pace of a second glass.** Feedback is quick (160 ms); the only long motion (the scrub) follows the reader's own scroll and never runs by itself.
3. **Nothing is hidden waiting for motion.** Every page reads complete with JS off and under `prefers-reduced-motion: reduce`.
4. **No:** fade-up on sections, parallax, smooth-scroll libraries, cursor effects, bounce, autoplay video, page transitions.

## Easing & duration (token → use)
| Token (tokens.json) | Value | Use |
|---|---|---|
| `--ease-out` | cubic-bezier(0.22, 1, 0.36, 1) | menu sheet, focus ring, header glass on/off |
| `--ease-in-out` | cubic-bezier(0.65, 0, 0.35, 1) | sequence caption cross-fades |
| `--duration-fast` | 160 ms | link and button colour, row hover |
| `--duration-base` | 280 ms | menu sheet, header state change |
| `--duration-slow` | 600 ms | caption cross-fade inside the sequence |
| sequence `ease` (JS option) | 0.18 | scrub smoothing (recipe default 0.2; slightly softer for a slow dolly) |

## Load sequence
1. **HTML first.** The hero `<img>` (`counter-wide` / `counter-tall` through `<picture>`) is the LCP element: `fetchpriority="high"`, never lazy. The h1 is visible at first paint, with no entrance animation.
2. **Fonts.** Bodoni Moda (roman, the standard variable file) and Commissioner are preloaded, `font-display: swap`. The italic Bodoni file is not preloaded.
3. **Status script.** A tiny inline module computes the tonight status from the sample hours in `Europe/Paris` time and replaces the static hours line. No layout shift: the line keeps its width (min-width in ch).
4. **The sequence engine** loads as a module after first paint. The recipe's IntersectionObserver (`rootMargin: 150%`) starts the frame fetch only when the section is about a viewport and a half away.

## Scroll moments by section (incl. the signature moment)
| Page · section | Moment | Mechanism |
|---|---|---|
| Home 1 Hero | none. The header turns from transparent to glass once the hero's bottom passes the top (IntersectionObserver on a sentinel). | class toggle; opacity and background over `--duration-base` |
| **Home 3 Pale to dark** (signature, live 3D) | Pinned 100svh stage over a track of 2400 px + 100svh (unchanged). A live three.js scene: six glasses of the sample flight (Nos. 01, 06, 08, 10, 13, 18) on the 19 mm glass counter, each with 12 cl of its wine and a candle in a smoked tumbler behind it, in front of the bottle wall. The camera tracks level along them with scroll, on the render's own path (`e = ½ − ½cos(πu)`, x = −0.66 + 1.32e m, glasses at −0.60 + 0.24k), damped (λ 4) so a flick becomes a slow dolly. **Six captions** cross-fade, one per glass, by u-range. The **readout** is unchanged. **What the live scene adds:** each wine's colour is the candle's light passing through it, using Beer–Lambert with the wine's `sigma_per_m`, so the pale-to-dark colour is computed, not painted. Each glass throws a small pool of its own coloured light onto the counter. The candle flames breathe (intensity ±6%, from a noise of scroll position plus 1.5 s of settling after scrolling stops; never a perpetual loop). | `site/motion/flight-3d.js` (ES module, vanilla three.js self-hosted under `site/vendor/`). Glasses use a `LatheGeometry` from the profile in `blender/verre.py` `wine_glass()` (206 mm tall, bowl 84 mm, rim 63 mm). The wine is a `MeshPhysicalMaterial` with `transmission: 1`, `attenuationDistance = path` and `attenuationColor = exp(−sigma_per_m · path)` per channel, path = `wine.path_m` (0.0711 m) (Beer–Lambert, exact; the per-metre form exp(−σ) underflows for the dark wines, σ up to 85/m). The glass shell is a thin, clear physical material (it must not hide the wine from the transmission pass). Candles: an emissive flame and one `PointLight` each at 1 850 K. Backdrop: the `flight-backdrop` plate (the bottle wall, out of focus, rendered by Cycles) on a plane, so the depth of field costs nothing. The camera matches the flight render's lens and height (`verre.py` `cams`), so the frame-30 poster and the live frame overlap. `frameloop` on demand: render only while scrolling or settling; 0 draws when idle. |
| Home 3, phones | Same scene and path. The stage is full width and 62svh tall, with the caption and readout under it inside the pin; the camera is the tall flight camera as rendered (22.5% closer), so about two glasses fill the frame and the live frame registers with the tall poster. DPR ≤ 1.5, transmission at 0.5 resolution. | `matchMedia('(max-width: 767px)')`, read once at mount |
| All other sections | none | — |

The progress line and the readout are the only moving UI inside the stage. Captions are real HTML, never text in the canvas. The canvas is `aria-hidden`; the poster `img` keeps the alt text.

## Micro-interactions by component
- **Links (inline, nav):** colour `--color-text-primary` → `--color-text-secondary`, underline from 1 px to 2 px (160 ms). Current page: a 1 px `--color-border-counter` underline.
- **Primary button (pill, ivory fill):** hover → fill `--color-action-bg-hover`; active → translateY(1px); focus-visible → 2 px `--color-focus` outline, 3 px offset. Loading → label "Sending…", `aria-busy="true"`.
- **Secondary button (pill, ivory outline):** hover → fill `--color-surface-raised`.
- **List rows (desktop, pointer):** the row's background goes to `--color-surface-raised` (160 ms); the colour drop grows from 14 to 18 px (transform scale, 160 ms). Rows are not links, so no focus state is needed; on touch there is no hover.
- **Menu (phones):** the sheet fades and slides 12 px down (280 ms, `--ease-out`). Focus moves to the first link; Escape or Close returns focus to the toggle.
- **Status dot:** static. No pulsing (it would be a perpetual animation beside text, WCAG 2.2.2).
- **Form:** errors appear without animation. Success replaces the form in place and takes focus.

## Page transitions
None: plain navigation between static pages. Cross-document view transitions are not used, to keep the motion budget for the signature.

## Reduced-motion plan (each moment → its alternative)
| Moment | Under `prefers-reduced-motion: reduce` |
|---|---|
| Pale to dark | No pin, no tall track, no canvas, no three.js fetch (also without WebGL2, with Save-Data, or after a WebGL error): the recipe's CSS does this before JS runs. Frame 30 of the Cycles flight is shown as a still `<img>` (desktop: the wide poster; phones: the tall poster), and the six captions are an ordered list in normal flow, each with its readout line. |
| Header glass toggle | instant (no transition) |
| Menu sheet | appears without slide or fade |
| Row hover drop growth | none (colour change kept) |
| Hovers | colour changes kept (they are not motion) |

## Performance budget (frames MB, WebGL DPR, JS)
- **No frame sequence.** Two Cycles posters (frame 30, wide and tall) ≤ 200 KB each, plus the `flight-backdrop` plate ≤ 150 KB (AVIF/WebP), lazy.
- **WebGL (deferred):** three.js core (self-hosted ES module) + `flight-3d.js` fetched only when the section is about a viewport and a half away (IntersectionObserver `rootMargin: 150%`) and only when the gate allows; ≤ 200 KB gzip in total (to be measured, UNVERIFIED until then). DPR ≤ 1.5 (desktop), ≤ 1.25 (phones). No post-processing. 0 draw calls when idle. No long task over 50 ms while scrolling (Performance trace).
- **JS (first load):** the status, menu and form scripts: ≤ 30 KB gzip in total on Home. No framework. The 3D module is not in the first load.
- **LCP** ≤ 2.5 s (Lighthouse mobile), **CLS** ≤ 0.05; every image has `width` and `height`.
