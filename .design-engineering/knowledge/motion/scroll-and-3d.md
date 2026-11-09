---
title: Scroll and 3D, a decision guide with recipes
id: motion/scroll-and-3d
load_when: scroll-scrubbed or "Apple-style" sequence, image or frame sequence, video scrub, "3D website", parallax, cut-out or text-behind-subject layers, CSS 3D tilt, Three.js, React Three Fiber, Spline, WebGL/shader/wave/fluid background, Blender render, ffmpeg, deos frames render/encode/extract, GSAP ScrollTrigger, Lenis, animation-timeline
rubric: [art_direction, originality, imagery, interaction, performance, accessibility, runtime_health, responsive]
sources: [.design-engineering/research/06-premium-techniques.md (§0.2-0.3, §1.2, §2.2-2.9, §3.1-3.6, §4.8, §8; keys T1 T2 T5 T6 T7 T9 I3 I4 I6 I7 I8 I11 I12 I13 D1 D6 D7 D8 D11 Q1 Q2 Q3 A3 A4), .design-engineering/research/10-generative-providers.md (192-frame / 10 MB budget, 206 caveat, local model table), .design-engineering/research/07-creator-forensics.md §3.1-3.3, MDN browser-compat-data 8.1.8 (2026-11-02; read via npm pack), gsap 3.15.1 package.json + README + dist sizes (npm pack; "Standard 'no charge' license: https://gsap.com/standard-license"), lenis 1.3.27 (MIT; dist/lenis.d.ts, README), npm view three 0.187.0 / @react-three/fiber 9.8.2 (2026-11-08), .design-engineering/scripts/{deos.ts:41-43 and 449-467, lib/media.ts, lib/server.ts}, .design-engineering/recipes/{scroll-sequence,blender-turntable,layered-parallax}, Poly Haven licence https://polyhaven.com/license (CC0; SNIPPET via 06 [A3]), local runs 2026-11-08 (ffmpeg 8.0.1, Blender 5.2.2 LTS, Chromium 158, Python 3.14 http.server)]
---
# Scroll and 3D, a decision guide with recipes

## Why it matters
The "$10K 3D website" sold on YouTube is almost always a **scroll-scrubbed image sequence, not real-time 3D**. Rumjahn: "It looks like a 3D engine. It isn't." [T5] (06 §1.2). That makes it cheap to fake and easy to misuse. The tutorials apply the same Apple-style start-to-end scroll to every business [T6], and jurors discount the stock kit ("a default Lenis scroll", "a boilerplate WebGL plane") [Q2]. Weight is the other risk: a sequence costs 3–10 MB and real-time 3D costs seconds of initialisation, so both must stay off the LCP path. This doc decides **whether** to use depth or scroll film, **which** technique tells the story most cheaply, and **how** to produce the assets locally.

## Principles
1. **Story first.** Use scroll film or 3D only when one physical object or space *transforms*, and that transformation is the message (an exploded product, a building assembling, a fly-through) (06 §2.2).
2. **One per page.** It is the signature moment (`motion/motion-principles`). A second sequence is a gimmick by definition.
3. **Choose the cheapest technique that tells the story:** CSS layers, then a canvas sequence, then a video scrub, then live WebGL. Live 3D earns its cost only when the visitor must *choose* the view (rotate, configure).
4. **Show the poster first.** The LCP element is a real `<img>` still. The page never shows a "Loading 0–100%" screen [T9].
5. **Text is real HTML.** Never bake text into frames: search engines and screen readers can't see it [I4].
6. **Produce assets locally by default.** Use Blender, `deos frames render`, or the client's own footage. Cloud image or video generators are opt-in, and only for a service the user names (06 §0.3; user data rule).
7. **Mobile and reduced motion are designed tiers:** portrait art, fewer frames, or a still. They are never a broken crop of the desktop film.

## Decisions & defaults

### Decision guide
| If the story is… | Technique | Recipe | Budget (DERIVED unless cited) |
|---|---|---|---|
| A product exploding, X-rayed, assembling, or a turntable on a fixed path | Canvas image sequence | `scroll-sequence` | ≤ 10 MB total; poster ≤ 200 KB |
| A long film of 3 or more scenes, or 400+ frames | Short-GOP video scrubbed via `currentTime` | `scroll-sequence` (`video-scrub.js`) | one MP4 plus one WebM per scene |
| The visitor must rotate, configure or pick materials | Three.js / R3F live scene | `three-hero` | poster first; few hundred draw calls [D6] |
| One real object with several story beats, told as one continuous camera move across chapters | Live R3F scroll film | `scroll-film` (+ `three-hero`); `motion/3d-scroll-sites.md` | three-hero's chunk; 0 draws idle |
| A building or site whose argument is daylight and shadow | White model under the real sun | `sun-study`; `motion/3d-scroll-sites.md` | JSON export ≈ 12 KB; shadow map 2048² / 1024² |
| A liquid or glass whose colour is the product | Live transmission, Beer–Lambert | `light-through-liquid`; `motion/3d-scroll-sites.md` | vendored three ≈ 190 KB gzip |
| A landscape or interior with depth, built from stills | Multi-plane parallax, 3–5 planes | `layered-parallax` | one image per plane, over-scanned |
| A person or product over its own world ("text behind subject") | Cut-out layers | `layered-parallax` | cut-out WebP or AVIF ≤ 300 KB |
| A still that should breathe (terrace, dish, room) with no video | Depth-map 2.5D, small amplitude | — | 1 image plus 1 depth map |
| Chapters: rooms, menu courses, case studies | Sticky stack | `sticky-stack` | no assets; CSS only |
| Brand atmosphere with no subject | Token-bound scenery (live, or rendered to a loop) | `scenery-waves`, `scenery-flowfield`, `scenery-contours` | ≤ 1 small canvas; pauses off-screen |
| A quick interactive 3D object for a SaaS prototype | Spline embed | — | lazy-loaded; 1–2 s init [D7] |
| Nothing physical transforms | **None.** Use art-directed photography plus a mask reveal | `clip-reveal` | — |

### Scroll-scrubbed sequences: numbers
- **Frame count:** 144–192 frames per clip. 6 s × 24 fps = 144; 8 s × 24 fps = 192 (10-generative-providers.md). About 180 is the norm in tutorials [T1][T6]. The mobile tier halves it to 72–96 frames at 12 fps.
- **Pacing:** 25–50 px of scroll per frame. Below 25 px a flick skips frames; above 50 px playback feels stalled (06 §2.6). The recipe default is `--seq-px-per-frame: 40px`, and the pinned length is about `frames × px`. Work backwards from the pin: a signature pin should last 3–5 viewport heights (DERIVED). For example, 4.5 × 900 px ≈ 4050 px at 30 px per frame gives 135 frames.
- **Resolution:** desktop 1920 px wide (1600 px if not full-bleed). Mobile 720–960 px from **portrait art** [T7]. Cap the canvas DPR at 2.
- **Format:** WebP q72–82 for sequences, and AVIF for the single poster. Whether AVIF decodes slower is contested [I13], so measure on the target device before switching.
- **Budget:**
  - **Total sequence weight:** ≤ about 10 MB (10-generative-providers.md). `deos frames` prints a warning above 10 MB per set (deos.ts:454).
  - **Priority pass:** the first stride-8 pass is ≤ 1.2 MB.
  - **Mobile tier:** ≤ 3 MB.
  - **Poster:** ≤ 200 KB (06 §2.6, DERIVED).
- **Decoded memory is width × height × 4 bytes**, whatever the file size. A 1920×1080 frame takes 8.3 MB, so 144 frames would take about 1.19 GB held decoded (06 §2.6). Never decode every frame. The recipe decodes at the drawn size with `createImageBitmap(blob, {resizeWidth, resizeHeight})` within `memoryMB: 192`, and evicts the frames farthest from the current one (scroll-sequence README). The `resizeWidth` and `resizeHeight` options ship in Chrome 54, Firefox 98 and Safari 15. `resizeQuality` ships in Firefox 149 (BCD 8.1.8).
- **Loading:**
  - Start when the section is within 150% of the viewport (IntersectionObserver `rootMargin`).
  - Fetch every 8th frame plus the last one at `high` priority, then fill the rest through a pool of 6.
  - Draw the nearest decoded frame, so a gap never shows.
  - Choose the tier once, at start.

### Canvas sequence or video scrub
| | Canvas plus WebP frames | `video.currentTime` scrub |
|---|---|---|
| **Use when** | ≤ about 150 frames; frame-exact captions; smooth on iOS | long multi-scene films; 3+ chained clips |
| **Encode** | `ffmpeg … -c:v libwebp` per frame | H.264 `-g 8 -keyint_min 8 -sc_threshold 0 +faststart` (mobile `-g 4`), plus VP9 WebM |
| **Weight** | many small files, cacheable per frame | one file; one case was 849 KB of MP4 against 4 MB of WebP frames (10-generative-providers.md) |
| **Risks** | decode memory; request count | seek jitter, worse in reverse and on iOS [T7]; the whole file must download first |

**The HTTP 206 caveat.** Seeking a `<video src>` needs byte-range responses (`206 Partial Content`). Without them the scrub freezes on frame 0 [T7].
- **Local dev servers fail it.** Python 3.14's `http.server` answered a `Range: bytes=0-99` request with `200 OK` (run locally). DEOS's `serveStatic` has no Range handling either (no match for `range` in server.ts).
- **The fix:** load the clip as a Blob object URL, which the `video-scrub.js` recipe does (and revokes on destroy).
- **Check the production host:** `curl -sI -H 'Range: bytes=0-99' <url>` must print `HTTP/… 206`.

### Asset pipelines
**A. Two locked keyframes → image-to-video → ffmpeg → frames.** This path is cloud-only, opt-in, and limited to a service the user names.
- **Lock both ends.** Generate a start still and an end still (an exploded view, an X-ray) on a background that **equals the section colour** [T1]. Review the cheap stills before paying for video [T5].
- **Generate the clip** in first+last-frame mode (Kling 3.0, Veo 3.1, Seedance) with the prompt enhancer off [T1][T3].
- **Direct the camera:** one continuous move, no cuts, and never reverse direction across a seam. Reversal is "the #1 cause of stutter", and the scrub also plays backwards [T7].
- **Keep the native resolution.** Upscale before extraction, never in the encode [T7]. Put no text, letters or logos in the frames [T7].
- **No local video model here.** Wan2.1 FLF2V (Apache-2.0) needs about 8 GB of VRAM (10-generative-providers.md). This machine has an Intel Iris Xe and no NVIDIA GPU (`lspci`), so that path isn't practical here.

**B. LOCAL: Blender 5.2.2 Cycles (the default for products and spaces).**
- **Why it's the default:** a path-traced turntable, exploded view or camera path has none of the AI drift problem, because the geometry is fixed (06 §8.2).
- **Sources:** procedural geometry or a glTF model, lit by a **Poly Haven CC0** HDRI, which allows commercial use without attribution [A3].
- **Measured on this laptop:** CPU, 8 threads, the default scene at 1920×1080 with 64 samples and the denoiser took **26.8 s per frame** (2026-11-08). So 144 frames of even a trivial scene take about 64 minutes. Do drafts at 960×540 with 16 samples, and render finals overnight with `--skip-existing` (recipe `blender-turntable`).

**C. Token-bound generative scenery via `deos frames render` (abstract brand worlds, backgrounds).**
- **What it does:** a Playwright page draws frame `i` of `n` deterministically. The engine screenshots each frame to `f_0000.png …`. It uses SwiftShader software GL, so WebGL works, slowly (media.ts).
- **The contract:**
  - the page sets `window.deosSceneReady = true`;
  - it exposes `window.deosRenderFrame(i, n)` (which may be async);
  - it uses no wall clock and no unseeded `Math.random`;
  - any page error fails the render.
- **Token-bound:** it reads `--color-*` tokens from the built tokens CSS, so the scenery can never drift off-palette.
- **Verified:** a 3-frame canvas scene rendered and encoded locally.

**D. Encoding with `deos frames`.**
- **`encode <pngDir>`** writes `desktop/` and `mobile/` WebP sets plus a `manifest.json` of the form `{count, format, sets:{desktop:{width,height,bytes,files}}}`. The defaults are q72 and 1920 px; `--every 2` halves the frame count.
- **`extract <video>`** runs ffmpeg → PNG → encode in one step, at 24 fps by default.
- **`scroll-sequence.js` reads this manifest directly** (`fromEngine`, scroll-sequence.js:63).
- **Never pass a `--width` larger than the source.** The manifest records the *requested* width, not the encoded one (media.ts uses `withoutEnlargement`), so a source narrower than `--width` produces the wrong aspect ratio (scroll-sequence README).
- **Transparent (RGBA) frames** are flattened onto the section's `--seq-bg` before drawing, so set that variable to the section colour.
- **The `--mobile-width` set is a downscale of the same landscape art.** For portrait art, render or extract a separate portrait source and encode it on its own.

### CSS scroll-driven animations
`animation-timeline: scroll()/view()`, `animation-range` and `view-timeline` ship in Chrome/Edge 115, Safari 26 and **Firefox 159 (released 2026-10-27)**, per BCD 8.1.8. That makes them newly Baseline. The local MWG 0.0.194 snapshot predates Firefox 159 and still lists it as unsupported, so keep `@supports (animation-timeline: view())`.
- **Use them for** everything that is *not* frame drawing: parallax plates, captions, progress bars, sticky-stack recede, and sprite sequences of at most 24–30 frames (06 §2.3).
- **Limits:** they run on the compositor [I8], but CSS cannot draw into a canvas.
- **Reduced motion:** the global `.01ms` reduced-motion guard does **not** stop them (verified; `motion/motion-principles`). Gate them with `prefers-reduced-motion: no-preference`.

### GSAP ScrollTrigger and Lenis
- **GSAP 3.15.1:**
  - **Licence:** free for commercial use **including every plugin** since 3.13 (2025-04-30): ScrollTrigger, SplitText, ScrollSmoother, MorphSVG [I12] (07 §3.2). It is a **proprietary licence**, not OSI: package.json says "Standard 'no charge' license" at gsap.com/standard-license. Building no-code visual animation tools that compete with Webflow needs written permission (07 §3.2).
  - **Measured size:** `gsap.min.js` is 73.4 KB (28.4 KB gzipped) and `ScrollTrigger.min.js` is 44.7 KB (18.0 KB gzipped).
- **Choose GSAP when** a timeline coordinates several elements with pins, labels, snapping or canvas drawing. Use CSS timelines for independent per-element effects. Use Motion (MIT) or anime.js v4 (MIT, which has a Three.js adapter) when the licence matters (07 §3.3).
- **Lenis 1.3.27 (MIT):**
  - **Measured size:** `lenis.min.js` is 18.4 KB (5.4 KB gzipped).
  - **Defaults:** `lerp` 0.1. `respectReducedMotion: true` forces `lerp` to 1 under `reduce`.
  - **CSS:** import `lenis/dist/lenis.css`.
  - **Use it only** when gliding scroll is part of the brand (the calm or cinematic profiles). Jurors read a default Lenis as a trope [Q2], and one studio turned Lenis off on mobile (07 §3.1).
  - **Never use it** on documentation, form-heavy or technical brands.
- **One clock:** drive Lenis from `gsap.ticker` and call `ScrollTrigger.update` on Lenis' scroll event (Lenis README). Run in Chromium 158: a scrubbed tween sat at exactly 50% at mid-range, with no errors.

### Depth with layers, and CSS 3D
- **Multi-plane parallax:**
  - **Planes and drift:** 3–5 planes. Drift ranges from about 6 vh on far planes to about 26 vh on near ones (06 §3.1).
  - **Over-scan:** each plate over-scans by at least its drift distance.
  - **Match light and grain across the planes**, or the result looks like a collage. Never drift text.
  - **Mobile:** cut the drift by about 50%. **Reduced motion:** static.
- **Cut-outs:**
  - **Tooling:** `rembg` is **not installed** (06 §0.2). Install it with `pip install "rembg[cpu,cli]"`, then run `rembg i -m birefnet-general -a in.jpg out.png` [D8].
  - **Layer order:** plate → behind-text → subject → on-top text [D11].
  - **Type:** the headline must be heavy; "thin script vanishes behind hair" [D11].
  - **Shadow:** `drop-shadow()` in the plate's light direction.
- **CSS 3D:**
  - **Perspective** about 1000–1200 px, **tilt ≤ 8°**, lerp 0.05–0.08, fine pointers only (06 §3.2).
  - **The shadow moves opposite the tilt.**
  - **Flattening:** an ancestor's `overflow` or `filter` flattens `preserve-3d` (specifics UNVERIFIED). Test in the target browsers.

### Three.js, React Three Fiber, Spline
| Choose | When | Must have | Cheap tells |
|---|---|---|---|
| **Pre-rendered sequence** (Blender or `deos frames render`) | the camera path is fixed, even if the object is 3D | poster; mobile portrait tier | drift, seams, a rectangle around the subject |
| **Three.js** (0.187.0) | free rotation or configuration; one shared render loop with GSAP and Lenis (Trionn skipped R3F for this reason, 07 §3.1) | an HDRI environment (Poly Haven CC0); glTF with compressed textures (UNVERIFIED this session); demand rendering | grey default material with no env map; orbit controls on a marketing hero |
| **R3F** (9.8.2, React 19) | the site is already React or Next and the scene has state | `frameloop="demand"` plus `invalidate()`; instancing; a few hundred draw calls, 1000 at most; `<PerformanceMonitor>` with adaptive DPR [D6] | fps drops on juror devices: "beauty that drops frames doesn't place" [Q1] |
| **Spline** | a quick interactive object, a prototype, or a SaaS hero where no 3D developer exists | lazy load behind a poster (one team went from Lighthouse 30 to 90) and the Export-panel performance audit; no "Ambient Shadows" [D7] | a 1–2 s init pop-in; a stock community scene; default lighting |

**Mobile:** cap the DPR at 1–1.5 and drop postprocessing, or swap in the sequence or poster. **Reduced motion:** a single frame with no autorotate, or the poster (06 §3.5).

### Waves, fluid and shader backgrounds
| | Cheap (template) | Premium |
|---|---|---|
| **Idea** | a stock fluid or blob demo; a copied Stripe mesh ("endlessly copied, never matched", 06 §4.8); the "generic shader demo" anti-pattern (10-generative-providers.md) | the motion *means* something for the brand: a tide line for a coastal hotel, contours for an architect, a flow field for logistics |
| **Colour** | the demo's default palette, a purple-blue gradient | sampled from the `--color-*` tokens in OKLCH, with one accent |
| **Tempo** | fast, high amplitude, always on | slow (a cycle of 10 s or more, DERIVED), low amplitude; paused off-screen, when `document.hidden` and under reduce |
| **Cost** | full-screen at DPR 2, 60 fps, on battery | DPR 1 or half resolution plus grain; or pre-rendered to a short loop or sequence with `deos frames render` |

The tiers, from cheapest to most expensive:
1. A CSS gradient plus SVG `feTurbulence` grain (no JS; above opacity .5 it reads as static, 06 §4.8).
2. Canvas 2D lines (`scenery-contours`, `scenery-flowfield`).
3. One full-screen fragment shader.
4. A full WebGL scene.

### The gimmick test (answer each question with yes or no)
1. Does it show what the business sells or does (06 §2.2)?
2. Would it look wrong if swapped onto a competitor's site (the "couldn't be swapped onto any other brand" test, [Q2])?
3. Can a visitor reach the menu, prices, booking and hours without watching it [T9]?
4. Is it the only signature moment on the page?
5. Does it have a designed reduced-motion still and a portrait mobile tier?
6. Is it within budget: poster ≤ 200 KB, sequence ≤ 10 MB deferred, 60 fps on a mid-range laptop [Q3]?
7. Does it read well when scrubbed in reverse [T7]?
8. Are the frames free of text, drift, seams and background rectangles (06 §2.9)?
9. Would a well-art-directed still be *worse*?

**Two or more "no" answers mean cut it, or downgrade it one tier.** Downgrade sequence → parallax → still, or WebGL → pre-rendered → CSS.

## Recipes

### ffmpeg 8.0.1 (each command was run locally on 2026-11-08 against a synthetic 1080p/24 clip)
Output sizes from a noisy test pattern are not representative, so don't quote them.
```bash
# Inspect the clip. Observed: 1920x1080, 24/1, nb_frames=144, duration=6
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,nb_frames,duration -of default=nw=1 hero.mp4
# Trim the AI "settle" frames at head and tail (re-encode near-lossless). Observed: 135 frames
ffmpeg -ss 0.20 -i hero.mp4 -t 5.6 -an -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p hero-trim.mp4
# Desktop tier: 24 fps, 1920 wide, WebP q82
mkdir -p d && ffmpeg -i hero-trim.mp4 -vf "fps=24,scale=1920:-2:flags=lanczos" -c:v libwebp -quality 82 -compression_level 6 -preset photo d/f_%04d.webp
# Mobile tier: 12 fps, from a PORTRAIT master (hero-portrait.mp4), 720 wide
mkdir -p m && ffmpeg -i hero-portrait.mp4 -vf "fps=12,scale=720:-2:flags=lanczos" -c:v libwebp -quality 76 -compression_level 6 -preset photo m/f_%04d.webp
# Poster: the end state (the hero state) and the start state
ffmpeg -v error -sseof -0.15 -i hero-trim.mp4 -frames:v 1 -q:v 2 poster-end.jpg
ffmpeg -v error -ss 0 -i hero-trim.mp4 -frames:v 1 -q:v 2 poster-start.jpg
# AVIF poster still (libaom-av1; libsvtav1 also works but logs verbosely)
ffmpeg -v error -i poster-end.jpg -c:v libaom-av1 -still-picture 1 -crf 32 -cpu-used 4 poster-end.avif
# Video-scrub encodes. ffprobe showed keyframes at 0.000, 0.333, 0.667 s (every 8 frames)
ffmpeg -i hero.mp4 -an -vf "unsharp=5:5:0.8:5:5:0.0" -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -g 8 -keyint_min 8 -sc_threshold 0 -movflags +faststart hero-scrub.mp4
ffmpeg -i hero.mp4 -an -c:v libvpx-vp9 -b:v 0 -crf 34 -g 8 -row-mt 1 -deadline good -cpu-used 4 hero-scrub.webm
ffprobe -v error -select_streams v:0 -skip_frame nokey -show_entries frame=pts_time -of csv=p=0 hero-scrub.mp4 | head
# Blender or scene PNGs → preview MP4, to review motion before encoding frames (f_0001… numbering is auto-detected)
ffmpeg -framerate 24 -i frames/f_%04d.png -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart preview.mp4
# Review sheet: 12 frames on one image, for the critic or for drift and seam checks. Observed: 1920x360
ffmpeg -i hero-trim.mp4 -vf "fps=2,scale=320:-2,tile=6x2" -frames:v 1 contact.jpg
# Sprite for a CSS steps() sequence: 24 frames × 480 px = 11520 px wide (WebP's limit is 16383 px, UNVERIFIED)
ffmpeg -i hero-trim.mp4 -vf "fps=24/5.6,scale=480:-2,tile=24x1" -frames:v 1 sprite.png
```
**Transparent frames:** `ffmpeg -i cut.png -c:v libwebp -quality 80 out.webp` keeps the alpha channel. A pixel check confirmed it: the subject stayed at alpha 255 and the background at 0.

### Blender 5.2.2 (CLI flags checked with `blender --help`; renders run locally)
```bash
# '#' pads the frame number; '//' is relative to the .blend; -a must come last (arguments run in order)
blender -b scene.blend -E CYCLES -o //frames/f_#### -F PNG -s 1 -e 144 -a
# Draft pass without editing the file (python-expr runs before -a)
blender -b scene.blend -E CYCLES --python-expr "import bpy; s=bpy.context.scene; s.render.resolution_x=960; s.render.resolution_y=540; s.cycles.samples=16" -o //frames/f_#### -F PNG -a
# GPU, when present: append -- --cycles-device OPTIX|CUDA|HIP|ONEAPI|METAL (this machine renders on the CPU)
# From a glTF with no .blend: recipe blender-turntable (Cycles, AgX, fixed seed, PNG plus turntable.json)
blender -b --factory-startup -P .design-engineering/recipes/blender-turntable/render_turntable.py -- \
  --model product.glb --hdri studio.hdr --frames 144 --res 1920x1080 --samples 128 --orbit 360 --elevation 12 --out frames/
```
Render **PNG masters** and encode the tiers afterwards. Blender can also write WEBP and AVIF directly (06 §0.2), but then there is no lossless master to re-encode from. For an exploded view, keyframe the parts in the .blend. Add `--save-blend` to the turntable to art-direct the generated scene.

### Token-bound scene for `deos frames render` (rendered locally: 4 frames, 480×270, no page errors)
```html
<!doctype html><link rel="stylesheet" href="/design/build/tokens.css">
<style>html,body{margin:0;height:100%;background:var(--color-ink-900)}canvas{display:block;width:100vw;height:100vh}</style>
<canvas id="c"></canvas>
<script type="module">
const c = document.getElementById('c'), x = c.getContext('2d');
const tok = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
c.width = innerWidth; c.height = innerHeight;
window.deosRenderFrame = (i, n) => {           // deterministic: a function of i/n only
  const t = i / n;                             // loop: i/n (frame n = frame 0). Start→end scrub: i/(n-1)
  x.fillStyle = tok('--color-ink-900'); x.fillRect(0, 0, c.width, c.height);
  x.strokeStyle = tok('--color-accent-400'); x.lineWidth = 2;
  for (let row = 0; row < 12; row++) {
    x.beginPath();
    for (let px = 0; px <= c.width; px += 6) {
      const y = c.height * (0.3 + row * 0.05) + Math.sin(px * 0.006 + row * 0.7 + t * Math.PI * 2) * 18;
      px ? x.lineTo(px, y) : x.moveTo(px, y);
    }
    x.stroke();
  }
};
window.deosSceneReady = true;
</script>
```
```bash
deos frames render design/scenes/tide.html --out .deos/frames/tide --frames 144 --size 1920x1080   # or: npm run deos -- frames …
deos frames encode .deos/frames/tide/png --out public/seq/tide --width 1920 --mobile-width 900 --quality 72
deos frames extract hero.mp4 --out public/seq/hero --fps 24 --width 1920 --mobile-width 900        # video → tiers in one step
```

### Mount the encoded set with `scroll-sequence`
`mountSequence` reads the `deos frames` manifest directly: its `fromEngine()` maps `sets.*.files` to `frames` (scroll-sequence.js:63). recipes-builder verified the full path: Blender PNGs → `deos frames encode` → canvas, 24 of 24 frames per tier, no errors.
```js
import { mountSequence } from './scroll-sequence.js';   // recipe: markup is [data-seq] > [data-seq-stage] > img[data-seq-poster] + canvas
mountSequence(document.querySelector('[data-seq]'), { manifest: '/seq/tide/manifest.json' });
```

### GSAP and Lenis on one clock (run in Chromium 158; no errors)
```js
import Lenis from 'lenis'; import 'lenis/dist/lenis.css';
import { gsap } from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const lenis = new Lenis();                      // lerp 0.1; under reduce it tracks the input 1:1
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
ScrollTrigger.config({ ignoreMobileResize: true }); // URL-bar resizes don't re-measure [I3]
```
Draw sequence frames from the tween's `onUpdate` with `snap: 'frame'`, `scrub: 0.5` and `pin: true` (06 §2.5). After the priority pass loads, call `ScrollTrigger.refresh()`.

### Atmosphere tier 1 (no JS; rendered in Chromium 158 with no errors)
```css
.atmos { position: relative; isolation: isolate;
  background: radial-gradient(120% 80% at 18% 0%, var(--color-accent-300), transparent 60%),
              linear-gradient(var(--color-ink-700), var(--color-ink-900)); }
.atmos::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .3; mix-blend-mode: soft-light;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
```

## Failure modes → fixes
| Symptom | Cause → fix |
|---|---|
| A visible rectangle around the product | The frame background ≠ the section background. Match it, or knock it out [T1][T7] |
| The product morphs, hands are wrong, the light jumps | AI drift. Lock both endpoints and regenerate; or switch to Blender, where geometry is fixed [T5] |
| Stutter or a hard cut at seams | The camera reverses or pulls back across a seam. Build each seam from the actual last rendered frame [T7] |
| Blank or flickering canvas | Missing or transparent frames, mismatched sizes, or a container measured at 0 px. Draw the nearest decoded frame [I3] |
| Scrub frozen on frame 0 | The host doesn't answer Range requests with 206. Blob-load the clip; check with `curl -sI -H 'Range: bytes=0-99'` |
| Phone tab crashes or reloads | Every frame decoded at full size. Decode at the drawn size within a memory budget; use the mobile tier |
| Takes forever to scrub through | Too many px per frame or too many frames. Aim for 25–50 px and a 3–5 viewport-height pin |
| Soft image on a 27" display | A 720p or 1080p source stretched. Upscale before extraction, or constrain the display size [T1][T7] |
| Mobile shows a cropped sliver of the landscape film | Ship portrait art for the mobile tier [T7] |
| Parallax edge exposed mid-drift | Over-scan each plate by at least its drift distance (06 §3.1) |
| Cut-out halos, or a subject floating on the plate | Use alpha matting (`-a`); add a contact shadow in the plate's light direction |
| WebGL hero at 40 fps, fans spinning | DPR uncapped, no demand loop. Cap the DPR at 1.5, render on demand, pause off-screen; or pre-render |
| The scenery looks like a CodePen demo | No brand idea, demo palette. Tie the motif to the business and colour it from tokens |

## Critic checks
- [art_direction] The scroll film or 3D object shows what the business sells or does, and passes the gimmick test (at most one "no"). Record the answers.
- [originality] There is exactly one sequence or 3D scene per page, and it would look wrong on a competitor's site. A default Lenis plus a WebGL plane plus a cursor blob is a fail [Q2].
- [imagery] In the motion strip and the `contact.jpg` review sheet: no rectangle around the subject, no morphing between frames, no seam jump, no text baked into frames, and the image is sharp at 1440 px.
- [interaction] The sequence pin spans 3–5 viewport heights (≈ 12–20 frames of a 6-viewport desktop motion strip), and every frame in the pinned stretch differs from the one before. Captions are real HTML and visible when they apply.
- [runtime_health] The poster `<img>` is visible in the first motion-strip frame. No frame shows an empty canvas. `deos capture` reports no page errors, and `deos frames render` exited cleanly.
- [performance] The LCP element is the poster (≤ 200 KB), not the canvas. Each sequence set is ≤ 10 MB (`deos frames` warns above that). A 3D scene renders on demand with its DPR capped, and the hero holds 60 fps.
- [responsive] The mobile motion strip shows portrait-composed frames (not a centre crop), a shorter pin, and parallax drift no larger than half the desktop drift.
- [accessibility] `deos capture --reduced-motion --motion` shows the poster in normal flow: no pin, no sequence download, no parallax drift, no autoplaying WebGL. The poster has an `alt` that describes the transformation's end state.
