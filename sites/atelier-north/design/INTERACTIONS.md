# atelier-north — Interactions & motion
> Owner: motion-designer (played by claude, delegated by dlesieur, 2026-11-08) · Recipes: `.design-engineering/recipes/` (`three-hero`: gate, poster-first, on-demand rendering, DPR clamp, adapted to vanilla three.js; `scroll-sequence`: its pin/track CSS and caption ranges only; `clip-reveal`).
> **Direction change, 2026-11-09 (dlesieur's decision, "Atelier North: live 3D sun"):** "One day at Hald" is now a **live 3D sun study** rendered in the browser, not a 72-frame sequence. It keeps the same day, readout, captions, pin and track.

## Motion principles for this brand
- **Motion explains light; it never decorates** (brief #58).
- **One signature moment:** "One day at Hald", the live sun study. The sun moves only with scroll, and nothing else in the scene moves by itself.
- Everything else is still, or a single 800 ms clip reveal, run once.
- No bounce, no scroll-jacking, no smooth-scroll library, no parallax, no cursor effects.

## Easing & duration (token → use)
| Token | Use |
|---|---|
| `--ease-out` · `--duration-reveal` (800 ms) | image clip reveal: `clip-path: inset(0 0 100% 0)` → `inset(0)` on entering the viewport, once |
| `--ease-out` · `--duration-base` (280 ms) | menu sheet slide and fade; field focus |
| `--duration-fast` (160 ms) | link and button hover colour |
| `--ease-in-out` · `--duration-slow` (1100 ms) | sequence caption cross-fades |

## Load sequence
1. **HTML first, nothing hidden.** The hero image is the LCP element, preloaded (`fetchpriority="high"`). The h1 is visible at first paint, with no entrance animation.
2. **Fonts.** Cormorant 300 and Hanken Grotesk are preloaded with `font-display: swap`.
3. **The sun study loads after first paint** (dynamic import in a client island) when the section is ≤ 1 viewport away: three.js, `hald.json` (≈ 20 KB) and nothing else. The gate (from `three-hero`): no 3D under `prefers-reduced-motion: reduce`, with Save-Data, without WebGL2, or after a WebGL error. The canvas crossfades over the morning poster (`--duration-slow`) after its first frame.

## Scroll moments by section (incl. the signature moment)
| Section | Moment | Mechanism |
|---|---|---|
| Hero | none | — |
| Statement | none (type only) | — |
| **One day at Hald** (signature, live 3D) | A pinned 100svh stage in a 300svh track. **The scene:** the pavilion as an architect's **white model** on its site cut (112 × 88 m, a 1.2 m board edge): the same boxes, pool, boulders and spruces as the renders, from `public/models/hald.json`, which `scenes.py --export-model` writes. **The sun** is a real directional light with soft shadows. Its direction is `sequenceSun(u)` from `src/lib/sun.ts`: the equinox at 56.1° N, from 6° after sunrise (E) through 33.9° at noon (S) to 1° before sunset (W). So the shadows of the 28 columns and the roof sweep across the plinth, the pool and the trees exactly as they would on site. **The sky** is a flat background whose colour follows the sun's elevation (`paper` at noon, `dusk` near the horizon, a `lamp` tint in the last 10° of the evening). **The room comes on:** below 14° in the evening the glass room's back wall glows `lamp` (the renders' rule). **The drawing:** every box carries 1 px ink edges (`EdgesGeometry`, 50% ink), so the model reads as a drawing under the light. A sun-path arc was tried and dropped, because from a camera south of the model the noon sun stands between the camera and the model and clutters the frame. **The camera** moves only with scroll, as a bird's-eye arc from SSE to SSW: azimuth 160° → 200°, 50° → 40° above the horizon, 125 → 105 m from the model, smootherstep-eased and damped (λ 5). Phones step back 1.3×. The model stands on a table plane, so the sky colour never shows through past the board's edge. Three captions are keyed to contiguous ranges (morning 0–0.33, noon 0.33–0.67, dusk 0.67–1), so a caption is always on screen and none can be skipped. The mono readout is unchanged ("sun 6.0° · E" → "sun 33.9° · S" → "sun 1.0° · W"). A 1 px `--color-lamp` progress line runs along the bottom. | `src/components/motion/sun-study/` (vanilla three.js 0.187.0 in a client island, loaded with a dynamic import within 1 viewport, and only when the gate allows). `frameloop` on demand: render only while a damped value settles; 0 draws when idle. The readout and captions are written from the same progress `u`, with no React state per frame. |
| Spreads (3) | the image reveals once (clip from the bottom, 800 ms); the text is static | `IntersectionObserver` adds `.is-in`; CSS transition |
| Index, approach, studio, closing | none | — |

## Micro-interactions by component
- Links: colour to `--color-lamp-ink` with a 2 px underline (160 ms).
- Buttons: fill change (160 ms); active state nudges 1 px.
- Project rows (index, desktop pointer only): a thumbnail fades in beside the row (160 ms). There is no motion on touch.
- Menu: the sheet fades and slides 12 px (280 ms), and focus moves into it. Escape closes it and returns focus to the toggle.
- Form: errors appear without animation. The success message replaces the form in place, and focus moves to the message.

## Page transitions
None: plain navigation. Cross-document view transitions are not used, to keep the build simple and the motion budget for the signature.

## Reduced-motion plan (each moment → its alternative)
| Moment | Under `prefers-reduced-motion: reduce` |
|---|---|
| Sun study | No pin, no track, no canvas, no three.js fetch (also without WebGL2, with Save-Data, or after a WebGL error). The section becomes **a sun-study triptych**: three stills of the same white model at morning, noon and dusk (`sunstudy-morning`, `-noon`, `-dusk`, rendered from the live scene itself), each above its caption and its readout value. Implemented with CSS before any JS runs. |
| Clip reveals | none: images are visible immediately |
| Menu sheet | appears without slide or fade |
| Hovers | colour changes are kept (not motion) |

## Performance budget (frames MB, WebGL DPR, JS)
- **No frames.** Three triptych stills (from the live scene, 1600 w wide and 720 w tall) ≤ 120 KB each, lazy.
- **WebGL (deferred):** three.js (tree-shaken by Next) + the sun-study module + `hald.json`, ≤ 200 KB gzip in total (to be measured; UNVERIFIED until then). DPR ≤ 1.5 (desktop) and ≤ 1.25 (phones). Shadow map 2048² on desktop and 1024² on phones. About 120 instanced spruces in one draw call. No post-processing. 0 draw calls when idle. No long task over 50 ms while scrolling (Performance trace).
- **JS:** first-load JS ≤ 120 KB gzip on home (Next.js runtime included). The 3D chunk is not in the first load.
- **LCP** ≤ 2.5 s (Lighthouse mobile); **CLS** ≤ 0.05. Every image has width and height.
