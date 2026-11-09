---
title: Scroll-scrubbed image sequence (canvas), with a video.currentTime variant
id: recipes/scroll-sequence
brand_fit: [hardware and product launches, watches, perfume and spirits, footwear, architecture and real-estate fly-throughs, hotels (one interior move), a signature dish only when the dish is the brand]
avoid_when: [the frames show nothing the business sells, it replaces what visitors came for (menu, prices, hours, booking), a second sequence on the same page, accuracy-critical goods where real photography must lead, no budget for art-directed frames (a default AI clip reads as a template)]
deps: [none]
perf_budget: "Desktop ≤150 frames, ≤1920 px wide, WebP q75–82, ≤8 MB total with the stride-8 pass ≤1.2 MB. Mobile ≤72 frames at 720–960 px, ≤3 MB. Poster ≤200 KB and it is the LCP element. Decoded cache ≤192 MB (memoryMB). 25–50 px of scroll per frame."
reduced_motion: "No pin, no tall track, no preload, no canvas. The poster still sits in normal flow and every caption is visible. The CSS media query does this before JS runs; the engine returns early and never fetches a frame."
---

# Scroll-scrubbed image sequence

A sticky stage inside a tall section holds a `<canvas>`. Scroll progress through the section maps to a
frame index, and the engine draws that frame. Scrolling back plays the sequence in reverse. The page scrolls
natively and nothing is hijacked. This is the "Apple product page" technique. The "3D" is pre-rendered
frames, not live WebGL.

Files:

| File | What it is |
|---|---|
| `scroll-sequence.js` | Engine. Zero-dependency ES module with JSDoc types: `mountSequence(section, options)`. |
| `scroll-sequence.css` | Sticky layout, poster→canvas handoff, caption states, reduced-motion layout. |
| `ScrollSequence.tsx` | React / Next.js client component wrapping the engine. |
| `video-scrub.js` | Variant: scrub a short-GOP video through `video.currentTime`. |
| `demo.html` | Self-contained demo. Inlines the CSS and JS verbatim between `/* @inline */` markers. 60 desktop frames and 30 portrait mobile frames are rendered procedurally in a worker, so the demo runs offline. |

## When to use

- Use it when one physical object or space is transformed, and that transformation *is* the story.
  Examples: a product exploding into parts, a material change, a building assembling, a camera move
  through a room.
- Use it **once per site**, as the signature moment.
- Use it when frames can be art-directed: a Blender render (`recipes/blender-turntable`), a filmed clip, or
  an AI clip reviewed frame by frame.

Do not use it for abstract loops that say nothing about the business. Do not let it stand in for content:
menus, hours and prices must be findable without watching the sequence.

## Anatomy

```html
<section data-seq aria-label="The headphones, deconstructed">     <!-- height: 100svh + frames × px-per-frame -->
  <div data-seq-stage>                                              <!-- sticky; top: 0; height: 100svh -->
    <img data-seq-poster src="poster.avif" alt="…" width="1920" height="1080" fetchpriority="high">
    <canvas data-seq-canvas aria-hidden="true"></canvas>
    <div data-seq-from="0"   data-seq-to=".3">…caption…</div>   <!-- real HTML, never text baked into frames -->
    <div data-seq-from=".35" data-seq-to="1">…caption…</div>
  </div>
</section>
```

The engine pipeline, all in `scroll-sequence.js`:

1. **Lazy start.** An IntersectionObserver (`rootMargin: 150%`) starts loading only when the section
   approaches. The page is never gated on the sequence.
2. **Tier.** The engine picks `manifest.mobile` once, at start (`mobileQuery`). The mobile tier is separate
   portrait art, not a crop of the landscape film.
3. **Priority pass.** It fetches every 8th frame plus the last at `priority: 'high'`, then decodes them. It
   then adds `.is-ready`, and the canvas fades in over the poster.
4. **Fill.** The remaining frames load at low priority through a pool of 6. Blobs stay compressed in
   memory.
5. **Decode at drawn size.** `createImageBitmap(blob, { resizeWidth, resizeHeight })` decodes at the canvas
   cover size, never above intrinsic size. The cache holds `memoryMB / (w × h × 4)` bitmaps and evicts the
   frames farthest from the scroll target. Two decodes run at a time, nearest first, in the direction of
   travel.
6. **Draw.** A DPR-aware canvas (`dprCap` 2) and a cover-fit `drawImage` with a `focus` anchor. If the
   wanted frame is not decoded yet, the engine draws the **nearest decoded** one, so there is never a gap.
   It skips the draw when the frame is unchanged.
7. **Ease.** `current += (target − current) × ease` in rAF. The loop stops when it settles. On each tick
   the engine writes `--seq-progress` on the section and toggles `[data-active]` on captions.
8. **Resize.** A ResizeObserver on the stage. `100svh` does not change when the mobile URL bar moves, so
   there is no resize storm.

`manifest.json` comes in either of two shapes:

```json
{
  "width": 1920, "height": 1080, "poster": "poster.avif",
  "frames": ["d/f_0001.webp", "d/f_0002.webp"],
  "mobile": { "width": 720, "height": 1440, "frames": ["m/f_0001.webp"] }
}
```

