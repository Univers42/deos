---
title: Motion principles
id: motion/motion-principles
load_when: choosing ease, duration or spring tokens, planning a load or scroll choreography, adding hover/press/focus/magnetic/cursor effects, page or view transitions, prefers-reduced-motion handling, reviewing a motion strip, lint notes fade-up-everywhere / linear-ease / layout-animation / transition-all / reduced-motion
rubric: [art_direction, originality, interaction, accessibility, performance, runtime_health, token_adherence, readability]
sources: [.design-engineering/research/06-premium-techniques.md (§2.8, §3.1, §5.4, §7; keys Q1 Q2 Q3 I7 I8 I11), .design-engineering/research/07-creator-forensics.md §3.1-3.2, Anthropic frontend-design SKILL.md:32 and :59 (Apache-2.0; short quotes attributed), XIAS taste/motion-choreography.md (MIT, © 2026 Thientan Soparat; stagger cap, exit-faster and press-scale ideas adapted), modern-web-guidance 0.0.194 guides ui-behaviors/{motion,physics-based-easing,same-document-transitions,cross-document-transitions,scroll-entry-exit-effects}.md (Apache-2.0), MDN browser-compat-data 8.1.8 (2026-11-02, read via npm pack), motion-dom 14.10.1 animation/generators/spring.mjs:7-13 and animation/utils/default-transitions.mjs (npm pack), gsap 3.15.1 gsap-core.js:1527-1571 and types/gsap-core.d.ts:52-71 (npm pack; licence "Standard 'no charge' license"), lenis 1.3.27 dist/lenis.d.ts:255-263 (MIT), .design-engineering/scripts/lib/{capture.ts:69-79 and 149-160, lint.ts:42-63, interact.ts:120-139, findings.ts:48}, knowledge/foundations/art-mathematics.md (spring maths), knowledge/engineering/{design-tokens,performance,modern-css}.md, knowledge/ux/accessibility.md, https://easings.net (curve names; not fetched, values checked numerically here), local runs 2026-11-08 (Chromium 158 reduced-motion test, view-transition token test, spring simulation)]
---
# Motion principles

## Why it matters
An Awwwards juror sums up award work this way: "art direction gives it a reason to exist, directed motion gives it life, and performance keeps it alive on real devices" [Q1]. Agent-built sites fail motion in two opposite ways. The first is the uniform fade-up on every section, which reads as AI-generated (Anthropic SKILL.md:32). The second is a pile of stock effects that jurors discount as defaults: "a default Lenis scroll", "a cursor-follow blob" [Q2]. DEOS checks only part of this mechanically:
- **Lint** (`lint.ts`): `fade-up-everywhere` fires at 3 or more `opacity:0 + translateY` entrances (:62). It also flags `linear-ease` (:52), `layout-animation` (:51), `transition-all` (:42), and motion with no reduced-motion path (:63).
- **`deos interact`** counts running CSS and WAAPI animations with and without `reduce` (interact.ts:134-138). It cannot see rAF or JS animation.
- **Runtime:** text still invisible after scrolling raises the `hidden-content` blocker (findings.ts:48).

Everything else is judged from the motion strip: whether the motion has a voice, a signature moment and restraint.

## Principles
1. **Motion is brand voice, set by four dials:** tempo (duration), weight (easing or spring), travel (distance) and choreography (order and overlap). Set them once from brand traits, store them as tokens, and never tune them per component.
2. **Every motion has a job.** Its job is to orient (where did this come from), confirm (that worked), direct (look here) or narrate (a story beat). If it has no job, cut it.
3. **One signature moment per page.** Everything else sits at least one tier quieter. "Spend your boldness in one place" (Anthropic SKILL.md:59).
4. **Animate by meaning, not by section.** Headline lines unmask, images uncrop or settle, data draws once, and body text simply appears. Two sections that enter the same way should share a meaning.
5. **Content is never hostage to motion.** The base CSS state is visible, and motion is layered on top inside `prefers-reduced-motion: no-preference`. Primary actions are interactive from first paint, and nothing waits on an animation to finish.
6. **Scroll-linked motion follows the finger.** Its timeline is linear and reversible, and the content sets the pacing. Time-based entrances play once and do not replay when the visitor scrolls back up (DERIVED).
7. **Reduced motion is a designed variant, not a kill switch.** It keeps feedback and swaps out spatial movement (see the reduced-motion table below).
8. **Animate on the compositor or not at all:** `transform` (or the individual `translate`, `scale` and `rotate`) and `opacity`. Use `clip-path` and `filter` on a few elements only, and measure them.

## Decisions & defaults

### Brand traits → motion profile (DERIVED; the brief's own words always win)
| Profile (brand words) | Tempo: base / hero | Easing / spring | Travel | Stagger | Signature candidates | Avoid |
|---|---|---|---|---|---|---|
| **Calm, editorial** (hotel, spa, architecture, luxury, publishing) | 320–400 ms / 900–1400 ms | `--ease-out-quart`, `--ease-out-expo`; spring `heavy` | 0–16 px; prefer masks, clips and an image settle (scale 1.06→1) | 80–120 ms | one slow image settle, a masked headline, or one scroll sequence | overshoot, rotation, magnetic buttons |
| **Precise, trustworthy** (fintech, B2B SaaS, legal, health) | 180–240 ms / 600–800 ms | `--ease-out-quint`, `--ease-in-out-cubic`; spring `precise`, or `critical` wherever overshoot would be wrong | 4–12 px | 30–50 ms | real product UI changing state; a chart drawing once | bounce on money or medical figures; parallax on text |
| **Energetic, playful** (consumer, food and drink, events, kids) | 200–300 ms / 600–900 ms | spring `confident` for UI; `playful` or `--ease-out-back` for one moment | 16–40 px; rotation ±2–6° | 40–60 ms | a physical object interaction (drag, toss, stack, sticker settle) | a playful spring on every element ("toy-like", XIAS) |
| **Technical, instrumental** (devtools, infra, AI tools) | 120–200 ms / 400–700 ms | `--ease-out-cubic`; `steps()` for typing; spring `precise` | 0–8 px | 20–40 ms | the live demo running: typing, a query result, a diff | slow cinematic fades; smooth scroll |
| **Cinematic, immersive** (automotive, fashion campaign, launch film) | scroll-linked; the rest of the UI uses the precise tempos | linear on scroll timelines; `--ease-in-out-quart` for transitions | the scene moves, the UI does not | n/a | one scroll sequence or 3D scene (`motion/scroll-and-3d`) | a second sequence on the page; scroll-jacking |

Brands that mix traits take the tempo of the dominant trait and borrow one signature from the other. A calm hotel can have one playful moment in its kids' club section.

### Duration tokens
The design-tokens example already defines `fast` 150 ms, `base` 280 ms and `slow` 640 ms (design-tokens.md:204). Extend the ladder; don't rename it.

| Token | Default | Use |
|---|---|---|
| `--duration-instant` | 90ms | press feedback, toggle and checkbox acknowledgement |
| `--duration-fast` | 150ms | hover, tooltips, colour shifts, any reduced-motion fade |
| `--duration-base` | 280ms | menus, popovers, accordions, card lift, root view transition |
| `--duration-slow` | 640ms | section reveals, large media, shared-element morphs |
| `--duration-epic` | 1200ms | one hero settle per page; never routine UI |

- **Scale with travel and area.** Under 24 px of travel uses `fast`; a component uses `base`; a full-viewport move uses `slow`. Routine UI above 500 ms feels sluggish (XIAS).
- **Exits run at about 0.7× the entrance duration** and use an `ease-in` curve: the element accelerates away (DERIVED from the XIAS rule that exits are faster).
- **Apply the profile by re-declaring the tokens for the brand.** Multiply by 1.25–1.5 for calm, 0.85–1 for precise and 0.7 for technical (DERIVED). Never write a raw `ms` value inside a component.
- **The perceived duration is shorter than the declared one.** With `--ease-out-expo` an element covers 90% of its travel in the first 33% of the duration (computed below). So `--duration-slow` with expo reads as about 210 ms of movement followed by a long settle. Always pick the ease and the duration together.

### Easing tokens
| Token | Value | 90% of travel at | Use | GSAP name |
|---|---|---|---|---|
| `--ease-out-cubic` | `cubic-bezier(0.33, 1, 0.68, 1)` | 54% | small UI, technical brands | `power2.out` |
| `--ease-out-quart` | `cubic-bezier(0.25, 1, 0.5, 1)` | 44% | calm entrances | `power3.out` |
| `--ease-out-quint` | `cubic-bezier(0.22, 1, 0.36, 1)` | 37% | confident entrances | `power4.out` |
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | 33% | DEOS entrance default, hero settles | `expo.out` |
| `--ease-in-cubic` | `cubic-bezier(0.32, 0, 0.67, 0)` | 97% | exits | `power2.in` |
| `--ease-in-quart` | `cubic-bezier(0.5, 0, 0.75, 0)` | 97% | fast dismissals | `power3.in` |
| `--ease-in-out-cubic` | `cubic-bezier(0.65, 0, 0.35, 1)` | 71% | in-place state changes, toggles | `power2.inOut` |
| `--ease-in-out-quart` | `cubic-bezier(0.76, 0, 0.24, 1)` | 68% | view and page transitions, sliders | `power3.inOut` |
| `--ease-out-back` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | overshoots | playful accents, on transforms only | `back.out` |
| `linear` | keyword | n/a | scroll timelines, progress bars, marquees, spinners (the lint exempts these, lint.ts:52) | `none` |

**Evidence for the table:**
- **Curve fit:** each `cubic-bezier` was checked numerically against its Penner equation. The maximum error is 0.022 for in-out-quart and ≤ 0.012 for every other curve (local run, 2026-11-08).
- **GSAP names:** GSAP maps Quad, Cubic, Quart and Quint to `power1` through `power4` (gsap-core.js:1527-1538). Its `expo` is a blended variant of the curve (:1558-1560).
- **`--ease-out-back`:** this is the fallback curve in physics-based-easing.md.

### Spring tokens (CSS `linear()`)
These are the five spring characters from `foundations/art-mathematics` (its table has the maths). I simulated each one, took its settle time at 0.5%, and simplified it to the fewest stops within 0.006. The settle times match art-mathematics' recipe 3 within 2 ms. `linear()` is supported in Chrome 113, Firefox 112 and Safari 17.2 (BCD 8.1.8). **Always pair a curve with its duration token:** `linear()` does not compute a duration.

| Token pair | k / c / m | ζ | Overshoot | Duration | Use |
|---|---|---|---|---|---|
| `--ease-spring-precise` / `--duration-spring-precise` | 300 / 30 / 1 | 0.87 | 0% | 283ms | menus, toggles, FLIP layout |
| `--ease-spring-critical` / `…-critical` | 300 / 34.64 / 1 | 1.00 | 0% | 430ms | finance and medical, where any overshoot is wrong |
| `--ease-spring-confident` / `…-confident` | 200 / 20 / 1 | 0.71 | 4.3% | 496ms | cards, sheets, drag release |
| `--ease-spring-heavy` / `…-heavy` | 120 / 22 / 1.5 | 0.82 | 1.1% | 797ms | hero objects, large media |
| `--ease-spring-playful` / `…-playful` | 100 / 10 / 1 | 0.50 | 16.3% | 916ms | one celebratory moment per page |

- **Motion library defaults are playful:** stiffness 100, damping 10, mass 1 (motion-dom spring.mjs:7-9). Motion animates transforms with stiffness 500 and damping 25 when you pass no transition (default-transitions.mjs), which gives ζ ≈ 0.56 and about 12% overshoot. Always pass an explicit token.
- **Never spring `opacity`:** it overshoots past 0 or 1 (physics-based-easing.md).

### Choreography
- **Load sequence (hero):** one sequence of at most 1.2 s in total, with a 40–90 ms stagger (`layout/hero-compositions`).
  - Order it by hierarchy: the headline (or the image, if the image is the message) first, then the supporting line, then the CTA.
  - The CTA is clickable at t = 0 even while it animates.
- **Group reveals** (list items, tiles): 40–80 ms per item, with the whole group spread over less than about 400 ms so the last item isn't late (XIAS). After about 6 items, reveal the remainder together.
- **Overlap:** start each next element when the previous one is 30–50% through. Chained "wait for the end" sequences feel slow (DERIVED).
- **Direction:** elements enter from where they logically come from: a menu from its trigger, the next chapter from below, a detail view from the card it expands. Never enter from far off-screen; 8–16 px is enough for text (XIAS).

| Kind | Trigger | Timing | Reversible? | Default ease | Reduced motion |
|---|---|---|---|---|---|
| **Entrance** | load, or first time in view | time-based, once | no | `--ease-out-*` | opacity ≤ `--duration-fast`, or none |
| **Scroll-linked** | scroll position (`view()`, `scroll()`, ScrollTrigger `scrub`) | progress-based | yes, follows the finger | `linear` timeline (ease inside the keyframes only) | static end state |
| **Interaction** | hover, press, focus, drag, click | time-based or spring | yes | `--ease-out-cubic`, springs | keep, minus large travel |

### The signature moment and the fade-up tell
- **Budget per page:** one signature moment (a scroll sequence, a 3D object, a masked headline sequence, a physical interaction). Allow two supporting motion types at most. Everything else is a state change or nothing at all.
- **What carries quality is the choreography**, not the library. Codrops 2025–26 case studies read as premium because they use "masks and clips instead of opacity fades, scrub tied to scroll" and keep one idea per section (07 §3.1).
- **Fade-up everywhere reads as a template.** Each section gets the same 600 ms `opacity 0 → 1, translateY 24 px → 0`, so motion conveys nothing, and the motion strip shows every section half-transparent at the moment it arrives.
- **Instead of fade-up**, pick by meaning:
  - headlines: a line mask (each line rises out of a clipped box);
  - images: an uncrop (`clip-path: inset()` → 0) or a scale settle;
  - stats: a single draw or count, and only if the number matters;
  - chapters: a sticky stack (`sticky-stack` recipe);
  - body copy: nothing.

### Micro-interactions
| Interaction | Default | Rules |
|---|---|---|
| **Hover** | `translate: 0 -2px` plus a colour or elevation step, at `--duration-fast` | Only inside `(hover: hover) and (pointer: fine)`. Only on things that are clickable: a lift on a static card is a lie. The resting state must be complete without hover (XIAS). |
| **Press** | `scale: .97` at `--duration-instant` | Feedback in the next frame. No layout shift. Keep it under reduced motion (the travel is tiny). |
| **Focus** | a `:focus-visible` outline appears instantly | Never fade the focus ring in, and never animate it away. A ring may follow an indicator (as on tabs) at `--duration-fast`. See `ux/accessibility`. |
| **Magnetic** | pull ≤ 8 px, strength 0.3, lerp 0.18 | One or two primary CTAs at most. Fine pointers only, never under reduce. The hit area stays the static box. |
| **Custom cursor** | none by default | Only when the brand is built on it. Use a contextual label ("Drag", "Play") on the one component it explains. Never hide the native cursor over text, inputs or links. The follower element gets `pointer-events: none` and `aria-hidden`, and moves by transform only. A site-wide blob is a known tell [Q2]. |

### Page transitions (View Transitions API)
- **Same-document** `document.startViewTransition()`: Chrome 111, Firefox 144 and Safari 18 (BCD 8.1.8; Baseline since 2025-10-14 per MWG).
- **`view-transition-class`:** Chrome 125, Firefox 144 and Safari 18.2.
- **Cross-document** `@view-transition { navigation: auto }`: Chrome 126 and Safari 18.2; **not Firefox**, where navigation is simply instant (BCD 8.1.8).

Defaults:
- The root crossfade runs at `--duration-base`.
- Shared-element morphs (a card image becoming the detail hero) run at `--duration-slow` with `--ease-in-out-quart`.
- Directional slides by type use `pagereveal` and `:active-view-transition-type()` (cross-document-transitions.md).
- Name only what the user is tracking: the hero image and the title. Remove temporary names afterwards.
- After the DOM update, move focus to the new heading. View transitions do not manage focus (same-document-transitions.md).
- Live animations freeze during the transition, because it runs on snapshots.

### Reduced-motion strategy
**Verified locally (Chromium 158, 2026-11-08):** the common global guard `*{animation-duration:.01ms!important}` under `reduce` **does not stop scroll-driven animations.** An `animation-timeline: scroll()` box was still at 100 px of 200 px at mid-scroll, while a time-based animation jumped to its end. MWG also advises against that global guard (motion.md). Author all spatial motion *inside* `@media (prefers-reduced-motion: no-preference)` instead.

| Motion | Under `reduce` |
|---|---|
| Hover/press colour and state, focus rings, validation feedback | keep (≤ `--duration-fast`) |
| Entrance reveals (translate, scale, clip, line masks) | opacity only at `--duration-fast`, groups at once; or none |
| Parallax, drift, scroll-scaled media, sticky-stack recede | off: show the static composition |
| Pinned scroll sequence or video scrub | no pin, no preload; show the poster still (06 §2.8) |
| Smooth scroll (Lenis) | native: Lenis forces `lerp` to 1 by default (`respectReducedMotion: true`, lenis.d.ts:260) |
| Springs, overshoot, magnetic pull, tilt, custom-cursor followers | replace springs with `--ease-out-cubic` fades; remove pull, tilt and followers |
| Autoplay video, ambient loops, marquees, auto-advancing carousels | paused poster with a play control (WCAG 2.2.2 requires pause for anything over 5 s anyway) |
| View transitions | cross-document: wrap `@view-transition` in `no-preference`; same-document: skip it or crossfade ≤ 150 ms |
| Progress indicators, spinners | keep, slowed (MWG `--animation-reduced` pattern) |
| Count-ups, typing demos | show the final state |

### Performance
- **Properties:** only the compositor properties listed in Principle 8. Never animate `width`, `height`, `top`, `left`, `margin` or large `box-shadow`s (lint `layout-animation`). For lift, cross-fade a pseudo-element's shadow with `opacity`.
- **One clock.** Use one rAF loop per page. With GSAP, drive Lenis and WebGL from `gsap.ticker` (07 §3.1). Every loop stops once it settles, pauses off-screen (IntersectionObserver) and stops when `document.hidden`.
- **Scroll work:** prefer CSS scroll timelines. They run off the main thread and are unaffected by JS jank (06 §2.3), but many simultaneous ones still cost [I8]. Scroll listeners are `passive` and only write a target value.
- **Pointer handlers:** `pointermove` only stores numbers. Read layout on `pointerenter`, never once per frame.
- **`will-change`:** set it only for continuous motion (parallax planes, the sequence canvas) and remove it afterwards. Each 1080p layer costs about 8 MB of GPU memory (`engineering/performance`).
- **INP:** a click paints its feedback in the next frame. Never `await` an animation before updating state. Keep the `startViewTransition` update callback short, because the visible response waits for it (DERIVED). Good INP is ≤ 200 ms; the DEOS target is < 100 ms (performance.md:29).

## Recipes
All the CSS, HTML and the magnetic JS below were rendered together in Chromium 158 on 2026-11-08, with zero console errors:
- the line mask ended at `translate: 0 0%`;
- both spring `linear()` tokens parsed;
- the magnetic pull reached about 6.7 px and snapped back to exactly `0px`;
- the uncrop went from `inset(10% 6%)` to `none` across its range.

The GSAP snippet was not run.

### Token block (`design/tokens` output, or a brand override layer)
DEOS's token build passes a string `$value` of `$type: cubicBezier` through unchanged (tokens.ts:87), so `linear(...)` springs can live in the token file.
```css
:root {
  --duration-instant: 90ms; --duration-fast: 150ms; --duration-base: 280ms; --duration-slow: 640ms; --duration-epic: 1200ms;
  --ease-out-cubic: cubic-bezier(0.33, 1, 0.68, 1);   --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);   --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-cubic: cubic-bezier(0.32, 0, 0.67, 0);    --ease-in-quart: cubic-bezier(0.5, 0, 0.75, 0);
  --ease-in-out-cubic: cubic-bezier(0.65, 0, 0.35, 1); --ease-in-out-quart: cubic-bezier(0.76, 0, 0.24, 1);
  --ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-spring-precise: linear(0, 0.020 4.3%, 0.082 9.4%, 0.169 14.5%, 0.440 28.4%, 0.573 36%, 0.697 44.3%, 0.794 52.7%, 0.874 62.3%, 0.932 72.7%, 0.969 83.7%, 1);
  --duration-spring-precise: 283ms;
  --ease-spring-critical: linear(0, 0.021 2.9%, 0.083 6.3%, 0.449 20.3%, 0.612 27.7%, 0.731 34.8%, 0.823 42.3%, 0.899 52.1%, 0.950 63.7%, 0.978 77%, 1);
  --duration-spring-critical: 430ms;
  --ease-spring-confident: linear(0, 0.007 1.7%, 0.028 3.5%, 0.112 7.7%, 0.221 11.5%, 0.573 22.8%, 0.754 29.8%, 0.876 36.2%, 0.962 42.9%, 1.019 51%, 1.042 60.6%, 1.038 70.8%, 1);
  --duration-spring-confident: 496ms;
  --ease-spring-heavy: linear(0, 0.024 3.3%, 0.099 7.2%, 0.195 10.8%, 0.518 22%, 0.691 29.2%, 0.812 35.8%, 0.899 42.8%, 0.966 51.9%, 1.001 62.7%, 1.011 77.5%, 1);
  --duration-spring-heavy: 797ms;
  --ease-spring-playful: linear(0, 0.009 1.5%, 0.035 3%, 0.079 4.7%, 0.142 6.5%, 0.282 9.7%, 0.713 18.6%, 0.828 21.3%, 0.922 23.8%, 0.997 26.3%, 1.057 28.7%, 1.103 31.2%, 1.136 33.8%, 1.161 38.1%, 1.155 43.1%, 1.129 47.6%, 1.021 62%, 0.980 72.1%, 0.975 83.1%, 1);
  --duration-spring-playful: 916ms;
}
```

### Hero line-mask sequence (CSS only, opt-in)
```html
<h1 class="hero__title"><span class="line" style="--i:0"><span>Rooms that face</span></span><span class="line" style="--i:1"><span>the tide</span></span></h1>
```
```css
.line { display: block; overflow: clip; }           /* the mask */
.line > span { display: block; }
@media (prefers-reduced-motion: no-preference) {
  .line > span { animation: line-rise var(--duration-slow) var(--ease-out-expo) both;
                 animation-delay: calc(120ms + var(--i, 0) * 70ms); }
  .hero__media { animation: settle var(--duration-epic) var(--ease-out-quart) both; }
}
@keyframes line-rise { from { translate: 0 105%; } }
@keyframes settle    { from { scale: 1.06; opacity: 0; } }
```
For automatic splitting, use GSAP SplitText with `mask: "lines"` and `aria: "auto"`, so the heading keeps its accessible text (07 §3.2).

### Scroll-linked image uncrop (progressive; content visible without support)
```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .uncrop { animation: uncrop 1ms linear both;     /* 1ms: a non-zero duration for Firefox (06 §2.5) */
              animation-timeline: view();             /* must come AFTER the shorthand, which resets it */
              animation-range: entry 0% cover 40%; }
  }
}
@keyframes uncrop { from { clip-path: inset(10% 6% round var(--radius-md)); scale: 1.08; } }
```
Scroll-driven animations ship in Chrome 115, Safari 26 and Firefox 159 (2026-10-27), per BCD 8.1.8. The local MWG 0.0.194 snapshot predates Firefox 159 and still lists Firefox as unsupported, so keep the `@supports` gate.

### Micro-interactions
```css
.btn { transition: translate var(--duration-fast) var(--ease-out-cubic), background-color var(--duration-fast) var(--ease-out-cubic),
                   scale var(--duration-instant) var(--ease-out-cubic); }
@media (hover: hover) and (pointer: fine) { .btn:hover { translate: 0 -2px; } }
.btn:active { scale: .97; }
:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 3px; }   /* no transition */
```
```js
// magnetic.js: one or two CTAs at most. Returns a cleanup function.
const mq = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
export function magnetic(el, { strength = 0.3, max = 8 } = {}) {
  if (!mq.matches) return () => {};
  let r, tx = 0, ty = 0, x = 0, y = 0, raf = 0;
  const loop = () => {
    x += (tx - x) * 0.18; y += (ty - y) * 0.18;
    const moving = Math.abs(tx - x) + Math.abs(ty - y) > 0.05;
    if (!moving) { x = tx; y = ty; }                                                      // snap to rest
    el.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
    raf = moving ? requestAnimationFrame(loop) : 0;                                       // settle, then stop
  };
  const kick = () => { raf ||= requestAnimationFrame(loop); };
  const enter = () => { r = el.getBoundingClientRect(); };                               // read layout once
  const move = (e) => {
    if (!r) enter();
    const clamp = (v) => Math.max(-max, Math.min(max, v * strength));
    tx = clamp(e.clientX - (r.left + r.width / 2)); ty = clamp(e.clientY - (r.top + r.height / 2)); kick();
  };
  const leave = () => { tx = ty = 0; r = undefined; kick(); };
  el.addEventListener('pointerenter', enter); el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
  return () => { cancelAnimationFrame(raf); el.style.translate = '';
    el.removeEventListener('pointerenter', enter); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
}
```

### View transitions
```css
@media (prefers-reduced-motion: no-preference) {
  @view-transition { navigation: auto; }                          /* MPA: both pages opt in */
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) {
    animation-duration: var(--duration-base); animation-timing-function: var(--ease-in-out-quart); }
  ::view-transition-group(hero) { animation-duration: var(--duration-slow); }
}
.case-card__img { view-transition-name: hero; }    /* set only on the clicked card in JS; names must be unique */
```
```js
export function transition(update, focusTarget) {
  const done = () => focusTarget?.focus({ preventScroll: true });   // VT does not manage focus
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { update(); done(); return; }
  document.startViewTransition(update).finished.finally(done);
}
```
Locally verified: the `::view-transition-*` pseudo-elements inherit `:root` tokens (their animations ran at 280 ms from `var(--duration-base)`, Chromium 158). For React and Next.js, load the `react-view-transitions` skill.

### Reduced motion in JS (GSAP)
```js
const mm = gsap.matchMedia();                              // reverts and re-runs when the query flips
mm.add({ full: '(prefers-reduced-motion: no-preference)', reduced: '(prefers-reduced-motion: reduce)' }, (ctx) => {
  const { full } = ctx.conditions;
  gsap.from('[data-line]', full ? { yPercent: 105, duration: 0.64, ease: 'expo.out', stagger: 0.07 }
                               : { autoAlpha: 0, duration: 0.15, ease: 'none' });
});
```
`gsap.matchMedia().add(conditions, fn)` exposes `context.conditions` (types/gsap-core.d.ts:52-71).

## Failure modes → fixes
| Symptom | Fix |
|---|---|
| Every section fades up the same way (lint `fade-up-everywhere`) | Pick one signature moment; animate the rest by meaning (masks, uncrops) or not at all |
| Text stuck invisible in a capture (`hidden-content` blocker) | Make the base state visible; put the hidden start state inside `no-preference` and `@supports`; never gate visibility on JS |
| Scroll effects still run under reduced motion | The global `.01ms` guard doesn't stop scroll timelines; wrap them in `no-preference` |
| Sluggish UI (300–600 ms menus) | Use `--duration-fast` or `base`; exits at 0.7×; check the "90% at" column |
| Mechanical motion (lint `linear-ease`) | Use an easing token; keep `linear` only for scroll, progress and loops |
| Bouncy everything | Use precise or confident springs for UI; playful for one moment |
| Hover lift on non-clickable cards | Remove it, or make the whole card a link |
| Jank during reveals (lint `layout-animation`, `transition-all`) | Animate transform and opacity; list the properties you transition |
| A magnetic CTA that drifts on touch, or a jittering cursor follower | Gate on `(hover: hover) and (pointer: fine)`; lerp, then stop at rest |
| A page transition that loses focus | Focus the new `h1` (`tabindex="-1"`) when `finished` resolves |
| Lenis and ScrollTrigger out of sync by one frame | `lenis.on('scroll', ScrollTrigger.update)`; drive `lenis.raf` from `gsap.ticker`; `lagSmoothing(0)` (Lenis README) |

## Critic checks
Motion strips come from `deos capture --motion`, also run by `verify --motion`. Each strip is 25 frames (`m-00`…`m-24`), taken at equal scroll steps over at most 6 viewport heights. Each frame is shot 140 ms after an instant scroll (capture.ts:69-79). The sheet is 5 columns on desktop and 9 on mobile (capture.ts:151). So each step is at most 0.25 viewport heights, and time-based entrances longer than 140 ms appear mid-flight.

- [art_direction] Name the signature moment: one stretch of consecutive frames where the composition itself transforms (a pin with internal change, a sequence, an uncrop). If there is none, or more than two, flag it.
- [originality] Count the frames where a newly arrived section shows the same half-transparent, offset state. If 3 or more sections share it, that is fade-up-everywhere (cross-check lint `fade-up-everywhere`).
- [runtime_health] No frame shows a blank band, an empty canvas or invisible text where content should be, and no section stays ghosted in the next frame. Cross-check the `hidden-content` finding.
- [interaction] The signature pin spans 3–5 viewport heights (≈ 12–20 strip frames), and any other pin at most about 2 (≈ 8 frames). This is a DERIVED scroll-fatigue limit; see `motion/scroll-and-3d` for frame pacing. The change inside a pin is visible from frame to frame, with no dead pinned frames. The strip covers only the first 6 viewport heights, so check later pins in the section shots.
- [composition] Parallax plates never expose an edge or a gap between frames. Sticky-stack cards recede in order and never cover a CTA.
- [readability] Text over moving media stays legible in every frame it appears in. No headline is caught mid-mask in more than 2 consecutive frames.
- [accessibility] Run `deos capture --reduced-motion --motion`. It shows the static composition: all content visible, no pinned stretch (posters instead of sequences), and no frame-to-frame change except scrolling. `deos interact` reports no infinite animations under reduce (interact.ts:137).
- [responsive] The mobile strip shows lighter motion than the desktop strip (shorter pins, fewer moving planes) and never horizontal overflow during reveals.
- [token_adherence] (code) Every `transition` and `animation` uses `--duration-*` and `--ease-*` tokens. No raw `cubic-bezier()`, `linear()` or `ms` appears outside the token file. Springs list their k, c and m.
- [performance] (code) Animations touch only the compositor properties. `will-change` appears only on continuously moving elements. Every rAF loop has a stop condition.
