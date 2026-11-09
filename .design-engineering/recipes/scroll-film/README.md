---
title: Scroll film — one live model, one camera keyframed by scroll across several chapters, framed opposite the text
id: recipes/scroll-film
brand_fit: [products with a real model whose story has several beats (fill, take apart, look inside, hold the handle), design objects, hardware, instruments; Riser (the 3D flagship) is the reference build]
avoid_when: [no real model, one beat only (three-hero is enough), a fixed path a pre-rendered sequence tells as well (blender-turntable + scroll-sequence), the brief wants calm or "one pinned moment", the object would perform (spin, bounce, float) instead of the camera telling the story, the page cannot afford the three-hero 3D chunk]
deps: ["three@0.187.0 (MIT)", "@react-three/fiber@9.8.2 (MIT)", "@react-three/drei@10.7.9 (MIT)", "next@16.4.5 (next/dynamic)", "the three-hero recipe (gate, poster, lazy mount, Suspense, error boundary)"]
perf_budget: "Inherits three-hero: poster is the LCP, the 3D chunk (291 KB gzip measured for three-hero) loads near the viewport. Riser: dpr [1, 1.5] (transmission), transmissionResolutionScale 0.75 on coarse pointers, frameloop demand, 0 draw calls once every damped value is within its epsilon. Long tasks while scrolling the film: UNVERIFIED (Riser's INTERACTIONS.md target: none over 50 ms on a mid-range laptop, not yet traced)."
reduced_motion: "No canvas, no pin, no model or HDRI request: every chapter shows its own still in normal flow, nothing hidden (also without WebGL2, with Save-Data, after a 3D error, and until the live film's first frame)."
---

# Scroll film

One canvas fills a sticky stage that spans several sections. One camera glides between keyframes (K0 … Kn) as the
visitor scrolls; the object never moves by itself. The camera is a **pure function of each chapter's scroll
progress** (`film.ts`), damped toward that target in the render loop, so a flick of the wheel becomes one slow move
and scrolling back plays the film in reverse. `camera.setViewOffset` places the object opposite each chapter's text
column without changing the field of view. Labels are projected from the model's own numbers through the live camera.

| File | What it is |
|---|---|
| `camera.ts` | Look-at camera maths shared by the Blender stills, the live camera and the tests: `fitDistance`, `cameraPosition`, `project` (copied from Riser). |
| `film.ts` | `Pose`, `Chapter`, `filmPose` (keyframes by chapter progress, smootherstep), `through` (progress from a rect), `toCanvas`, `viewOffset`, `besideText` (framing clear of the text), `damp`. Site-agnostic adaptation of Riser's `film.ts`. |
| `film.test.ts` | `node --test film.test.ts`: reversible, keyframes reached, no jump at a boundary, damping capped, framing clear of the text column and mirrored. 5/5 pass (2026-11-09). |
| `demo.html` | Dependency-free: the still path (each chapter with its keyframe still, drawn through the same maths). The live film needs the npm packages, which DEOS does not install. |

The live loop is in `sites/riser/src/components/motion/RiserCanvas.tsx` (476 lines; read it, it is the reference).

## When to use

The object has 3–5 things to say and each needs a different view. Write the chapters as a table first (INTERACTIONS.md):
chapter, its track height, its text column, the keyframe reached at its end (azimuth · elevation · radius · target ·
frame offset desktop/phone), what else moves. If the table has one row, use `three-hero`.

## Anatomy

1. **Everything from three-hero.** Gate (reduced motion, Save-Data, WebGL2), poster as LCP, IntersectionObserver
   (`rootMargin: 50%`) + 200 ms, `next/dynamic` with `ssr: false`, Suspense inside and outside `<Canvas>`, error
   boundary back to the stills.
2. **Stage.** One canvas, full-bleed, `position: sticky; top: var(--size-header)` inside a film root that wraps the
   chapters. The canvas clears to the page colour (a `Color` background is not tone-mapped, so its edge is invisible).
3. **Film on only after Ready.** The chapters show their stills until the canvas has drawn its first frame with the
   model; then a class on the film root (`.is-film`) switches them to film layout. K0 is the poster's own framing, so
   the 600 ms crossfade moves nothing.
4. **Progress.** One passive scroll listener reads each chapter's `getBoundingClientRect()`:
   `p = (line − top) / height`, clamped, where `line` is the stage's middle (`header + (innerHeight − header) / 2`).
   `invalidate()` only when a value changed.
5. **Keyframes.** `filmPose(K0, chapters, progress)`: a started chapter mixes from the previous keyframe to its own
   with `ramp(p, from, until)` (smootherstep), so each move starts and ends at rest; a chapter with no `to` holds
   (Riser's "Watch it rise" holds K1 while the coffee climbs). Measured keyframes come from the model (glass top,
   handle height and azimuth read from the GLB nodes), not typed by hand.
6. **Damping.** Every drawn value damps toward the target (`MathUtils.damp`): Riser uses λ 5 for the camera, 7 for
   the drag turn, 9 for the coffee level, 6 for part offsets; `dt` capped at 0.1 s; `invalidate()` until each value is
   within its epsilon (1e-4 for angles and offsets, 1e-6 for metres), then 0 draw calls.