The engine's `bin/deos frames encode|extract` writes
`{ "count", "format", "sets": { "desktop": { "width", "height", "bytes", "files" }, "mobile": {…} } }`
(`.design-engineering/scripts/lib/media.ts:42-57`). `mountSequence` normalises it on load (`fromEngine`).
An earlier draft of this README said the two shapes were the same. They are not; the blender-turntable
verification caught it.

Frame URLs resolve against the manifest URL. Every frame in a tier must share its `width` × `height`.
The engine records the **requested** `--width` as `sets.*.width`, not the encoded width (`media.ts:50,55`,
`withoutEnlargement`). Never ask for more than the source width, or the aspect ratio will be wrong.

## Integration

### Vanilla

```html
<link rel="stylesheet" href="/recipes/scroll-sequence.css">
<script type="module">
  import { mountSequence } from '/recipes/scroll-sequence.js';
  const seq = mountSequence(document.querySelector('[data-seq]'), { manifest: '/seq/vessel/manifest.json' });
  // seq.ready (Promise), seq.stats(), seq.destroy()
</script>
```

### React / Next.js (App Router)

Copy `scroll-sequence.js`, `scroll-sequence.css` and `ScrollSequence.tsx` into e.g.
`components/scroll-sequence/`. `allowJs` is on in create-next-app's tsconfig. Import the CSS once, in
`app/layout.tsx` or the page.

```tsx
import { ScrollSequence } from '@/components/scroll-sequence/ScrollSequence';

<ScrollSequence
  manifest="/seq/vessel/manifest.json"                  // keep stable: it is the effect dependency
  label="The vessel, from raw clay to glazed piece"
  poster={{ src: '/seq/vessel/poster.avif', width: 1920, height: 1080, alt: 'A trefoil ceramic vessel in celadon glaze' }}
  background="#0e0d0c"                                   // = the frames' edge colour
  captions={[
    { from: 0, to: 0.31, content: <h2>One line, closed on itself.</h2> },
    { from: 0.35, to: 1, content: <h2>Celadon, pooled thin.</h2> },
  ]}
/>
```

The component is `'use client'`. It mounts in `useEffect` and calls `destroy()` on unmount, which aborts
fetches, disconnects observers and closes bitmaps. Under reduced motion it renders the poster only.

### Producing frames

Keep the product on a background that equals the section background, and put no text in the frames.

```bash
# ffmpeg 8.0.1 (installed). Desktop: 24 fps, 1920 wide. Mobile: 12 fps, 720 wide, from a portrait master.
ffmpeg -i hero.mp4 -vf "fps=24,scale=1920:-2:flags=lanczos" -c:v libwebp -quality 80 -compression_level 6 -preset photo d/f_%04d.webp
ffmpeg -i hero-portrait.mp4 -vf "fps=12,scale=720:-2:flags=lanczos" -c:v libwebp -quality 76 -compression_level 6 -preset photo m/f_%04d.webp
ffmpeg -v error -sseof -0.15 -i hero.mp4 -frames:v 1 -q:v 2 poster.jpg   # then AVIF via sharp / deos images
```

From PNG renders (Blender), use `deos frames` (engine command; see `recipes/blender-turntable`), or swap
`-i hero.mp4` for `-framerate 24 -i frames/%04d.png`.

## Variant: `video.currentTime` scrub (`video-scrub.js`)

Use the same markup and CSS, with `<video data-seq-video muted playsinline>` in place of the canvas.

```js
import { mountVideoScrub } from './video-scrub.js';
mountVideoScrub(section, {
  sources: [{ src: '/film.mp4', type: 'video/mp4; codecs="avc1.640028"' }, { src: '/film.webm', type: 'video/webm; codecs="vp9"' }],
  mobileSources: [{ src: '/film-m.mp4', type: 'video/mp4' }],
});
```

**Choose it when** the film is long and has several scenes (about 400+ frames, or 3+ chained clips), where
hundreds of files would be heavier and harder to cache than one file per scene.

**Stay with the canvas when** the sequence is under about 100–150 frames, when frame-exact precision
matters (exploded views, captions on specific frames), or when the scrub must stay smooth on iOS. Video
seeking jitters more there, and in reverse.

**Encode for seeking.** Short GOP, no B-frame surprises, faststart. These commands were run here, and
ffprobe showed keyframes every 0.333 s (8 frames at 24 fps):

```bash
ffmpeg -i film.mov -an -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -g 8 -keyint_min 8 -sc_threshold 0 -movflags +faststart film.mp4
ffmpeg -i film.mov -an -c:v libvpx-vp9 -b:v 0 -crf 34 -g 8 -keyint_min 8 -pix_fmt yuv420p film.webm
# Phones that still stutter: -g 4 (or 2), 720 px high, CRF +3.
```

The engine downloads the whole file as a Blob, so seeking works on hosts without range requests. It
**revokes the object URL on destroy**; scroll-world leaks it. It keeps one seek in flight, skips seeks under
8 ms (fine pointer) or 20 ms (touch), and reveals the video on its first `seeked` event.

