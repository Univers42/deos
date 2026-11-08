# 06 — Premium web techniques catalog (DEOS knowledge base)

Research only. Written 2026-11-08 by a research subagent. Nothing here was built, rendered or benchmarked,
except for the small local checks listed in §0.2.

---

## 0. How to read this file

### 0.1 Evidence labels

| Label | Meaning |
|---|---|
| **[READ]** | I fetched the page and read it. WebFetch returns a model-summarised view, so quotes are short excerpts, not full text. |
| **[SNIPPET]** | Seen only through search-engine result summaries. The page itself was blocked (403, captcha or proxy) or not opened. Lower confidence. |
| **UNVERIFIED** | Training memory or my own inference. No source checked this session. |
| **DERIVED** | My engineering judgement, computed from cited numbers. A proposal, not a measurement. |

Source IDs such as [T1] or [I3] resolve in §9. YouTube itself could not be fetched: every
`youtube.com/watch` and `/oembed` request returned a Google "sorry" or 403 page. So no transcript, chapter
list or pinned comment was read directly. Video content comes only from creator blog posts written as
companions to the videos, and from one third-party summary page ([T3]).

### 0.2 Local environment facts (checked by command on 2026-11-08)

- `command -v ffmpeg` → not found. **ffmpeg is not installed.** None of the ffmpeg commands below were run.
  Their option names were checked against the ffmpeg codec docs [I6].
- `blender --version` → `Blender 5.2.2 LTS` (snap). Its Python API accepted `scene.render.engine='CYCLES'`,
  and `image_settings.file_format` accepted `'WEBP'` (default quality 90) and `'AVIF'`. The output-format
  enum is `AVIF, JPEG, OPEN_EXR, PNG, WEBP, BMP, CINEON, DPX, IRIS, JPEG2000, HDR, TARGA, TARGA_RAW, TIFF,
  OPEN_EXR_MULTILAYER, FFMPEG`.
- Pillow 12.1.1. `features.check('webp')` → True, `features.check('avif')` → False. A test palette script
  (§3.6) ran and printed the expected colours. A WebP save at `quality=80, method=6` worked.
- Also installed: Node v24.21.0, Chromium (snap), Firefox. Not installed: `cwebp`, `avifenc`, ImageMagick,
  `rembg`.

### 0.3 Policy note for the harness

Every tutorial in the YouTube wave relies on cloud generators: Higgsfield MCP, Nano Banana, Kling, Veo,
Seedance and GPT Image. Chase AI says this is because "Claude Code has no native image generation"
[T2]. The user's global rule is that data stays on their machines and no third-party service is used unless
they name it. DEOS must therefore treat AI image or video generation as **opt-in per named service**, and
must have a fully local asset path (§8).

---

## 1. What the user means: the reading checked against sources

### 1.1 What is confirmed

There is a 2025–2026 wave of "$10K website with Claude Code" content, and its core technique is the one the
caller described. Videos and posts found:

- *Claude Code + Nano Banana 2: Build 3D Scroll Websites*, Chase AI, 2026-03-01, video `QutvJAP06-A`.
  A third-party summary page showed **35.3K views** [T1][T3].
- *How to One-Shot a Scroll Animation Website With AI*, Chase AI, 2026-07-12, video `KBH8P0z2AL8` [T2].
- *Claude Code + Nano Banana 2 + Kling*, video `ZfYvv-0l9NA`, credited by ScienceBased.AI [T4].
- Titles found in search, with no view counts available: *Everyone Builds 3D Websites with Claude Code. I
  Sell Them for $10K.* (`mhIAd5lVMag`); *How to Build Stunning 3D Websites with Claude Opus 5.5 (Full
  Tutorial)* (`fSFrHISdpt8`); *Scroll World: This FREE Claude Code/Codex Skill Builds 3D Scroll Websites*
  (`R1-QPy9FUZI`); *I Built an Animated 3D Website in 10 Minutes with Claude Code* (`luh4Ov2LHZg`); and the
  Shorts `2gysSSBSLRY`, `RshyfhbaNHA` and `WqUhIZFmlCA`, the last titled "Apple-style scroll animation with
  Google Flow and Claude Code" [SNIPPET].
- Written breakdowns and the skills they ship: Rumjahn's Substack [T5]; the `scroll-cinematic-claude` skill
  [T6]; the `scroll-world` skill, whose engine source and pipeline I read [T7]; MindStudio [T8]; mavgpt.ai
  [T9]; thesoloentrepreneur.in [T10]; MCP Market [T11]; komputermechanic [T12].

The confirmed pipeline: AI still → AI image-to-video → ffmpeg frames → scroll-scrubbed canvas, with
Apple product pages as the reference [T1][T4][T6]. Claude Code extracts "~180 frames ... converts them to
WEBP, sets up the pre-loading logic, builds the scroll listener" [T1].

### 1.2 Corrections and nuances

1. **The "3D" is almost never real-time 3D.** Rumjahn: "It looks like a 3D engine. It isn't." The site has
   no WebGL, no Three.js and no model file; "my scroll wheel decides which frame appears" [T5]. mavgpt
   concedes the visual is "a rendered video or a sequence of frames" [T9].
2. **The usual input is two keyframes, not one image set rotating.** A start still and an end still feed a
   video model with first-frame and last-frame inputs, such as Kling 3.0 or Veo 3.1 [T1], or Seedance 2.0
   [T6][T7]. Proven transition concepts:
   - deconstruction, X-ray, build-from-nothing and material transition [T1];
   - a 360° spin followed by explode or reveal;
   - building or interior fly-throughs;
   - a logo morph followed by light streaks [T6].

   Two higher-end variants exist:
   - **Five-keyframe "story beats"** with four bridging clips [T5].
   - **Multi-scene "worlds"** whose seams are frame-identical. Each connector clip starts on the *actual
     rendered* last frame of the previous clip [T7].
3. **There are two playback architectures, not one.**
   - Most builds draw an **image sequence on `<canvas>`** [T1][T6][T10][T11].
   - `scroll-world` **scrubs a short-GOP MP4** by setting `video.currentTime`, with keyframes every 8 frames
     and the file loaded as a blob [T7].

   Neither is automatically lighter. mavgpt: "Do not assume an image sequence is automatically lighter"
   [T9].
4. **Typical numbers.** About 180 frames per clip [T1][T6]. One build used 6 s × 24 fps = 144 frames
   (145 exported, 33 MB) [SNIPPET, note.com]. About 400 frames for a 5–8 chapter film [T10]. One build at
   1600 px width, quality 88 [T6].
5. **The videos sell a spectacle layer, not a website.** Chase AI calls the result a "visual layer only",
   with text, CTA and conversion still to add [T2]. "$10K" and "$15K" are creator marketing. Rumjahn's
   title says $13 while his body text adds up to about $27 per site [T5]. The $15K claim has no supporting
   detail [T4]. Award jurors discount the stock version of this look: "a default Lenis scroll", "a
   boilerplate WebGL plane", "a cursor-follow blob" [Q2].
6. **"Frames of images" for a restaurant is ambiguous.** It could mean scroll image sequences, or editorial
   photo framing: galleries, framed or masked photos, real dishes. The quality sources favour the second for
   hospitality. Toimi lists stock food photography and PDF menus as anti-patterns [B1]. mavgpt's restaurant
   brief says menu, hours and address must be findable "without watching the animation", and warns against
   inventing awards, reviews or bookings [T9]. **Ask the user which they mean.**
7. **"Content dynamic" is ambiguous.** It could mean animated content or real, CMS-driven content (menus,
   rooms, seasonal changes). **Ask.**
8. **Business-specific design is the right instinct, and it is where templates fail.** The tutorials apply
   the same Apple-style start-to-end scroll to every business [T6]. Award criteria reward "an idea that
   couldn't be swapped onto any other brand" [Q2].

---

## 2. Scroll-scrubbed image sequences (technique 1)

### 2.1 What it is

A pinned (sticky) section holds a `<canvas>`. Scroll progress through a tall wrapper (for example 300vh)
maps to a frame index. The engine draws that frame to the canvas, so scrolling backwards plays in reverse
[I3]. Apple's AirPods Pro page is the canonical example. A public CodePen loads Apple's own numbered JPG
frames from `apple.com/.../anim/sequence/large/01-hero-lightpass/0001.jpg` [SNIPPET, I2].

### 2.2 When it fits, and when it is a gimmick

**It fits** when there is **one physical object or space whose transformation is the story**:

- a product exploding into parts or seen in X-ray (hardware, watches, sneakers, perfume, headphones) [T1][T6];
- a building assembling, or a fly-through (architecture, real estate, hotels) [T1][T6];
- a dish assembling (only for brands whose identity is the dish, such as a signature burger) [T6][SNIPPET, Medium Burger Lab].

Use it as **one signature moment** per site: "Not 20 effects; one unforgettable one" [Q3].

**It is a gimmick when:**

- the sequence shows nothing the business sells (abstract fluid for a law firm);
- it replaces information the visitor came for (menu, prices, booking, hours) [T9];
- it is a second or third sequence on the same page;
- the same AI-default look ships for every client, which jurors read as a generic trope [Q2];
- the subject must be accurate. For real garments: "Use exact product photography where accuracy matters
  more than motion" [T9].

### 2.3 Choosing the playback engine

| Engine | Use when | Pros | Cons | Sources |
|---|---|---|---|---|
| **Canvas + custom rAF scroll handler** (vanilla) | Zero-dependency builds, one sequence | Full control, ~80 lines, no library | You own pinning, resize and smoothing | [I3][I4][T7] |
| **Canvas + GSAP ScrollTrigger** (`pin`, `scrub`, `snap:"frame"`) | Sequence is part of a larger timeline (captions, pins, other tweens) | Pinning and refresh solved; `scrub: 0.5` smoothing. **GSAP is free for commercial use since 3.13, 2025-04-30**, including ScrollTrigger, ScrollSmoother and SplitText | ~70 KB+ dependency (UNVERIFIED size); must sync with Lenis if used | [I1][I2][I3][I12] |
| **Native CSS scroll-driven animation** (`animation-timeline: scroll()/view()`) | DOM layers around the canvas (captions, parallax plates, progress) and **small sprite-sheet sequences (≤ ~24–30 frames)** | Runs on the compositor and is unaffected by main-thread JS. **Baseline since Oct 2026**: Chrome/Edge 115, Safari 26.0, Firefox 159, 89.12% global usage | CSS cannot draw into a canvas; big sequences need JS; keep an `@supports` fallback because users update slowly | [I7][I8][I9] |
| **Short-GOP MP4 scrubbed via `video.currentTime`** | Long, multi-scene films where 400+ image files would be heavy | One file per scene; native decode; blob-loaded so seeking works without HTTP range requests | Seek jitter (worse in reverse and on iOS); must encode with `-g 8` or tighter; whole file downloads before scrubbing | [T7][I4] |