7. **Framing with setViewOffset.** Each pose renders a square frame (`side` = the hero square's side) centred at
   `(ox·w, oy·h)` on the canvas: `camera.setViewOffset(...viewOffset(pose, view))`. Mark the camera
   `manual = true` so R3F leaves aspect and offset alone on resize (`events-e51d7528.esm.js:564`, per Riser).
8. **Clear of the text (desktop).** On every layout change, `besideText` adjusts each keyframe against its chapter's
   text column (`[data-film-text]` rect): slide the offset away first (keeping the chapter's subject `margin` px
   inside the far edge), pull back only if still overlapping, never closer than specified. The object's points are
   every third vertex of the meshes in world space (bounding-box corners overstate a lathed part by up to √2).
   Phones: the object stays in the top band (`oy` of the hero square), text scrolls over an opaque panel below.
9. **Projected labels.** Each frame, project the model's own points (graduations, part edges, dimension ends)
   through the camera and write CSS custom properties on the stage (`--tick-50-x`, …): no React state per frame.
   Hide a label when its point faces away or leaves the frame. A measurement true at one angle shows only there.
   Labels are `aria-hidden`; the same facts are in the chapter text.
10. **Colours from tokens.** `Color.setStyle` parses hex/rgb/hsl only (three 0.187 `src/math/Color.js:313,348`); oklch
    tokens go through a 1 px 2D canvas → sRGB bytes → `setRGB(…, SRGBColorSpace)`.
11. **Stills from the same camera.** The Blender stills use the same `fitDistance` formula and lens, so a still and
    the live frame of a keyframe match (Riser checks this against its renders).

## Integration

```ts
// in the site: copy camera.ts + film.ts into src/lib/, then in the R3F scene (see RiserCanvas.tsx)
const k0 = { az: 0, el: 10, radius: R, targetY: T, ...heroOffset }; // the poster's framing
const chapters: Chapter[] = [{ id: 'steps', to: K1 }, { id: 'track' }, { id: 'parts', to: K2, until: 0.35 }, { id: 'glass', to: K3 }];
useFrame((_, raw) => {
  const target = filmPose(k0, chapters, progress.current);
  // damp az/el/radius/targetY/ox/oy toward target (λ 5, dt ≤ 0.1 s); moving = any value outside its epsilon
  const dist = fitDistance(d.radius, FOV, 1, FILL);
  camera.position.set(dist * cos(el) * sin(az), d.targetY + dist * sin(el), dist * cos(el) * cos(az));
  camera.lookAt(0, d.targetY, 0);
  camera.setViewOffset(...viewOffset(d, view));
  camera.updateProjectionMatrix();
  if (moving) invalidate();
});
```

## Tuning knobs

| Knob | Riser | Notes |
|---|---|---|
| Chapter track | 100svh hero, 3 × 70svh steps, 140svh hold, 200svh parts, 2 × 100svh | ≥ 100svh per camera move, or it feels hurried |
| Hero hold | first 40% of chapter 01 | the poster frame stays while the h1 is read; viewer controls work only here |
| λ camera | 5 | 4–7; lower glides longer after the wheel stops |
| Lens | fov 30° vertical, fill 0.92 of the short side, zoom 1.05 | same in Blender and three.js |
| Text gap / margin | 24 px gap; margin = 2 × `--spacing-margin` | the object's subject never slides closer than `margin` to the far edge |
| DPR | `[1, 1.5]` | transmission is a second pass; `[1, 1.75]` without it (three-hero) |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| The object passes behind the words at one width | Offsets typed for one viewport | `besideText` on every resize, from the real column rects |
| A "pop" when the canvas replaces the poster | K0 ≠ poster framing | K0 is measured from the hero square; the Blender stills use `fitDistance` |
| Scrolling back plays a different film | Moves triggered by events (play once) | The pose is a function of progress only (tested) |
| Jerky starts at chapter boundaries | Linear mixing | smootherstep `ramp` (tested: < 1e-3° in the first 0.1% against 0.2° linear) |
| A camera jump after a pause | On demand, `delta` spans the idle time | Cap at 0.1 s |
| Canvas aspect or offset reset on resize | R3F manages the default camera | `camera.manual = true` and set aspect/offset yourself |
| Colours wrong or black | oklch token passed to `Color` | 2D-canvas conversion |
| Labels lag the object | Labels in React state | CSS custom properties written from `useFrame` |
| Chapters blank when 3D fails | Film layout applied before Ready | `.is-film` only after the first frame; stills otherwise |

## Critic checks

- [ ] Screenshots at the end of each chapter (desktop 1440, laptop 1280, phone 390): the object never overlaps the text column (measure: projected bounds vs the column rect).
- [ ] Scroll down then back up: the same scroll position shows the same frame.
- [ ] The first live frame matches the poster (diff the two captures; no visible jump).
- [ ] Idle 2 s mid-film: 0 draw calls (Performance panel or a counter).
- [ ] Reduced motion: no canvas, every chapter's still and text visible, no `.glb`/`.hdr` request.
- [ ] Projected labels sit on their points at every keyframe; a dimension line shows only at its true angle.

## Verification

- `node --test film.test.ts` in this folder: 5 pass, 0 fail (2026-11-09).
- `demo.html`: Chromium 1440 × 900, 390 × 844 and 1440 with reduced motion: 0 console errors, 0 requests, no overflow (`scrollWidth` = viewport), screenshot reviewed.
- The live loop runs on Riser (`RiserCanvas.tsx`, edited until 12:25 on 2026-11-09). This recipe's site-agnostic `filmPose` was not run inside R3F: UNVERIFIED there. Long tasks, frame times on phones and real GPUs: UNVERIFIED.