## Tuning knobs

| Knob | Default | Effect |
|---|---|---|
| `--seq-px-per-frame` (CSS) | `40px` | Pacing. 25–50 px. The demo uses 70 px on mobile, where it has half the frames. |
| `ease` | `0.2` | 1 = locked to scroll; 0.1 = floaty. scroll-world uses 0.18. |
| `stride` | `8` | Size of the priority pass. A lower stride gives a faster full look but a slower first paint. |
| `memoryMB` | `192` | Decoded-bitmap budget. 1920×1080 ≈ 8 MB/frame; 150 such frames would need ≈ 1.2 GB if all were kept. |
| `dprCap` | `2` | Canvas resolution ceiling. Use 1.5 for heavy photographic frames on phones. |
| `focus` | `{x:.5,y:.5}` | Cover-crop anchor, so the subject stays in frame on odd aspect ratios. |
| `mobileQuery` | `(max-width: 767px)` | When the portrait tier is used. It is decided once per page load. |
| `rootMargin` | `150% 0px` | How early loading starts. |
| `--seq-bg` | `#0e0d0c` | Section background. Must equal the frames' edge colour. |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| A visible rectangle or seam where the stage meets the next section | Frame edges are lighter than the page, or cover-fit cropped the faded edge away | Fade frame edges to exactly `--seq-bg`; check at 21:9 and on phones. The demo fades the top and bottom 20%. |
| Subject cut off on phones | Landscape frames cover-cropped into a 9:19.5 viewport | A separate portrait tier (the demo uses 720×1440), or set `focus` |
| After a failed load, the poster sits in a tall pinned track and later captions never appear | `.is-error` only kept the poster; captions waited on progress that never came (found on a real site by `bin/deos capture`) | Built in: on failure every caption gets `data-active` and `.is-error` uses the reduced-motion still layout. The gate opens `demo.html?fail` to test it |
| Transparent frames smear into each other, or show on black | Opaque canvas (`alpha: false`): RGBA frames composite over the last frame | Built in: each draw first fills the section's computed background (`--seq-bg`). Set `--seq-bg` to the page colour. Found with Blender RGBA output |
| Frames soft or blurry on a large or DPR-2 screen | A full-bleed stage cover-scales the frames past their pixels (1280-wide frames on a 1440×900 stage are drawn 1600 wide) | Render frames ≥ the drawn size ÷ 0.9, or inset the canvas: the engine sizes the canvas from its own box, so `[data-seq-canvas], [data-seq-poster] { top/left/width/height }` can make a matted plate smaller than the stage (atelier-north does this). `bin/deos capture` flags the poster as `upscaled-images` |
| Blank canvas, flicker | Missing or transparent frames, mixed dimensions, a 0-px stage at measure time | `alpha: false` context, the nearest-frame fallback, one size per tier |
| Tab crashes on iOS / huge memory | Every frame decoded at full size | `memoryMB` cache plus decoding at drawn size (built in) |
| Scrubbing feels stalled or skips | Wrong px per frame | 25–50 px per frame |
| Frame index "trembles" | An un-synced smooth scroller | With Lenis, drive it from `gsap.ticker` (`recipes/lenis-gsap`) or leave native scroll |
| Sticky does nothing | `overflow: hidden/auto` or a `transform` on an ancestor | Use `overflow: clip` on the stage only; no transformed ancestors |
| Page hidden behind "Loading 0–100%" | Gating on the sequence | The poster is the LCP; the canvas fades in when ready |
| Text unreadable to search and screen readers | Copy baked into the frames | Captions are HTML over the stage |
| Reverse scrub looks wrong | Camera move that only reads forwards | Direct one continuous move that reads both ways |

## Critic checks

- [ ] At 0/25/50/75/100% scroll, captions and the frame tell one story, and no caption overlaps the subject.
- [ ] No seam or rectangle around the stage at 1440×900, 390×844 and an ultra-wide viewport.
- [ ] The poster is the LCP element with `alt`, `width`/`height` and `fetchpriority="high"`; the canvas has `aria-hidden`.
- [ ] Mobile shows portrait art with the subject fully in frame.
- [ ] Reduced motion: no pin, one still, all captions readable in flow.
- [ ] A skip link (or the next heading) lets keyboard users leave the tall section.
- [ ] Frame weight inside the budget (`du -sh` the frames directory); first stride pass ≤1.2 MB.
- [ ] Only one sequence on the page.

## Verification (2026-11-08)

- `demo.html` passed in Playwright Chromium 158 at 1440×900 and 390×844 (DPR 2), with and without
  `reducedMotion: 'reduce'`. It showed 0 console errors, 0 network requests and no horizontal overflow.
  Screenshots were reviewed at 8 scroll positions.
- `video-scrub.js` was checked over local HTTP with ffmpeg-encoded H.264 and VP9 clips (`-g 8`).
  `currentTime` followed scroll at 0 / 1.24 / 2.47 / 3.71 / 4.95 s of 5 s, and `.is-ready` was set after
  the first `seeked` event.
- `ScrollSequence.tsx` is code only. It was not type-checked here: no React or TypeScript is installed in
  this repo.