**DEOS default (DERIVED):**

- Canvas plus a vanilla rAF engine for a single hero sequence.
- GSAP when the page already uses it for choreography.
- Native CSS for everything that is *not* the frame-drawing: plates, captions, stacking.
- Video scrub only for chains of more than about 3 scenes.

### 2.4 Asset pipeline: AI video → ffmpeg → frames

**Generation rules from the tutorials:**

1. **The background must match the section.** Generate the product on a solid background that equals the
   page section colour. "The background color of your image MUST match the background color of your website
   section" [T1]. Alternatively, knock out the background [T7].
2. **Lock both ends with keyframes.** Do not chop one long video. "By second eight the character isn't the
   same person anymore" [T5].
3. **Review cheap stills before buying expensive video.** One example: 2 credits per keyframe against 72
   per clip [T5].
4. **Keep transitions simple.** No complex twisting or spinning. Turn the prompt enhancer off [T1][T3].
   One continuous camera move, no cuts [T7][T9].
5. **Camera direction.** Never reverse direction across a seam: "the #1 cause of stutter" is an end-image
   that forces a pull-back [T7]. Scrubbing plays in reverse too, so the motion must read well both ways
   [T7].
6. **Native resolution, never upscaled in the encode.** Kling 3.0 std returned 720p in testing; Seedance
   std renders about 1080p [T7]. On large monitors, upscale *before* extraction or constrain the display
   size [T1].
7. **No text in frames.** Text baked into frames is invisible to search engines and screen readers. Put real
   HTML over or beside the canvas [I4]. The scroll-world still prompts end with "No text, no letters, no
   logos" [T7].

**Commands.** These were not executed here because ffmpeg is absent (§0.2). The libwebp options
`-quality` (0–100), `-compression_level` (0–6) and `-preset` (none, default, picture, photo, drawing, icon,
text) were checked in [I6].

```bash
# 0) Inspect the clip: resolution, fps, frame count, duration
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,r_frame_rate,nb_frames,duration -of default=nw=1 hero.mp4

# 1) Optional: trim the AI "settle" frames at head and tail. Re-encode at high quality to avoid generation loss.
ffmpeg -ss 0.20 -i hero.mp4 -t 5.6 -an -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p hero-trim.mp4

# 2) Desktop tier: 24 fps, 1920 px wide, WebP. Pattern from [I5]; option names from [I6].
#    "-2" keeps the aspect ratio with an even height [I5].
mkdir -p frames/d
ffmpeg -i hero-trim.mp4 -vf "fps=24,scale=1920:-2:flags=lanczos" \
  -c:v libwebp -quality 82 -compression_level 6 -preset photo frames/d/f_%04d.webp

# 3) Mobile tier: half the frames (12 fps), 960 px wide [I5][I3]
mkdir -p frames/m
ffmpeg -i hero-trim.mp4 -vf "fps=12,scale=960:-2:flags=lanczos" \
  -c:v libwebp -quality 78 -compression_level 6 -preset photo frames/m/f_%04d.webp

# 4) Poster and reduced-motion stills: first frame and the frame ~0.15 s before the end [T7]
ffmpeg -v error -ss 0 -i hero-trim.mp4 -frames:v 1 -q:v 2 poster-start.jpg
ffmpeg -v error -sseof -0.15 -i hero-trim.mp4 -frames:v 1 -q:v 2 poster-end.jpg

# 5) If this ffmpeg build lacks libwebp: export lossless PNG, then convert with cwebp -q 80 [I3]
#    or with Pillow (installed locally, see §8.4)
mkdir -p frames/png
ffmpeg -i hero-trim.mp4 -vf "fps=24,scale=1920:-2:flags=lanczos" frames/png/f_%04d.png

# 6) Video-scrub alternative: seek-friendly H.264, flags from scroll-world pipeline.md [T7]
ffmpeg -v error -y -i hero.mp4 -an -vf "unsharp=5:5:0.8:5:5:0.0" \
  -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -g 8 -keyint_min 8 -sc_threshold 0 \
  -movflags +faststart hero-scrub.mp4
#    Mobile [T7]: -vf "scale=-2:720,unsharp=5:5:0.6:5:5:0.0" -g 4 -keyint_min 4 -crf 23 → hero-scrub-m.mp4
#    If phones still stutter: GOP 2 or 1, CRF 24–26, or 600 px high [T7].
#    Some sources suggest -g 1 / -g 2 for scrubbing [I4].

# 7) Single-row sprite sheet for a tiny native-CSS sequence: pick fps so that fps × duration = 24
ffmpeg -i hero-trim.mp4 -vf "fps=4,scale=480:-2,tile=24x1" -frames:v 1 sprite.png   # UNVERIFIED: tile filter not run here
```

**AVIF.**

- ffmpeg documents `libaom-av1` (`crf` 0–63, `cpu-used` 0–8) and `libsvtav1` (`crf` 0–63, `preset`
  0–13) [I6]. The exact still-image `.avif` invocation was **not** verified.
- Blender 5.2.2 can write AVIF directly (§0.2).
- Decode cost is **contested.** One test found WebP and AVIF both at 4–8 ms per 1280×800 image. Another
  claimed AVIF is about 2.4× slower at 1080p [I13]. gsapvault advises WebP q80 because "AVIF ... decodes
  more slowly" [I3].
- DEOS default: **WebP for sequences, AVIF for single hero stills** in `<picture>`. Measure on the target
  device before switching.

**Sprites versus individual files.**

- Individual numbered files allow progressive, prioritised loading (stride-8 first) and partial playback
  [I3]. This is the default.
- Sprite sheets suit only tiny sequences driven by CSS `steps()` [I9]. A large sprite is one huge decode,
  with no progressive load and no per-frame cache control (DERIVED). WebP also has a maximum dimension of
  16383 px (UNVERIFIED).

### 2.5 Runtime recipe

**Markup and CSS (sticky, not hijacked):**

```html
<section class="seq" style="--seq-h: 300vh" aria-label="The headphones, deconstructed">
  <div class="seq__stage">
    <img class="seq__poster" src="poster-end.avif" alt="Headphones shown as an exploded view of their parts"
         width="1920" height="1080" fetchpriority="high">
    <canvas class="seq__canvas" aria-hidden="true"></canvas>
    <!-- real HTML captions here, never text baked into frames [I4] -->
  </div>
</section>
```

```css
.seq        { height: var(--seq-h); position: relative; }
.seq__stage { position: sticky; top: 0; height: 100svh; overflow: clip; } /* svh: URL bar does not resize it [I3] */
.seq__canvas, .seq__poster { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.seq__canvas { opacity: 0; } .seq.is-ready .seq__canvas { opacity: 1; }    /* poster shows until frames arrive [I3] */
/* Avoid overflow:hidden on ancestors: it breaks sticky [U3]. A transformed ancestor breaks fixed pinning [I3]. */
```

**Vanilla engine.** A reference sketch synthesised from [I3][I4][T7]. Not executed.

```js
export function mountSequence(section, urls) {
  const canvas = section.querySelector('.seq__canvas');
  const ctx = canvas.getContext('2d', { alpha: false });          // opaque frames avoid flicker [I3]
  const imgs = new Array(urls.length);
  let target = 0, current = 0, drawn = -1, raf = 0;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;                                             // poster stays; no pin, no preload [I3][T7]

  function resize() {                                             // device pixels, DPR capped at 2 [I3][I4]
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    drawn = -1; draw(Math.round(current));
  }
  function nearest(i) {                                           // never draw a gap [I3]
    for (let d = 0; d < urls.length; d++) {
      if (imgs[i - d]) return i - d;
      if (imgs[i + d]) return i + d;
    }
    return -1;
  }
  function draw(i) {
    const k = nearest(i); if (k < 0 || k === drawn) return;       // skip redundant draws [I3]
    const img = imgs[k], cw = canvas.width, ch = canvas.height;
    const ir = img.naturalWidth / img.naturalHeight, cr = cw / ch;
    let sw = img.naturalWidth, sh = img.naturalHeight, sx = 0, sy = 0;
    if (ir > cr) { sw = sh * cr; sx = (img.naturalWidth - sw) / 2; } else { sh = sw / cr; sy = (img.naturalHeight - sh) / 2; }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);            // cover-fit crop [I3]
    drawn = k;
  }
  async function load(i, priority) {
    const img = new Image(); img.decoding = 'async'; img.fetchPriority = priority; img.src = urls[i];
    await img.decode(); imgs[i] = img;                            // decode before the first draw [I3]
  }
  async function preload() {
    const first = []; for (let i = 0; i < urls.length; i += 8) first.push(i);  // stride 8 first [I3]
    await Promise.allSettled(first.map(i => load(i, 'high')));
    section.classList.add('is-ready'); resize();
    for (let i = 0; i < urls.length; i++) if (!imgs[i]) await load(i, 'low').catch(() => {}); // DERIVED: serial fill; use a pool of 6 for speed
  }
  function progress() {
    const r = section.getBoundingClientRect();
    return Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  }
  function tick() {
    current += (target - current) * 0.2;                          // easing; scroll-world uses 0.18 [T7]
    draw(Math.round(current));
    raf = Math.abs(target - current) > 0.01 ? requestAnimationFrame(tick) : 0;
  }
  addEventListener('scroll', () => { target = progress() * (urls.length - 1); if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
  let w = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; resize(); } }); // ignore height-only resize on mobile [I3][T7]
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); preload(); } },
    { rootMargin: '150% 0px' }).observe(section);                 // lazy window, as scroll-world uses ~1.6 vh [T7]
}
```

**GSAP variant.** Pattern from the AirPods thread and the official helper [I1][I2], with values from
gsapvault [I3]:

```js
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });               // [I3]
const state = { frame: 0 };
gsap.to(state, {
  frame: urls.length - 1, snap: 'frame', ease: 'none',
  onUpdate: () => draw(state.frame),                              // use the tween's onUpdate, not ScrollTrigger's [I2]
  scrollTrigger: { trigger: '.seq', start: 'top top', end: () => '+=' + urls.length * 30, // ~30 px per frame [I3]
                   scrub: 0.5, pin: true, invalidateOnRefresh: true },
});
// After preload: ScrollTrigger.refresh(); ScrollTrigger.sort();   [I3]
```

**Lenis.** Use it only if smooth scroll is part of the brand feel. Sync it with GSAP as follows [I11]:
`lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);`.
Lenis respects `prefers-reduced-motion` by default (`respectReducedMotion: true`) and keeps native scroll,
so `position: sticky` still works [I11]. Note that an un-synced smooth scroller makes the frame index
"tremble" [I3], and jurors see a default Lenis scroll as a generic trope [Q2].

**Native CSS sprite variant** (≤ ~24 frames). Pattern from [I9]; ordering and duration rules from [I7]:

```css
.flip { width: min(480px, 90vw); aspect-ratio: 16 / 9;
        background: url(sprite.webp) 100% 0 / 2400% 100% no-repeat; }      /* static = last frame */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .flip { animation: flip 1ms steps(24, jump-none) both;   /* 1ms: Firefox needs a non-zero duration */
            animation-timeline: view();                       /* must come AFTER the shorthand */
            animation-range: contain 0% contain 100%; }
  }
}
@keyframes flip { from { background-position: 0% 0; } to { background-position: 100% 0; } }
```

**Video-scrub core,** from `scroll-world/scrub-engine.js` [T7]:

- Per frame: `s.cur += (s.target - s.cur) * (reduce ? 1 : 0.18)`.
- Skip the seek while `video.seeking`, or when the change is under 0.008 s (desktop) or 0.02 s (touch).
- Load clips as Blob object URLs when within 1.6 viewport heights, so a host without byte-range support
  does not freeze on frame 0.
- Reveal the video on its first `seeked` event; until then the poster stays.
- Crossfade seams over 0.12 vh with smoothstep.
- Two bugs I found reading it: object URLs are never revoked, and particles are gated only by
  `pointer: coarse` [T7].

### 2.6 Performance budget

These figures come from [I3] unless marked otherwise:

- **Decoded memory is width × height × 4 bytes, regardless of file size.**
  - 1600×900 ≈ 5.8 MB per frame, so 90 frames exceed 500 MB.
  - 960×540 × 45 frames ≈ 93 MB.
  - A 1920×1080 ImageBitmap holds about 8 MB [I3].
  - So 144 frames at 1920×1080 would be about 1.19 GB if all were held decoded (DERIVED).
  - Do **not** `createImageBitmap` every frame at full resolution. Use `<img>` objects, or a sliding window
    of ImageBitmaps decoded at drawn size (`resizeWidth` is Baseline [I10]) and `bitmap.close()` the rest
    (DERIVED).
- **Download weight:** about 40–80 KB per frame for a product on a plain background, several times more for
  photographic scenes.
- **Pacing:** about 25–50 px of scroll per frame. Under 25 px, flicks skip frames; over 50 px, playback
  feels stalled. The first Chase AI pass needed about 8 heavy scrolls and was sped up [T1].
- **Images versus video:** under about 100 frames where precision matters, use images; longer clips suit
  scrubbed video. If weight grows, cut frames before quality.

**Award-level page targets** [Q3]: LCP < 1.5 s, CLS < 0.05, INP < 100 ms, page weight < 3 MB, 60 fps
sustained. A sequence will exceed 3 MB, so it must be **deferred weight**, kept off the LCP path. The LCP
element is the poster `<img>`.

**DEOS proposed budget (DERIVED, unmeasured):**

| Tier | Frames | Width | Format | Total |
|---|---|---|---|---|
| Desktop | ≤ 150 | ≤ 1920 (1600 if not full-bleed) | WebP q75–82 | ≤ 8 MB; first stride-8 pass ≤ 1.2 MB |
| Mobile | ≤ 72 | 720–960, DPR ≤ 2 | WebP q72–78 | ≤ 3 MB |
| Poster (LCP) | 1 | 1920 | AVIF/WebP | ≤ 200 KB |

### 2.7 Mobile fallback

- **Pick one tier at load** from container width × capped DPR, and keep it for the page's lifetime [I3][I4].
- **Use separate portrait art.** The mobile chain should be "composed for phones, not a crop of the
  landscape film". Never ship the centre crop by default [T7]. The cheap option is crop-safe framing, with
  the subject centred and margins kept [T2].
- **Height-only resizes** (URL bar movement) are ignored, and `100svh` is used [I3][T7].
- **iOS:** keep the still as a poster, prime videos on first touch, and use safe-area insets with
  `viewport-fit=cover` [T7].
- Older phones may stutter when scrolled aggressively [T1].

### 2.8 prefers-reduced-motion

- No pin and no preload. Show one key frame, the midpoint [I3] or the "hero state" end frame (DERIVED), with
  normal document flow.
- scroll-world returns before fetching any clip, cross-dissolves stills, snaps smoothing to 1 and seeds no
  particles [T7].
- Lenis turns smoothing off [I11].
- Award-level sites ship a reduced-motion fallback [Q1][Q2].

### 2.9 Failure modes that look cheap

| Symptom | Cause and fix | Source |
|---|---|---|
| A visible rectangle around the product | Image background ≠ section background; match it or knock it out | [T1][T7] |
| The product morphs, hands are wrong, lighting jumps | AI drift. Lock endpoints, review stills first, regenerate the asset rather than "hiding it in code" | [T5][T9] |
| Hard cuts between scenes | Seams not built from the actual rendered frames | [T2][T7] |
| Stutter at seams | Camera velocity reverses or pulls back; one video model per chain | [T7] |
| Soft image on a 27" display | 720p/1080p source stretched; upscale before extraction or constrain the size | [T1][T7] |
| Blank or flickering canvas | Missing frames, transparent frames, mismatched dimensions, a 0-px container at measure time | [I3] |
| Whole site hidden behind a "Loading 0–100%" screen | Never gate the page on the sequence; poster first | [T9] |
| Takes forever to scrub | Too many px per frame | [T1][I3] |
| "Template demo" feel | Gorgeous shell, thin copy; default Lenis plus boilerplate effects | [Q2] |
| SEO / accessibility blind spot | Text baked into frames; no `alt` on the poster | [I4] |

---

## 3. 3D layered depth (technique 2)

### 3.1 Multi-plane parallax

**What it is.** Several planes (background plate, mid-ground, subject, foreground particles or UI) move at
different rates as you scroll, which produces depth.

**When it fits:** landscapes and interiors (hotels, architecture, wellness), hero compositions, editorial
storytelling. **When it is a gimmick:** applied to every section; or on text blocks, where it hurts
readability; or when the planes are not a coherent scene (random floating blobs).

**Recipe A: pure CSS perspective** [D1][D2]

```css
.parallax { height: 100vh; overflow-x: hidden; overflow-y: auto; perspective: 1px; perspective-origin: 0 0; }
.parallax__layer       { position: absolute; inset: 0; transform-origin: 0 0; }
.parallax__layer--base { transform: translateZ(0); }
.parallax__layer--back { transform: translateZ(-1px) scale(2); }   /* scale = 1 + (-z) / perspective [D1] */
.parallax__layer--deep { transform: translateZ(-2px) scale(3); }
```

It runs mostly on the compositor [D1]. Production caveats:

- The container becomes the scroller.
- Bounding boxes can be miscomputed, causing horizontal scroll. One fix scales slightly more, e.g.
  `scale(1.02 * depth + 1.02)` [D3].
- `overflow: hidden` on a group breaks the effect [D1].

**Recipe B: native scroll-driven layer drift.** Preferred in 2026 because Baseline since Oct 2026 [I7].
Pattern from [I7][I9]:

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .plate { animation: drift 1ms linear both; animation-timeline: view(); animation-range: cover; }
    .plate--far  { --d: 6vh; }  .plate--mid { --d: 14vh; }  .plate--near { --d: 26vh; }
  }
}
@keyframes drift { from { transform: translate3d(0, var(--d), 0); } to { transform: translate3d(0, calc(var(--d) * -1), 0); } }
```

Animate only `transform` and `opacity`, which stay on the compositor. Width, height and margin pull layout
back onto the main thread [I8]. Many simultaneous scroll-driven animations still cost [I8].

**Recipe C: GSAP.** `gsap.to(plate, { yPercent: -20, ease: 'none', scrollTrigger: { scrub: true } })`
per plane. Codrops' 2025 "layered zoom" recreation of Telescope uses perspective plus Z-axis, scale and blur
with ScrollSmoother [D5].

**Budget.** 3–5 planes. Each plane is a compositor layer, so watch GPU memory on full-bleed 2× images
(DERIVED). Use `will-change: transform` only on the moving planes [T8].

**Mobile:** reduce drift distances by about 50% (DERIVED), or flatten. **Reduced motion:** the static
composition is the default (recipes B and C sit behind the media query).

**Cheap tells:**

- planes with mismatched lighting or grain (a collage look);
- planes cropped so that edges appear while drifting (the plate must over-scan by at least the drift
  distance; DERIVED);
- drift on text;
- jank from animating `top` or `background-position` instead of `transform` [I8].

### 3.2 CSS 3D perspective and pointer tilt

**What it is.** A `perspective` parent with `preserve-3d` children at different `translateZ` values. The
pointer position rotates the stage slightly.

**When it fits:** a product card, a book or package mock, a hero "object". **When it is a gimmick:** every
card on the page tilts, or the tilt is large (more than about 8°, DERIVED).

**Recipe.** Perspective of around 1000px is common [D5]. A 3D CSS cylinder used `perspective: 70vw` [D5].
Easing factor ~0.05 from the depth-map pen [D4]. Sketch (UNVERIFIED as a whole; synthesised):

```css
.stage { perspective: 1200px; }
.stage__inner { transform-style: preserve-3d; transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); }
.stage__subject { transform: translateZ(60px); }  .stage__shadow { transform: translateZ(-20px); }
```

```js
if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  // On pointermove: compute normalised x and y in [-0.5, 0.5].
  // In rAF: lerp toward the target (factor 0.05–0.08), set --rx = -y * 6deg and --ry = x * 8deg.
  // Stop the loop once settled.
}
```

**Mobile:** disable it (no hover). Device-orientation tilt needs a permission on iOS (UNVERIFIED) and is
rarely worth it. **Cheap tells:**

- a shadow that does not move opposite to the tilt (light inconsistency, §4.1);
- tilt that snaps back without easing;
- `preserve-3d` flattened by an `overflow` or `filter` on an ancestor (UNVERIFIED specifics).

### 3.3 Cut-out subject layers ("text behind subject", "subject breaks the frame")

**What it is.** The subject is isolated with alpha and layered over its own background plate. In the "text
behind" variant, a big headline sits between the plate and the subject. Layer order: background →
behind-text → subject cut-out → on-top text [D11].

**When it fits:** people (fashion, wellness, coaching), dishes or bottles (restaurants, spirits), products.
**When it is a gimmick:** the cut-out has halo edges, or the effect repeats in every section.

**Recipe.**

- **Local cut-out:** `pip install "rembg[cpu,cli]"`, then `rembg i -m birefnet-general in.jpg out.png`.
  `-a` enables alpha matting. Newer versions default to `bria-rmbg`. Models are stored in `~/.rembg/models`
  [D8]. For flat studio backgrounds, scroll-world ships `knockout.py` [T7].
- **Layering:** three absolutely positioned layers with rising `z-index` [D11]. The headline must be "large,
  bold type"; "thin script vanishes behind hair" [D11]. Add `filter: drop-shadow()` to the subject: it
  follows the alpha contour [L1]. Its direction must match the plate's light (§4.1).
- **Depth on scroll:** drift the subject slightly faster than the plate (§3.1 recipe B).

**Budget:** one transparent WebP or AVIF per subject, ideally ≤ 300 KB (DERIVED). Provide a flat composited
JPG fallback for `<noscript>` and old browsers (DERIVED).

**Cheap tells:**

- halos and fringing (use alpha matting);
- the subject's colour temperature differs from the plate's;
- a contact shadow is missing, so the subject floats;
- a cut-out of an obviously stock person.

### 3.4 Depth-map 2.5D ("fake 3D photo")

**What it is.** A greyscale depth map displaces the UVs of a single photo by pointer or scroll. The shader
core is `gl_FragColor = texture2D(originalImage, uv + mouse*depth.r);` [D4]. A variant displaces the
vertices of a subdivided plane in Three.js [D4].

**When it fits:** bringing a real still to life (a hotel terrace, a dish, an interior) when no video
exists. **Gimmick:** large amplitudes that stretch edges.

**Recipe.** The depth map can be painted by hand, or estimated automatically: "Depth Studio" runs Depth
Anything V2 in the browser [D9]. Keep the amplitude small; the reference pen scales the pointer by −0.02
[D4]. Use plain WebGL or OGL/Three.js.

**Budget:** one image plus one depth map. Pause when off-screen. **Mobile:** scroll-driven or static.
**Reduced motion:** static image. **Cheap tells:** rubber-sheet stretching at depth discontinuities (hair,
glass rims), and motion with no easing.

### 3.5 Three.js / React Three Fiber scenes

**What it is.** Real-time 3D for a product, environment or particle atmosphere.

**When it fits:**

- The concept needs **free rotation or material choice**: configurators, watch dials, sneakers, materials
  [T9].
- **Atmosphere rather than spectacle.** Iventions' Three.js scene treats each project "like a spotlit
  installation", where lighting does the craft [Q1].

**When it is a gimmick:** a "boilerplate WebGL plane" [Q2], or 3D that overwhelms the work "it's meant to
frame" [Q1].

**Recipe (R3F docs [D6]):**

- `<Canvas frameloop="demand">`, calling `invalidate()` after imperative changes.
- Share geometries and materials; use `instancedMesh` for repeats.
- Keep **draw calls to "a few hundred or less", 1000 at most**.
- Use `<Detailed>` for level of detail, and Suspense with a low-res model loading first.
- `<PerformanceMonitor onDecline onIncline>`, plus `performance.regress()` during interaction.
- Adaptive DPR via `setDpr(devicePixelRatio * performance.current)`.

Lighting: Poly Haven CC0 HDRIs [A3]. glTF with Draco/Meshopt and KTX2 textures is standard practice
(UNVERIFIED this session).

**Mobile:** cap DPR at 1–1.5, disable postprocessing, or swap in a pre-rendered sequence or poster. One
guide's suggestion: "render a static image instead of the canvas on mobile" [T8]. **Reduced motion:**
render one frame (demand loop, no autorotate), or show a poster.

**Cheap tells:**

- the default grey `MeshStandardMaterial` with no environment map;
- untextured primitives;
- orbit controls on a marketing hero;
- fps drops on jury devices: "beauty that drops frames doesn't place" [Q1].

### 3.6 Spline embeds

**What it is.** A no-code 3D scene exported as a runtime embed (`@splinetool/runtime`, `react-spline`)
[D7].

**When it fits:** quick interactive 3D objects for SaaS or tech, prototypes. **Gimmick:** a stock Spline
community scene, or a heavy scene in the hero.

**Recipe:**

- Lazy-load it. One team's Lighthouse score went from 30 to 90 after deferring the Spline script and scene
  [D7].
- A static poster image sits behind the embed.
- Run Spline's built-in **performance audit** in the Export panel (polygon count, texture memory, lights,
  real-time shadows) [D7].
- Avoid the "Ambient Shadows" post effect, called a "huge FPS killer" [D7].

**Budget:** expect about 1–2 s of initialisation even for an empty scene [D7]. A third-party agent skill
says scenes over 3 MB must be lazy-loaded via IntersectionObserver and over 8 MB simplified. That is a
practitioner rule, not official [D7]. **Mobile and reduced motion:** poster only. **Cheap tells:** the
loading pop-in, lag on integrated-GPU laptops (about 6 s to appear in one report) [D7], and default Spline
lighting.

---

## 4. Lighting and colour theory applied to UI (technique 3)

### 4.1 One consistent light source

**Principle.** "Each element on the page should be lit from the same global light source." The light is
usually above and slightly left. Every shadow shares one offset ratio; Comeau's example has the vertical
offset at 2× the horizontal [L1]. Refactoring UI's "Creating Depth" chapter makes the same point: emulate a
light source from above, raised versus inset [L2].

**DEOS token rule (DERIVED from [L1]):**

- Define the light once, e.g. `--light: top-left`. Derive every shadow offset, highlight edge, gradient
  direction and tilt shadow from it.
- An AI or stock image's key light must match: a dish lit from the right needs UI shadows that fall left.

**Gimmick check:** mixed light directions are the most common "cheap" tell after typography (UNVERIFIED as
a ranking).

### 4.2 Layered, soft and tinted shadows

**Recipe** [L1]:

- **Layer** 3–8 shadows, each with larger offset and blur.
- **Elevation:** as an element nears the viewer, offset and blur rise and opacity drops.
- **Colour-match:** black shadows desaturate. Use the background hue at lower saturation and lightness via
  `--shadow-color`.
- **Irregular shapes:** `filter: drop-shadow()` "contours the shape" [L1].
- **Two-part shadow** (Refactoring UI): a tight, darker ambient shadow plus a larger, softer direct shadow
  [L2].
- Generate tokens with Comeau's Shadow Palette Generator. It outputs `--shadow-elevation-low/medium/high`,
  the high one with 8 layers [L1].

```css
:root {
  --shadow-color: 30deg 25% 35%;  /* warm page → warm shadow (illustrative values) */
  --elev-1: 0 1px 1px hsl(var(--shadow-color) / .12), 0 2px 2px hsl(var(--shadow-color) / .12);
  --elev-2: 0 1px 1px hsl(var(--shadow-color) / .075), 0 2px 2px hsl(var(--shadow-color) / .075),
            0 4px 4px hsl(var(--shadow-color) / .075), 0 8px 8px hsl(var(--shadow-color) / .075),
            0 16px 16px hsl(var(--shadow-color) / .075);   /* layered pattern after [L1] */
}
```

**Caveats.** Do not animate layered shadows [L1]. Animate the opacity of a pseudo-element that carries the
shadow instead (UNVERIFIED technique, widely used).

**On dark UI, shadows barely read.** Show elevation with **lighter surfaces**. Material uses an overlay
that grows with elevation over a `#121212` base [L4]. Atlassian also pairs raised surfaces with shadow
tokens [L4].

### 4.3 Glow and rim light

**What it is.** A 1px inner highlight on the lit edge, plus an optional accent glow. It reads as light
catching a bevel.

**Recipe** [L3]:

```css
.card--dark { background: linear-gradient(180deg, #17181b, #121316); border: 1px solid rgb(255 255 255 / .06);
              box-shadow: inset 0 1px 0 rgb(255 255 255 / .05), 0 48px 90px -55px rgb(0 0 0 / .8); }
.btn--lit   { box-shadow: inset 0 1px 0 rgb(255 255 255 / .28), 0 2px 8px rgb(0 0 0 / .5),
                          0 0 40px var(--glow), 0 0 90px var(--glow-far); }
```

Typical highlight alphas are 0.03–0.08 on dark cards and 0.15–0.3 on buttons [L3]. Raycast-style
references: a 1px `#262a2c` border, a `#0d0d0d` card, shadow `rgba(0,0,0,.5) 0 12px 32px`, and keycaps
with an inset gradient from `#121212` to `#0d0d0d` [U4].

**When it is a gimmick:** glows on everything; purple or blue glow on a white background, which is the
"AI slop" signature [L8][Q4]. **Reduced transparency or contrast:** keep text contrast valid without the
glow.

### 4.4 Material cues (glass, paper, metal)

- **Glass:** a translucent surface with `backdrop-filter: blur()` and saturation, a 1px light edge (§4.3),
  and optionally grain (§4.8). It needs a busy *but readable* background. Contrast rules are in §5.3.
- **Paper:** a warm off-white base (luxury body text is rarely pure black or white; e.g. `#F5F0EB` on dark,
  `#333` on light [L7]), subtle grain, short soft shadows, hairline rules. Aesop's "hairlines, photography
  and type do the warmth work" [B7].
- **Metal:** brushed gradients with sharp specular bands (repeating linear or conic gradients). UNVERIFIED
  as a sourced technique. Prefer a real material render (Blender, §8) for anything larger than an
  icon or badge. Matte gold reads better than shiny gradients (`#C5A24D`, `#B8860B`) [L7].
- **Rule:** one primary material per brand. Mixing glass, paper and metal is a mood board, "not a design
  direction" [B2].

### 4.5 Colour temperature and mood

- **Warm** light (tungsten or candle, about 2700–3000 K) reads as intimate or evening: restaurants, bars,
  boutique hotels. **Cool or daylight** (about 5500–6500 K) reads as clinical, precise or technical: SaaS,
  fintech, medical. The Kelvin values are general photography knowledge, **UNVERIFIED** here.
- **DERIVED rules:**
  1. Pick one scene temperature from the brand imagery.
  2. Grade every photo and frame to it.
  3. Tint the neutrals toward it: warm greys versus cool greys, in OKLCH with low chroma toward the scene hue.
  4. Tint the shadows with the same hue (§4.2).
- Rosewood's art direction favours "images that capture natural light" [B3]. Aman leads with "slow,
  cinematic visuals" [B3].

### 4.6 Building a palette from brand imagery

1. **Extract** the dominant colours from the brand's own photos.
   - Material Color Utilities run `QuantizerCelebi.quantize(pixels, 128)` → `Score.score()` → a scheme from
     the top seed. Downscale the image first for speed. Celebi seeds with `Math.random()`, so results vary
     slightly between runs [L6].
   - Locally, with no dependency, Pillow works. This was **run here** (§0.2):

   ```python
   # palette.py — run with: python3 -I palette.py photo.jpg
   import sys
   from PIL import Image
   im = Image.open(sys.argv[1]).convert("RGB"); im.thumbnail((256, 256))
   q = im.quantize(colors=8, method=Image.Quantize.MEDIANCUT); pal = q.getpalette()
   for count, idx in sorted(q.getcolors(), reverse=True):
       r, g, b = pal[idx*3:idx*3+3]; print(f"#{r:02x}{g:02x}{b:02x}", count)
   ```

2. **Assign roles.** One dominant colour, one deep anchor, 1–2 quiet neutrals and one sharp accent.
   "Dominant colors with sharp accents outperform timid, evenly-distributed palettes" [L8]. Luxury
   variants: an anchor (black, navy, oxblood or forest) plus ivory or cream plus a restrained metallic [L7].
3. **Build ramps in OKLCH.** It gives predictable lightness, so a hue change does not break contrast, and
   it supports P3 [L5]. Include an sRGB fallback; gamut-map by hand [L5].
4. **Check contrast.** WCAG 4.5:1 for body text and 3:1 for large text and UI [U1]. Gold on black fails for
   body text; reserve it for headings and labels [L7].
5. **Save it once,** as one design file with real hex values tied to what the business does [Q4]. Mercury
   reserves its single chromatic colour, cobalt, "exclusively for the primary 'Open account' action" [B6].

### 4.7 Dark versus light luxury

| | Dark luxury | Light (warm) luxury |
|---|---|---|
| Signals | Exclusivity, night, precision, "a jewelry box" where accents catch light [L7] | Calm, craft, heritage, intellect |
| Examples | Mercury: near-black canvas, ivory text, one cobalt accent [B6]. Linear, Vercel and Raycast SaaS dark [B2]. Bars like Death & Co [B1] | Aesop: muted yellows, monochrome, hairlines [B7]. Anthropic: warm cream, serif [B2]. The Row and Aesop as "muted neutrals" luxury [L7]. Noma's muted seasonal palette [B1] |
| Risks | Pure black is harsh; gold body text fails contrast [L7]; shadows vanish, so use lighter elevated surfaces [L4] | "Empty minimalism reads as thin" [B1]; cream-on-cream convergence across luxury brands [B5] |
| Evidence quality | Practitioner opinion. No peer-reviewed conversion study was found [L7] | One unsourced user study claims light or hybrid themes were perceived as higher value [L7] |

**Rule:** choose by business and time of use. A dinner bar or nightlife venue goes dark. A breakfast café,
spa or architecture practice goes light. Fintech and devtools are dark by default; three-quarters of
design-led SaaS sites follow this per Toimi [B2]. A hybrid is valid when sections switch deliberately; Attio
moves from light to dark between sections [B2].

### 4.8 Atmosphere: grain, gradients and signature backgrounds

- **Grain:** an SVG `feTurbulence type='fractalNoise' baseFrequency≈0.65 numOctaves=3 stitchTiles='stitch'`
  over a gradient, with `mix-blend-mode: soft-light/overlay` [L9]. It also dithers gradient banding. Above
  about 0.5 opacity it reads as static [L9]. Desaturate the noise unless you want coloured specks [L9].
- **Signature gradient:** Stripe's WebGL mesh gradient (minigl). Its ScrollObserver disables it off-screen
  [L10]. Toimi: "the gradient does the heavy lifting", "endlessly copied, never matched" [B2]. Copying it
  is a tell; derive your own from the palette.
- "Create atmosphere and depth rather than defaulting to solid colors" [L8].

---

## 5. Layered UI shells (technique 4)

### 5.1 z-depth hierarchy as tokens

- Define **one ladder** that couples z-index, elevation shadow, surface lightness and blur:

  ```
  base(0) → raised(1: card) → overlay(2: sticky nav / popover) → modal(3) → toast(4)
  ```

  This is DERIVED from Refactoring UI's fixed elevation system [L2] and Material's surface overlays [L4].
- Higher means lighter on dark UI and more diffuse in shadow on light UI [L1][L4].
- **Overlap** elements to create layers: Refactoring UI's "Overlap elements to create layers" section [L2].
  Examples are an image breaking out of its card, or a card overlapping the section boundary.

### 5.2 Overlapping panels

**Recipe:** CSS grid with explicit overlapping lines, or negative margins and `translate`. Use `isolation:
isolate` on sections so `z-index` stays local (UNVERIFIED as cited; standard CSS).

**Cheap tells:** overlaps that look accidental, i.e. not aligned to the grid. "A confident grid that breaks
at exactly the right moments" is the bar [Q1].

### 5.3 Glass and blur layers

**Recipe:** `backdrop-filter: blur(8–15px) saturate(…)` on a semi-opaque fill. Put it inside
`@supports (backdrop-filter: blur(1px))` with a higher-opacity solid fallback [U1].

**Performance:** one of the most GPU-heavy CSS properties. Cost rises with radius and area; older iOS
Safari is singled out. Limit how many glass surfaces are visible at once [U1].

**Accessibility:**

- Contrast must pass both with and without the blur.
- Use a fill alpha above 0.7 for text-heavy panels.
- Avoid blur of 20px or more.
- Busy backgrounds defeat any blur [U1].
- `@media (prefers-reduced-transparency: reduce)` → opaque surfaces. It is **Chromium-only** (Chrome/Edge
  118+). Firefox has it flagged off and Safari does not support it [U2]. So also offer an opaque default on
  mobile (DERIVED).

**When it is a gimmick:** glass over a flat colour (nothing to blur); glass cards stacked three deep. The
"scroll-site" skills ship "glass cards" by default [T11][SNIPPET marketingagent], so on its own it now reads
as the tutorial look (DERIVED).

### 5.4 Sticky stacked sections

**What it is.** Cards or sections pin with `position: sticky` at stepped `top` offsets. As the next one
covers them they scale down and darken, giving physical depth without JS [U3].

**Recipe (Bramus's pure-CSS demo; per-card variant)** [U3]:

```css
.stack__card { position: sticky; top: calc(var(--stack-top, 80px) + var(--i) * 12px); }
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .stack__card > .inner { animation: recede 1ms linear both; animation-timeline: view();
                            animation-range: exit-crossing; transform-origin: 50% 0; }
  }
}
@keyframes recede { to { transform: translateY(-10px) scale(.92); filter: brightness(.8); } }
```

Typical end values: subtle is `scale(.94)` with opacity .6; dramatic is `scale(.85)` with opacity .2 [U3].
Some variants use `view(auto calc(100% - 80px))`, with the inset equal to the sticky top [U3].

**Gotcha:** "no overflow:hidden anywhere up this tree — it kills sticky AND hijacks view()" [U3]. The JS
fallback is a passive scroll listener with rAF throttling, shrinking at most about 8% [U3].

**When it fits:** case studies, rooms or suites, menu courses, feature chapters. **Gimmick:** more than
about 6 cards (scroll fatigue; DERIVED), or blur used as the recede effect on text.

### 5.5 App-shell patterns for marketing sites

- **Persistent chrome that changes state:** a nav that condenses to a pill on scroll [T11], a sticky
  booking bar "integrated without disrupting the immersive experience" (Aman) [B3], a sticky "Book a
  table".
- **Bento grids with real product UI.** Linear's tiles hold "real UI screenshots ... no icons, no
  illustrations" [B2]. Ramp formalises bento as a rule set: uniform gutters, size as hierarchy [B2].
- **Surface ladders on dark UI:** base → raised → overlay, each step lighter with a 1px hairline [U4][L4].
- **Live product as the hero.** Linear's agent claims a ticket; Attio runs an "Ask Attio" query; Mercury's
  open demo sandbox is "the primary trust artifact" [B2][B6].
- **Cheap tells** [Q4]: three equal feature cards with centred icons; a pill badge above a centred Inter
  headline; the same `rounded-2xl shadow-lg` on everything; emoji as icons; the fixed order intro →
  features → social proof → pricing → FAQ.

---

## 6. Business-specific realism (technique 5)

Award-list entries are from awwwards.com listing snippets **[SNIPPET]**, because awwwards.com blocked
fetching. I did not visit the live sites. The "principle" column for Awwwards-only entries is what the
listing described, nothing more. Inspect each before relying on it.

### 6.1 Category matrix

| | Imagery | Type | Colour | Motion | Content structure |
|---|---|---|---|---|---|
| **Restaurant** | Real dishes, room and people, candid rather than staged [B1 roundup]; or illustration for emotion with photos at conversion moments [B1] | Wordmark-led; serif or hand-made display; print-menu feel | Warm, seasonal, owned brand colour (Nando's PERi-Red) [B1] | Restrained; one flourish (Noma's live weather) [B1] | Menu as HTML (not PDF), hours, address, booking platform, per-location story [B1][T9] |
| **Hotel / resort** | Place, light and rituals; "experiences before rooms" (Six Senses) [B3] | Refined serif + condensed sans (Six Senses: Canto + Avenir Next Condensed) [B3] | Natural, materials-derived ("marble to silk", Rosewood) [B3] | Slow cinematic video, scroll-triggered transitions "like a travel documentary" [B3] | Destination → experiences → rooms → integrated booking bar [B3] |
| **Architecture** | Project photography consumes the viewport; virtually no homepage text (TenBerke) [B4] | Serif or editorial, small menus [B4] | Monochrome by default [B4] | Subtle hovers and transitions (MG2) [B4]; WebGL orbit only when it shows space (TOSEN) [B4] | Grid of projects labelled name + location (SOM); About / Portfolio / Contact [B4] |
| **Fashion** | Campaign film, atelier process, 360° product spins (Bottega) [B5] | Custom serif (Bottega Serif); oversized serif focal points (Jacquemus, Loewe) [B5] | Quiet monochrome, or owned colour as differentiation (Loewe, Jacquemus) [B5] | Muted autoplay video; motion "with intent" [B5] | Shoppable editorial journal, product as a story, no UGC or share clutter [B5] |
| **SaaS** | Real product UI, live demos [B2] | Custom or open grotesk (Geist, Inter Display); one kinetic headline [B2] | Dark plus one accent (Linear purple, Raycast red) [B2] | Product animating itself; cursor micro-interactions [B2] | Live demo → bento → proof [B2] |
| **Fintech** | Real dashboards; aspirational photo hero (Mercury's misty mountains) [B6] | Custom face (Mercury Arcadia, weight ~480); tabular figures [B6] | Restraint; avoid cliché bank blue or green (Mercury) [B6]; or one signature gradient (Stripe) [B2] | Counting numbers, scroll-driven walkthrough (Ramp) [B2] | Open demo or sandbox as a trust artifact; transparent statuses [B6] |
| **Wellness** | Calm product and ritual photography, symmetrical imagery (Aesop) [B7] | Humanist or neo-grotesk pairing (Aesop: Suisse Int'l + Optima-like Zapf Humanist) [B7] | Muted, monochrome-warm [B7] | "Calm transitions that mirror a relaxing in-store experience" [B7] | Consultation-style education, regimens by skin type, seasonal or climate content [B7] |

### 6.2 Examples per category, with the principle each demonstrates

**Restaurant** [B1 READ unless noted]

- **Noma** (noma.dk). Restraint: "The design should never be in focus". A lowercase serif wordmark, muted
  seasonal palette and one live-weather flourish; pre-paid Tock reservations.
- **Eleven Madison Park.** A photography-led 19-slide gallery and warm neutrals. A Squarespace build,
  showing that the platform is not the problem; art direction is.
- **Dishoom.** Each location has its own founding story and era, illustrated characters and print-style
  menus instead of PDFs.
- **Death & Co.** Ingredient-first cocktail menus with **no photography**, and a distinct palette per
  location on a shared system. Words can be the imagery.
- **Ottolenghi.** The "Foodipedia" A–Z ingredient guide is both content and SEO.
- **Awwwards [SNIPPET]:**
  - **Crav Burgers**, SOTD 2026-06-13: "immersive visuals, smooth interactions, and dynamic motion",
    horizontal layout.
  - **SŌM** by .RAW, SOTD 2026-04-04.
  - **Don Molinico** by AUGE, SOTD 2026-04-25.
- **mavgpt restaurant brief** [T9]: "a plated dish with a gentle push and subtle steam" as the only motion.
  Menu, hours and address findable without the animation. No invented awards or reviews.

**Hotel**

- **Aman.** "A masterclass in restrained luxury": slow cinematic visuals, strategic negative space, minimal
  text, an integrated booking bar [B3 SNIPPET]. Colville-Walker did "page-by-page art direction" for
  aman.com [B3 SNIPPET].
- **Six Senses.** Canto with Avenir Next Condensed; a video montage of guests; experiences before rooms
  [B3 SNIPPET].
- **Awwwards [SNIPPET]:** Tengile Malamala Collection (DashDigital) SOTD 2026-10-03; White Desert (Malvah)
  SOTD 2026-09-11; Explore Primland (Outpost) SOTD 2026-02-04.

**Architecture**

- **SOM.** A simple grid of thumbnails with name and location [B4 SNIPPET].
- **TenBerke.** "Virtually no text on the homepage, letting architectural photography consume the entire
  viewport". The minimalism also filters for discerning clients [B4 SNIPPET].
- **TOSEN** (RodriDesign). Awwwards HM 2026-02-22; a "Three.js + Webflow CMS Interactive Orbit" [B4
  SNIPPET]. Use 3D only when it shows space.
- **Awwwards [SNIPPET]:** Belgrade Arbor (Square43) SOTD 2026-10-17; LPAS (Studio Naam) SOTD 2026-10-10.

**Fashion**

- **Bottega Veneta.** "Quiet luxury restraint": muted autoplay runway and atelier video, Bottega Serif,
  360° and multi-angle spins, a shoppable Journal, single-column checkout, **no social or UGC widgets** [B5
  SNIPPET]. The quiet logo strategy "puts more pressure on photography and material storytelling" [B5
  SNIPPET].
- **Loewe and Jacquemus.** Colour as differentiation while most luxury converges on cream-on-cream [B5
  SNIPPET].
- **Awwwards [SNIPPET]:** MIU MIU "A House that we shaped" (Merci Michel) SOTD 2026-08-25; Brunello
  Cucinelli AI E-com (makemepulse) SOTD 2026-07-09.

**SaaS** [B2 READ]

- **Linear.** The product is the demo; a dark base with one purple accent; bento with real UI.
- **Vercel.** A monochrome system with per-product accents; Geist; shader backgrounds.
- **PostHog.** Personality as differentiation: a hand-drawn mascot and a custom display font; it "refuses
  the entire dominant aesthetic of 2026".
- **Anthropic.** Editorial restraint as trust: a serif, warm cream, no WebGL.
- **Raycast** [U4 SNIPPET]. A CSS-only red diagonal hero stripe and real keycaps for shortcuts.

**Fintech**

- **Stripe** [B2 READ]. One signature WebGL gradient, restraint everywhere else; light mode primary;
  tabbed code snippets.
- **Mercury** [B6 SNIPPET]. Dark by default; custom Arcadia; one cobalt colour only for the primary CTA;
  an open demo sandbox; tabular figures.
- **Ramp** [B2 READ]. Bento as a formal grid rule set; real screenshots; counting numbers.

**Wellness**

- **Aesop.** NN/g: a monochromatic palette, negative space, a three-column grid, consistent heights,
  symmetrical imagery, black and grey type hierarchy [B7 SNIPPET; the NN/g page returned 403].
  - Work & Co: layouts and type "inspired by the iconic product packaging"; "calm transitions"; how-to
    videos that work like a consultant; checkout condensed to one page [B7 READ].
- **Vibrant Wellness** (Noomo). Awwwards SOTD 2026-02-20, an "interactive 3D journey" through diagnostics,
  score 7.31 [SNIPPET]. 3D is justified because the content (the inside of the body) is invisible
  otherwise.

### 6.3 Principles to extract (not to copy)

1. **The business's real artefact is the hero:** the dish, the room, the building, the garment, the
   product UI. Stock or invented artefacts are the main tell [B1][T9][Q2].
2. **One owned signature per brand:** a colour (Nando's), a gradient (Stripe), a typeface (Bottega Serif,
   Arcadia), a flourish (Noma's weather). It is never a borrowed one [B1][B2][B5][B6].
3. **The motion tempo matches the category:** slow and cinematic for hotels and luxury; snappy and
   functional for SaaS and fintech; calm for wellness [B3][B2][B7].
4. **Information beats spectacle where intent is transactional.** Restaurants need menu, hours and
   booking; fintech needs trust artefacts [B1][B6][T9].
5. **Restraint must have depth behind it,** or "empty minimalism reads as thin" [B1].

---

## 7. "$10K agency" versus "template" quality (technique 6)

**How juries score.** Awwwards weighs Design 40%, Usability 30%, Creativity 20% and Content 10%. At least
18 jurors score each site and the 3 scores furthest from the average are dropped [Q5 SNIPPET]. Hon Tran,
an Awwwards juror, summarises award-level work as follows: "art direction gives it a reason to exist,
directed motion gives it life, and performance keeps it alive on real devices"; missing one caps a site
"in the mid-7s" [Q1].

| Dimension | Template / AI-default | Agency-grade | Sources |
|---|---|---|---|
| **Typography** | Inter, Roboto or system font; 400 vs 600 weights; 1.5× size steps; one font everywhere | A distinctive pairing with a reason (display + mono, serif + geometric sans); extreme weight contrast (100/200 vs 800/900); size jumps of 3× or more; one system holding "scale, rhythm, and hierarchy across every breakpoint"; `text-wrap: balance` on headings (Baseline 2024, ≤ 6 lines in Chromium) and `pretty` on body as enhancement; fluid `clamp()` scales (Utopia: e.g. 320→1240 px, ratios 1.2→1.25) | [L8][Q2][Q6] |
| **Art direction** | No decision made: purple-blue gradient, centred hero with a pill badge, three icon cards, `rounded-2xl shadow-lg`; telling the model "no purple" moves it to the next cluster (cream, serif, terracotta) | Five decisions made once and recorded (theme, colour with real hex values tied to the business, type, layout, tone), then enforced on every page; "one strong idea carried through every section"; "an idea that couldn't be swapped onto any other brand" | [Q4][Q2] |
| **Real content** | Lorem ipsum, "Empower / Unlock / Transform", stock photos, invented testimonials | Real menu, rooms and projects; copy "written by someone who has touched the object"; no placeholder-grade assets; "A gorgeous shell wrapped around thin, generic copy reads as a template demo" | [Q4][B5][Q2][Q3] |
| **Micro-interactions** | Default hover scale, cursor blob, emoji icons | Hover, focus and press states designed per component; intentional touch replacements; "transitions that never call attention to themselves" | [Q2][Q3][Q1] |
| **Pacing** | Every section animates in the same fade-up; effects stacked | "Scroll position controls pacing"; one signature moment; "one well-orchestrated page load with staggered reveals"; motion "has a director, not just a library" | [Q3][L8][Q1] |
| **Performance** | Heavy bundle, 40 fps hero, no reduced-motion handling | 60 fps on mid-range devices, LCP < 1.5 s, reduced-motion fallback; "A hero that hitches at 40fps reads as broken, not premium" | [Q3][Q2] |
| **Consistency** | The homepage is polished, inner pages "feel like a different site" | One design file the agent reads before any UI work | [Q3][Q4] |

**Prices.** I found no independent data on what agencies charge. The "$10K" figure is YouTube marketing
[T5][T4]. Utsubo prices original audio at $3K–10K, its own figure [Q3].

---

## 8. Asset pipeline without local AI generation (technique 7)

Ranked by how **convincing** the result is for business realism. The rankings are DERIVED judgements and
the reasoning is given for each.

### 8.1 The client's own photography and video (best; essential for restaurants and hotels)

The truthfulness requirements in [T9] (no invented dishes, awards or reviews) and the anti-pattern list in
[B1] (stock food photography) make this the only fully honest option for venues. DEOS should ask for it
first. If the client has only phone footage, the ffmpeg pipeline (§2.4) still applies. A slow push-in shot
on a tripod makes a good 3–6 s scrub source (DERIVED).

### 8.2 Blender (installed locally, verified) + Poly Haven CC0 assets: photoreal objects and spaces

- **Why it convinces:** a path-traced (Cycles) product turntable, exploded view or architectural
  fly-through, lit by a real HDRI, is the closest local equivalent of the AI keyframe-to-video look. It also
  has none of the drift problems [T5], because the geometry is fixed.
- **Assets:** Poly Haven HDRIs, textures and models are **CC0**, usable commercially without attribution
  [A3].
- **Command** (flags per the Blender manual; `-a` must come last because arguments run in order [A4]):

  ```bash
  blender -b scene.blend -E CYCLES -o //frames/f_#### -F WEBP -s 1 -e 144 -a
  # '#' = zero-padded frame number; '//' = relative to the .blend file [A4]
  # Locally verified: Blender 5.2.2 accepts CYCLES and the WEBP/AVIF output formats (§0.2).
  # The full CLI render was NOT run.
  # GPU device: append  -- --cycles-device OPTIX|CUDA|HIP  [A4]  (which device this machine has: UNVERIFIED)
  ```

- **Limits:** someone must model the object or compose a scene. Food and people are hard to render
  convincingly. Render time on this machine is **unmeasured**.

### 8.3 Free stock: Pexels video and Unsplash photos (convincing ambience, generic identity)

- **Licences.**
  - Pexels: free commercial use, no attribution, modification allowed. Do not imply endorsement by people
    or brands shown, do not use as a trademark, do not resell unaltered copies. The API requires
    attribution. Model releases are not guaranteed [A1].
  - Unsplash: free commercial use, no attribution. You may not compile images "to replicate a similar or
    competing service" or sell them unmodified. Trademarks, recognisable people and artworks in photos are
    not cleared [A2].
- **Convincing for:** ambient B-roll (steam, pouring, a city at dusk, water, fabric), textures, and
  depth-map 2.5D sources (§3.4). A 4K Pexels clip can be cut into a scroll sequence with §2.4.
- **Not convincing as the business's own** dish, room or product. Visitors and jurors recognise stock, and
  Toimi names stock food photography as an anti-pattern [B1]. Use stock only for atmosphere, never as "our
  signature dish".

### 8.4 Three.js frames captured headlessly (convincing for stylised products and abstract brand worlds)

- **Tools:**
  - **timesnap / timecut** override `Date`, `performance.now`, rAF and timers with a virtual timeline;
    `--canvas-capture-mode` saves canvas data [A5].
  - **CCapture.js** captures a three.js canvas at a fixed framerate [A5].
  - **puppeteer-capture** uses Chrome's deterministic begin-frame control, which is unreliable on macOS
    [A5].
  - **Playwright `page.clock`** overrides time globals including `requestAnimationFrame` and `performance`;
    use `install`, `runFor` and `pauseAt` [A6]. Playwright and Chromium are available locally.
- **Quality ceiling:** real-time PBR with an HDRI is good for stylised and product shots.
  **three-gpu-pathtracer** (MIT) adds path tracing with denoising, including a WebGPU version (v0.0.26,
  Oct 2026) [A7]. That narrows the gap to Blender, but I have not judged how photoreal it is (UNVERIFIED).
- **WebGL readback:** `toDataURL` after a render may need `preserveDrawingBuffer: true`, or must be called
  in the same task as the render (UNVERIFIED, as the source also notes [A5]).
- **Convert PNG to WebP locally without ffmpeg** (Pillow WebP verified, §0.2):
  `python3 -I -c "from PIL import Image; import sys; Image.open(sys.argv[1]).save(sys.argv[2], quality=80, method=6)" in.png out.webp`.

### 8.5 CSS/SVG generative art (convincing for atmosphere, never for realism)

- **Grain:** `feTurbulence`. **Gradients:** layered CSS gradients, or a mesh gradient on WebGL in the
  style of Stripe but with your own palette. **Patterns and typographic art:** pure CSS [L9][L10][L8].
- Codrops' "Crafting Generative CSS Worlds" builds heightmaps with stacked grids and 3D transforms [D5].
- **Verdict:** excellent as a **material layer** (paper texture, light falloff, brand gradient) under real
  imagery. Not a substitute for a restaurant's food or a hotel's rooms.

### 8.6 Verdict table

| Source | Restaurant / hotel | Architecture | Fashion | SaaS / fintech | Wellness |
|---|---|---|---|---|---|
| Client photos and video | **Best** | **Best** | **Best** | Product UI captures **best** | **Best** |
| Blender + Poly Haven | Interiors OK; food weak | **Strong** (fly-through) | Weak (cloth) | Strong (hardware, abstract) | Strong (product, bottle) |
| Pexels / Unsplash | Ambience only | Ambience only | Weak | Weak | Ambience OK |
| Three.js captured | Weak | OK (massing) | Weak | **Strong** (abstract, data) | OK (abstract) |
| CSS/SVG generative | Texture only | Texture only | Texture only | Backgrounds OK | Texture only |

---

## 9. Sources

### 9.1 YouTube wave (AI → frames → scroll)

- [T1] Chase AI, "Claude Code + Nano Banana 2: Build 3D Scroll Websites", 2026-03-01. Companion to video
  `QutvJAP06-A` — https://www.chaseai.io/blog/claude-code-nano-banana-2-3d-scroll-websites **[READ]**
- [T2] Chase AI, "How to One-Shot a Scroll Animation Website With AI", 2026-07-12. Video `KBH8P0z2AL8` —
  https://chaseai.io/blog/one-shot-scroll-animation-website-ai-skill **[READ]**
- [T3] Magica summary of video QutvJAP06-A (35.3K views, 2026-02-28) —
  https://magica.com/youtube-summarizer/how-to-create-stunning-3d-scroll-animations-for-premium-websites-using-claude-code-and-nano-banana-2-QutvJAP06-A
  **[READ]**
- [T4] ScienceBased.AI. Credits video `ZfYvv-0l9NA` —
  https://www.sciencebased.ai/ai-examples/claude-code-scroll-animations **[READ]**
- [T5] Rumjahn, "I built a $10K cinematic website for $13 using Higgsfield and Claude Code" —
  https://rumjahn.substack.com/p/i-built-a-10k-cinematic-website-for **[READ]**
- [T6] zubair-trabzada/scroll-cinematic-claude README — https://github.com/zubair-trabzada/scroll-cinematic-claude
  **[READ]**
- [T7] oso95/scroll-world: README, `skills/scroll-world/SKILL.md`, `references/pipeline.md`,
  `references/scrub-engine.js` — https://github.com/oso95/scroll-world (raw files via
  raw.githubusercontent.com) **[READ]**
- [T8] MindStudio, animated 3D websites with Claude Code and AI video —
  https://www.mindstudio.ai/blog/animated-3d-websites-claude-code-ai-video-generation **[READ]**
- [T9] mavgpt.ai, "Claude Can Build Insane Cinematic 3D Websites" —
  https://www.mavgpt.ai/resources/claude-cinematic-3d-websites-higgsfield-2026 **[READ]**
- [T10] Scroll-Site Generator skill — https://www.thesoloentrepreneur.in/scroll-site-generator-skill **[READ]**
- [T11] Scroll-Stop Animation Builder skill — https://mcpmarket.com/tools/skills/scroll-stop-animation-builder **[READ]**
- [T12] komputermechanic tutorial (build prompts gated) — https://komputermechanic.com/tutorials/scroll-animation-website
  **[READ, partial]**
- **Snippet-only:**
  - note.com Ai-BOW walkthrough, 403 — https://note.com/mashtake/n/n29091bc3844c
  - Medium "Burger Lab" build, 403 — https://medium.com/@info.booststash/i-built-a-cinematic-scroll-website-using-claude-fable-5-and-higgsfield-mcp-72fbcebb8ad1
  - mejba.me, 403 — https://www.mejba.me/blog/3d-scroll-animations-ai-claude-code
  - marketingagent.blog, proxy refused — https://marketingagent.blog/2026/03/14/tutorial-scroll-animated-sites-with-claude-cowork/
  - YouTube watch pages listed in §1.1, captcha-blocked.

### 9.2 Image-sequence and scroll implementation

- [I1] GSAP helper `imageSequenceScrub` — https://gsap.com/docs/v3/HelperFunctions/helpers/imageSequenceScrub/
  **[SNIPPET; page verification-gated]**
- [I2] GSAP forum, AirPods image sequence thread, and CodePen MartinSansom/yLMWwZz —
  https://gsap.com/community/forums/topic/25188-airpods-image-sequence-animation-using-scrolltrigger/ **[SNIPPET]**
- [I3] gsapvault, "Apple-Style Scroll Image Sequences" — https://gsapvault.com/blog/scroll-image-sequence-tutorial
  **[READ]**
- [I4] dev.to/alki, "From video to scroll animation – DIY with ffmpeg" —
  https://dev.to/alki/from-video-to-scroll-animation-diy-with-ffmpeg-or-free-with-scrollsequence-vid2ssq-5134
  **[READ]**
- [I5] scrollhaus.ai, image sequence with canvas (fetch refused) —
  https://scrollhaus.ai/blog/image-sequence-scroll-animation-canvas/ **[SNIPPET]**
- [I6] FFmpeg codecs documentation: libwebp §9.18.2, libaom-av1 §9.8.1, libsvtav1 §9.10.1 —
  https://ffmpeg.org/ffmpeg-codecs.html **[READ]**
- [I7] Scroll-driven animation support and caveats:
  - caniuse — https://caniuse.com/mdn-css_properties_animation-timeline **[READ]**
  - MDN `animation-timeline` (Baseline 2026, shorthand ordering) — https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline **[READ]**
  - "Scroll-driven animations are Baseline at last" — https://dev.to/richicodes/scroll-driven-animations-are-baseline-at-last-3c8g **[READ]**
- [I8] Chrome, "A case study on scroll-driven animations performance" —
  https://developer.chrome.com/blog/scroll-animation-performance-case-study/ **[SNIPPET]**
- [I9] Sprite and `steps()` with scroll timelines — https://www.toolsku.com/en/blog/css-scroll-driven-animations ,
  https://leanrada.com/notes/css-sprite-sheets/ ,
  https://developer.mozilla.org/en-US/blog/scroll-progress-animations-in-css/ **[SNIPPET]**
- [I10] MDN `createImageBitmap` (Baseline widely available, `resizeWidth`) —
  https://developer.mozilla.org/en-US/docs/Web/API/Window/createImageBitmap **[READ]**
- [I11] Lenis README — https://github.com/darkroomengineering/lenis **[READ]**
- [I12] GSAP free licence (3.13, 2025-04-30) — https://css-tricks.com/gsap-is-now-completely-free-even-for-commercial-use/ ,
  https://github.com/greensock/gsap **[SNIPPET]**
- [I13] AVIF vs WebP decode cost, contested. SpeedVitals, LessFlux, customcodedwebsites, imagerobo —
  https://speedvitals.com/blog/webp-vs-avif/ **[SNIPPET]**

### 9.3 Depth and 3D

- [D1] Keith Clark, "Pure CSS Parallax Websites" — https://keithclark.co.uk/articles/pure-css-parallax-websites/ **[SNIPPET]**
- [D2] Chrome, "Performant Parallaxing" — https://developer.chrome.com/blog/performant-parallaxing **[SNIPPET]**
- [D3] zubryjs, "Using a Pure CSS Parallax Effect in Production" —
  https://medium.com/@zubryjs/using-a-pure-css-parallax-effect-in-production-e253bc4ea292 **[SNIPPET]**
- [D4] Codrops, "How to Create a Fake 3D Image Effect with WebGL" (2019) —
  https://tympanus.net/codrops/2019/02/20/how-to-create-a-fake-3d-image-effect-with-webgl/ ;
  CodePen robin-dela/vaQQNL **[SNIPPET]**
- [D5] Codrops 2025–26 scroll and 3D tutorials (layered zoom, 3D text, cube gallery, generative CSS worlds;
  page fetch 403) — https://tympanus.net/codrops/tag/scroll/ **[SNIPPET]**
- [D6] React Three Fiber, "Scaling performance" — https://r3f.docs.pmnd.rs/advanced/scaling-performance **[READ]**
- [D7] Spline performance:
  - https://dev.to/tolumen/optimizing-web-performance-how-lazy-loading-spline-assets-took-our-build-from-30-to-90-in-4ne2
  - https://www.framer.community/c/support/spline-3d-models-slows-website-on-some-pcs
  - https://hedrick.io/post/spline-3d-guide

  **[SNIPPET]**
- [D8] rembg README — https://github.com/danielgatis/rembg **[SNIPPET]**
- [D9] Depth Studio (Depth Anything V2 in browser) — https://hammyasf.github.io/depth-studio.html **[SNIPPET]**
- [D11] Text-behind-subject layer order — https://www.backgroundless.io/features/text-behind-subject **[SNIPPET]**

### 9.4 Light, colour and material

- [L1] Josh W. Comeau, "Designing Beautiful Shadows in CSS" — https://www.joshwcomeau.com/css/designing-shadows/
  **[READ]**; Shadow Palette Generator — https://www.joshwcomeau.com/shadow-palette/ **[SNIPPET]**
- [L2] Refactoring UI, "Creating Depth" chapter, via summaries — https://refactoringui.com/ **[SNIPPET]**
- [L3] Inset highlight and glow patterns — https://wildandfreetools.com/blog/css-inset-box-shadow-guide/ ,
  https://codefronts.com/design-styles/css-dark-mode-ui/phosphor-card/ **[SNIPPET]**
- [L4] Material dark-theme elevation overlays; Atlassian elevation —
  https://m3.material.io/blog/android-dark-theme-tutorial , https://atlassian.design/foundations/elevation **[SNIPPET]**
- [L5] Evil Martians, "OKLCH in CSS: why we moved from RGB and HSL" —
  https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl **[SNIPPET]**
- [L6] Material Color Utilities (quantize → score → scheme) — https://github.com/material-foundation/material-color-utilities
  **[SNIPPET]**
- [L7] Luxury palette practitioner guides (opinion, no studies) — https://zoviz.com/blog/luxury-brand-colors-meanings ,
  https://muffingroup.com/blog/luxury-color-palette/ ,
  https://evnedev.com/blog/design/the-psychology-of-the-dark-theme-the-checklist-for-designers-hesitating-what-side-to-choose/
  **[SNIPPET]**
- [L8] Anthropic / Claude, "Improving frontend design through Skills" —
  https://claude.com/resources/articles/improving-frontend-design-through-skills **[READ]**
- [L9] CSS-Tricks, "Grainy Gradients", and related guides — https://css-tricks.com/grainy-gradients/ **[SNIPPET]**
- [L10] Kevin Hufnagl, Stripe gradient (minigl) — https://kevinhufnagl.com/how-to-stripe-website-gradient-effect/ ,
  https://www.bram.us/2021/10/13/how-to-create-the-stripe-website-gradient-effect/ **[SNIPPET]**

### 9.5 UI shell

- [U1] Glassmorphism performance and accessibility —
  https://axesslab.com/glassmorphism-meets-accessibility-can-frosted-glass-be-inclusive/ ,
  https://www.mironsoft.de/en/blog/css-backdrop-filter-frosted-glass-effects **[SNIPPET]**
- [U2] `prefers-reduced-transparency` support — https://caniuse.com/mdn-css_at-rules_media_prefers-reduced-transparency
  **[SNIPPET]**
- [U3] Stacking cards — https://scroll-driven-animations.style/demos/stacking-cards/css/ ,
  https://codefronts.com/motion/css-animation-timeline/css-stacking-cards-sticky-stack/ ,
  https://theadminbar.com/how-to-create-stacking-cards-with-css-in-generateblocks/ ,
  https://codyhouse.co/ds/components/info/stacking-cards **[SNIPPET]**
- [U4] Raycast DESIGN.md breakdown — https://www.webdesignhot.com/design.md/raycast/ **[SNIPPET]**

### 9.6 Business categories

- [B1] Toimi, "Top 10 Best Restaurant Website Designs [2026]" — https://toimi.pro/blog/best-restaurant-website-designs/
  **[READ]**. Plus roundups: Colorlib, Sitebuilderreport **[SNIPPET]**
- [B2] Toimi, "Top 10 Best SaaS Website Designs [2026]" (includes Stripe and Ramp) —
  https://toimi.pro/blog/best-saas-website-designs/ **[READ]**
- [B3] Hotels:
  - https://coaxsoft.com/blog/best-hotel-website-design-examples
  - https://www.startdesigns.com/blog/hotel-website-design-examples/
  - https://fontsinuse.com/uses/36800/six-senses
  - https://colville-walker.com/work/aman-branding-identity-development-and-expansion
  - https://www.luxe-daily.fr/en/rosewood-a-new-identity-for-a-new-vision/

  **[SNIPPET]**
- [B4] Architecture:
  - https://createtoday.io/examples?category=architect
  - https://comradeweb.com/blog/best-architect-websites/
  - https://www.thedigitallemonade.com/blog/architect-websites/
  - Awwwards TOSEN listing

  **[SNIPPET]**
- [B5] Fashion:
  - https://toimi.pro/blog/best-ecommerce-website-designs/
  - https://nakadadesign.com/stories/20-best-luxury-brand-websites-2026
  - https://colorsift.com/articles/luxury-brands-abandoning-color-monochrome-trend-2026

  **[SNIPPET]**
- [B6] Mercury and fintech:
  - https://styles.refero.design/style/3172cd4d-118a-4a16-a259-6b634d32322e
  - https://www.shadcn.io/design/mercury
  - https://toimi.pro/blog/best-fintech-website-designs/
  - https://www.themasterly.com/blog/fintech-design-guide

  **[SNIPPET]**
- [B7] Aesop:
  - Work & Co case study — https://work.co/clients/aesop/ **[READ]**
  - NN/g — https://www.nngroup.com/articles/why-does-a-design-look-good-part2/ **[SNIPPET; 403]**
  - Fonts In Use — https://fontsinuse.com/uses/20234/aesop-logo-website-and-packaging **[SNIPPET]**
- [B8] Awwwards category listings (blocked from fetch), seen in search snippets only:
  - https://www.awwwards.com/websites/hotel-restaurant/
  - https://www.awwwards.com/websites/architecture/
  - https://www.awwwards.com/websites/fashion/
  - https://www.awwwards.com/sites/vibrant-wellness
  - https://www.awwwards.com/sites/crav-burgers

  **[SNIPPET]**

### 9.7 Quality bar

- [Q1] Hon Tran, "10 Best Award-Winning Websites of 2026 (Judged by a Juror)". The author built the five
  sites he analyses — https://www.hontran.dev/blog/best-award-winning-websites-2026 **[READ]**
- [Q2] Hon Tran, "Awwwards Judging Criteria: How Scoring Works (2026)" —
  https://www.hontran.dev/blog/awwwards-judging-criteria **[READ]**
- [Q3] Utsubo, "Award-Winning Web Design: Judging Criteria Decoded" —
  https://www.utsubo.com/blog/award-winning-website-design-guide **[READ]**
- [Q4] CodeMySpec, "Why Vibe Coded Websites All Look the Same" (vendor post) —
  https://codemyspec.com/blog/vibe-coded-websites-look-the-same **[READ]**
- [Q5] Awwwards evaluation system, 40/30/20/10 — https://www.awwwards.com/about-evaluation/ **[SNIPPET]**
- [Q6] MDN `text-wrap-style` / `text-wrap`; Utopia fluid type —
  https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap-style , https://utopia.fyi/
  **[SNIPPET]**

### 9.8 Asset pipeline

- [A1] Pexels licence — https://www.pexels.com/license/ **[SNIPPET]**
- [A2] Unsplash licence — https://unsplash.com/license **[SNIPPET]**
- [A3] Poly Haven licence (CC0) — https://polyhaven.com/license **[SNIPPET]**
- [A4] Blender manual, command-line rendering and arguments (5.2 LTS; direct fetch 403) —
  https://docs.blender.org/manual/en/latest/advanced/command_line/render.html **[SNIPPET]**. Local Blender 5.2.2
  format and engine check **[RUN]**
- [A5] timesnap/timecut, CCapture.js, puppeteer-capture — https://github.com/tungs/timesnap ,
  https://github.com/spite/ccapture.js/ , https://github.com/alexey-pelykh/puppeteer-capture **[SNIPPET]**
- [A6] Playwright Clock — https://playwright.dev/docs/clock **[READ]**
- [A7] three-gpu-pathtracer — https://github.com/gkjohnson/three-gpu-pathtracer **[SNIPPET]**

---

## 10. Open questions for the user (blocking for DEOS defaults)

1. "Frames of images" for a restaurant: scroll image sequences, editorial photo framing, or both?
2. "Content dynamic": animated content, CMS-driven real content (menu, rooms), or both?
3. May DEOS call a named AI generation service (Higgsfield, Kling, Veo, Seedance, Nano Banana)? Per the
   global rule this needs the user to name it. If not, the local pipeline in §8 is the only path.
4. Install ffmpeg locally? It is required for §2.4 and is currently absent.
