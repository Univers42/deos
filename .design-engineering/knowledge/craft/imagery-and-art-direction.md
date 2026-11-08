---
title: Imagery and Art Direction
id: craft/imagery-and-art-direction
load_when: asset plan, shot list, photography brief, /asset-production, choosing stock, licences ledger, duotone, grain, image mask, framed photos, passe-partout, "frames of images", scroll sequence assets, Blender or Three.js renders, scenery backdrops, AI image or video generation, alt text, imagery review
rubric: [imagery, art_direction, color_light, originality, accessibility, performance]
sources: [research/06-premium-techniques.md §1.2, §2, §3.3, §4.1, §4.5–4.8, §8 (sources T1–T9, I3, I6, A1–A6, L1, L9); research/07-creator-forensics.md §4 #1, §5; research/05-tooling.md §C–D; research/10-generative-providers.md; https://unsplash.com/license; https://www.pexels.com/license/; https://pixabay.com/service/license-summary/; https://polyhaven.com/license; modern-web-guidance guides (Apache-2.0): visual-design/soft-edge-content-fade.md, performance/optimize-image-priority.md; https://www.w3.org/WAI/tutorials/images/decision-tree/; https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide]
---
# Imagery and Art Direction

## Why it matters
Assets carry most of the perceived quality. That is the strongest finding in research/07 (§4 #1): every "wow" site starts from a rendered or photographed visual, and "the agent has no asset pipeline" is the root cause of generic output. Imagery is scored directly (`imagery`), but it also decides `art_direction` and `originality`, because the business's real artefact is the hero (`craft/brand-languages.md`). A good layout cannot rescue a stock image. A consistent, art-directed set of photos makes a plain layout look expensive.

## Principles
- **Real first.** Use the client's own photography and video before any other source. It is the only fully honest option for venues, and it is essential for restaurants and hotels (research/06 §8.1).
- **One light, one grade, one crop logic per site.** A set that agrees with itself beats a set of individually beautiful images.
- **Images carry the brand fact.** The shot list comes from the R1 record in `brand-languages.md`, not from "nice photos of X".
- **A treatment serves an image; it never rescues one.** A duotone stock photo is still stock.
- **Truthfulness.** No invented dishes, rooms, staff, customers or results. Label renders as renders. AI output never stands in for the client's real product, food, rooms or people (research/06 §2.2 [T9]).
- **No text inside images or frames.** Baked-in text is invisible to search engines and screen readers (research/06 §2.4 rule 7). Put real HTML over or beside the image.
- **Every asset has a ledger line.** Record source, licence and modifications in `sites/<site>/design/assets/licences.json` (ARCHITECTURE §6).

## Decisions & defaults
Bracketed IDs ([T7], [A6], [B1]…) resolve to source URLs in research/06 §9.

### 1. Source ladder: pick the highest rung that fits
| Rung | Source | Use for | Never for | Evidence |
|---|---|---|---|---|
| 1 | Client photos and video (a phone is fine with good light) | Everything the business sells or is | — | research/06 §8.1 |
| 2 | A commissioned shoot (brief from §2) | Venues, products and people when rung 1 is weak | — | DERIVED |
| 3 | Blender 5.2.2 renders + Poly Haven CC0 HDRIs and textures | Products, packaging, devices, architecture (massing, fly-through), abstract objects | Food and people (hard to make convincing) | research/06 §8.2, §8.6 |
| 4 | Three.js frames captured headlessly | Stylised products, data or abstract brand worlds | Venues, food | research/06 §8.4, §8.6 |
| 5 | Stock (Unsplash, Pexels, Pixabay) | Ambience and B-roll: steam, water, fabric, city at dusk, textures, depth-map sources | "Our dish", "our room", "our team", "our customer" | research/06 §8.3; Toimi [B1] |
| 6 | Token-bound generative scenery (`scenery-waves`, `scenery-flowfield`, `scenery-contours`) | Backdrops for abstract, tech and architecture brands only | Food, rooms, people, products; never as the hero subject of a venue | research/10; research/06 §8.5 |
| 7 | AI image or video generators via MCP | Opt-in only, for a service the user names. Mood plates and transformation keyframes where accuracy is not claimed | Depicting the real business as real | research/10; research/06 §0.3 |

**Decision rule:** if the hero sits below rung 3 for a venue (restaurant, café, hotel, spa, clinic), stop. Ask the client for photography, or plan a shoot. Do not build around a stock hero.

### 2. Photography direction (the shot brief)

**Light**
- Choose one key-light direction for the site. It must match the UI light token, so that UI shadows fall the same way as the photos' shadows. Example: a dish lit from the right needs UI shadows that fall left (research/06 §4.1).
- **Hardness** comes from the brand's tension:
  - soft (window, overcast, diffused) for wellness, beauty, healthcare, cafés;
  - hard (direct sun, flash, firelight) for fashion editorial, nightlife, bold food, automotive.
- **Temperature:** pick one scene temperature and grade every image toward it. Warm (about 2700–3000 K) reads as intimate or evening. Daylight (about 5500–6500 K) reads as precise or clinical. The kelvin values are UNVERIFIED general practice (research/06 §4.5).
- Shoot venues at the hour the visitor will experience them: dinner at service light, a breakfast café in the morning, a hotel at golden or blue hour.

**Angle (defaults, DERIVED from common practice)**
| Subject | Angle | Why |
|---|---|---|
| Plated food | 90° overhead (graphic, shows pattern) or 30–45° (volume, steam) | Pick one per series. Mixing them reads as a stock collage |
| Drinks | 0–15°, near eye level | Shows the liquid line and the glass |
| Rooms and interiors | Eye height, verticals corrected (2-point perspective) | Converging verticals read as amateur (`brand-languages` §4, §11) |
| Product | A 3/4 view at 20–30° plus an orthographic front | The front view matches PDP accuracy; the 3/4 view shows volume |
| People | Candid, at eye level; looking at camera only in portraits | Posing reads as stock |

**Crop**
- **Ratio family:** at most 3 aspect ratios per site, for example 4:5, 3:2 and 21:9. Every grid uses only those.
- **Hero art:** a landscape crop (16:9 or 21:9) for desktop, plus **separate portrait art** (4:5 or 9:16) for mobile. Never ship a centre crop of the landscape by default (research/06 §2.7 [T7]).
- **Composition:** decide which side the type sits on before shooting, and leave negative space there. Keep the subject inside a central crop-safe zone of about 60% for responsive crops (DERIVED).

**Grade**
- Fix four numbers for the set and measure them with R7:
  - white balance (mean b*);
  - black point;
  - contrast (std of L*);
  - colour intensity (mean chroma).
- **Black point** sets the register: lifted blacks (L* about 6–10) read as soft or film-like; crushed blacks (L* 0–3) read as dramatic (DERIVED).
- Protect skin tones before pushing temperature.
- Tint the UI neutrals and shadows toward the scene hue in OKLCH (research/06 §4.5–4.6).
- Export one preset from the editing tool and apply it to the whole set. Never grade image by image.

**Consistency**
- One focal-length band per series: 35–50 mm for a natural view, 85 mm or longer for compressed detail, wide lenses only for spaces.
- One background family per collection.
- One time of day per series.
- Consistent casting and styling.

**Shot list (one row per section, written before the shoot)**
```md
| Section | Brand fact it carries | Subject | Angle | Light | Ratio(s) | Type side | Motion? |
| Hero | the forge's fire | grill + flame, chef's hands | 30° | hard, left, warm | 21:9 + 4:5 | left | 5 s push-in (scrub source) |
```

### 3. "Frames of images" has two meanings; ask which (research/06 §1.2.6)
- **A. Framed editorial photography.** Real photos are presented as objects: a passe-partout mat, a gallery wall, masked shapes, a museum-label caption. **Default for hospitality, food, art, heritage and architecture.** The quality sources favour it for those venues (research/06 §1.2.6). Recipes R4 and R5. The matching heroes are layout/hero-compositions #6 framed image (passe-partout), #16 gallery wall and #14 collage / scattered frames.
- **B. Scroll-scrubbed sequences.** A pinned canvas, where the scroll position selects a frame (research/06 §2.1). This is layout/hero-compositions #11. Use it only when **one physical object or space whose transformation is the story** exists: an exploding product, a building assembling, a fly-through, a signature dish (research/06 §2.2). Use at most one per site. Never use it where it replaces the menu, prices, booking or hours.
- **Both together:** the framed photos carry the content, and one sequence is the signature moment.
- **Sequence budget** (research/06 §2.6, DERIVED and unmeasured):

  | Tier | Frames | Width | Format | Total weight |
  |---|---|---|---|---|
  | Desktop | ≤ 150 | ≤ 1920 | WebP q75–82 | ≤ 8 MB |
  | Mobile | ≤ 72 | 720–960 | WebP | ≤ 3 MB |
  | Poster (the LCP) | 1 | — | — | ≤ 200 KB |

- **Pacing:** 25–50 px of scroll per frame.
- **Reduced motion:** show the key frame as a still, with no pin and no preload.
- **Source footage:** one continuous camera move, endpoints locked, a background identical to the section's background, no text, and a camera that never reverses direction (research/06 §2.4).

### 4. Sourcing and licences (research/05 §D; research/06 §8.3)
| Source | Commercial use | Attribution | Watch out for |
|---|---|---|---|
| Unsplash (unsplash.com/license) | Yes | Not required for downloaded, self-hosted files | Cannot sell unmodified copies or compile a competing service. **API use** requires hotlinked `photo.urls`, a `download_location` call and photographer + Unsplash credit. Trademarks, recognisable people and artworks are not cleared. |
| Pexels (pexels.com/license, via search) | Yes, photos and videos | Not required | No implied endorsement. Identifiable people must not be shown in a bad light. No logos or brands on goods or services. No resale of unaltered copies. Model releases are not guaranteed. |
| Pixabay (pixabay.com/service/license-summary) | Yes | Not required | No standalone resale. No recognisable trademarks in commercial use. Restrictions on recognisable people. Hotlinking is not addressed, so self-host. |
| Poly Haven | Yes (CC0) | Not required | HDRIs, textures, models |
| ambientCG | Yes (CC0 1.0) | Optional | Textures |

**Default:** download, self-host and optimise. Credit the photographer in the ledger even when it is not required. Do not run reverse-image or third-party lookups on client photos unless the user asks (data rule, research/06 §0.3).

**Ledger entry** (`sites/<site>/design/assets/licences.json`):
```json
{ "file": "assets/hero-fire-2400.avif", "source": "client|commissioned|blender|threejs|unsplash|pexels|pixabay|polyhaven|scenery|ai",
  "url": "https://…", "author": "…", "licence": "Unsplash License", "licence_url": "https://unsplash.com/license",
  "retrieved": "2026-11-08", "modifications": "graded to set preset, cropped 21:9",
  "people_identifiable": false, "trademarks_visible": false, "attribution_required": false,
  "generator": null, "is_render": false }
```

### 5. Pipelines
- **Encode (any source).** Use `sharp` 0.35.5, an approved engine dependency; `.avif({ quality })` and `.webp({ quality })` were run locally on 2026-11-08. Pillow 12.1.1 writes WebP but not AVIF (research/06 §0.2). Use AVIF for single stills and WebP for sequences (research/06 §2.4). ffmpeg is not installed, which blocks video→frames work (research/05 §C).
- **Blender** (rung 3). Use the `blender-turntable` recipe: `blender -b -P render_turntable.py -- --model in.glb --hdri studio.hdr --frames 120 --res 1920x1080 --out frames/`. The recipe docstring says it was run against 5.2.2. Light the scene with the same direction as the site's light token, and match the world colour to the section background. That removes the visible-rectangle seam (research/06 §2.9). Encode the PNG frames with sharp, or with `deos frames` once it ships (UNVERIFIED: the engine had no `frames` command on 2026-11-08).
- **Three.js capture** (rung 4). Freeze time with Playwright `page.clock`, which overrides rAF and `performance` (research/06 §8.4 [A6]). WebGL readback may need `preserveDrawingBuffer: true` (UNVERIFIED). Pairs with the `three-hero` recipe.
- **Token-bound scenery** (rung 6). `scenery-*` read their colours only from `--color-*` tokens. They take a seed so that output is deterministic, and they expose a frame hook for offline rendering (research/10). Use them only for abstract, tech and architecture brands, as a backdrop **behind** real UI, drawings or photography. The critic flags the "generic shader demo" (research/10).
- **AI generators via MCP** (rung 7, opt-in). Use one only when the user names the service; client photos would leave the machine (research/06 §0.3).
  - **Connectors:**
    - ComfyUI MCP: AGPL-3.0, local.
    - Blender MCP: its socket runs arbitrary Python with no authentication, so keep it on localhost only.
    - Hosted: fal, Replicate, Higgsfield.
  - **Local model licences:**
    - FLUX.1 schnell and Qwen-Image are Apache-2.0.
    - FLUX dev is non-commercial.
    - Hunyuan3D and HunyuanVideo are **not licensed in the EU, UK or South Korea** (research/10).
  - **Rules:**
    1. Have the user approve the still keyframes before any video is generated (research/06 §2.4).
    2. Lock both endpoints.
    3. Match the background.
    4. Put no text in frames.
    5. Record the model and its licence in the ledger (`generator`).
    6. Check the provider's commercial terms (UNVERIFIED per provider).

### 6. Alt text (W3C decision tree: w3.org/WAI/tutorials/images/decision-tree/)
| Image role | Alt |
|---|---|
| Informative (dish, room, product, person) | What it shows *for this page's purpose*, plus the one detail that matters. Use the menu's own dish name. Example: "Charred leeks with hazelnut and brown butter, served on the forge's iron plate." |
| Decorative (grain, scenery backdrop, texture, duplicate image) | `alt=""` or a CSS background; `aria-hidden` on the canvas |
| Functional (an image that is the only content of a link) | The destination: "Book a table", not a description |
| Logo | The brand name |
| Scroll sequence | `<canvas aria-hidden>`. The poster `<img alt>` describes the whole transformation, and the captions are real HTML (`scroll-sequence` recipe contract) |
| Ambient video looping more than 5 s | A visible pause control (WCAG 2.2.2). Muted, no speech, so no captions needed |

- Do not start with "Image of".
- Keep alt text factual and roughly one sentence.
- Write it in the brand's vocabulary, with no keyword stuffing.
- Describe the person's role, not appearance, unless appearance is the point.

## Recipes
Recipes R2–R5 were rendered in headless Chromium 158 on 2026-11-08: there were no console errors and the output looked as intended. Safari and Firefox rendering is UNVERIFIED.

### R1 Responsive art direction (separate mobile art, no CLS)
```html
<picture>
  <source media="(max-width: 767px)" type="image/avif" srcset="/a/hero-4x5-800.avif 800w, /a/hero-4x5-1200.avif 1200w" sizes="100vw" width="1200" height="1500">
  <source media="(max-width: 767px)" srcset="/a/hero-4x5-800.webp 800w, /a/hero-4x5-1200.webp 1200w" sizes="100vw" width="1200" height="1500">
  <source type="image/avif" srcset="/a/hero-21x9-1600.avif 1600w, /a/hero-21x9-2400.avif 2400w" sizes="100vw" width="2400" height="1029">
  <img src="/a/hero-21x9-1600.webp" width="2400" height="1029" alt="…" fetchpriority="high" decoding="async">
</picture>
```
Each art crop needs a WebP fallback source of its own. Without one, a browser that lacks AVIF falls through to the desktop crop. `width` and `height` on `<source>` follow the html guide in modern-web-guidance. `fetchpriority="high"` goes on the LCP image only, never together with `loading="lazy"`. Use `loading="lazy"` on below-the-fold images (modern-web-guidance optimize-image-priority; Baseline 2024-10-29).

### R2 Duotone: SVG (exact) and CSS blend (approximate)
```html
<svg width="0" height="0" aria-hidden="true" style="position:absolute">
  <filter id="duo-forge" color-interpolation-filters="sRGB">
    <feColorMatrix type="matrix" values=".2126 .7152 .0722 0 0  .2126 .7152 .0722 0 0  .2126 .7152 .0722 0 0  0 0 0 1 0"/>
    <feComponentTransfer>   <!-- tableValues = shadow → highlight per channel, 0–1, from the palette tokens -->
      <feFuncR type="table" tableValues=".11 .93"/><feFuncG type="table" tableValues=".09 .55"/><feFuncB type="table" tableValues=".08 .25"/>
    </feComponentTransfer>
  </filter>
</svg>
<img class="duo" src="/a/fire.avif" alt="…" style="filter:url(#duo-forge)">
```
`color-interpolation-filters="sRGB"` makes the channel values match the hex tokens; the default is linearRGB. If the token colours change, regenerate the table values. If several images share a filter, keep a single SVG definition in the page.
```css
.duo-blend { position: relative; isolation: isolate; background: var(--color-duo-light); }
.duo-blend img { display: block; filter: grayscale(1) contrast(1.05); mix-blend-mode: multiply; }
.duo-blend::after { content: ""; position: absolute; inset: 0; background: var(--color-duo-shadow); mix-blend-mode: screen; pointer-events: none; }
```
Use duotone for archives, people-light editorial and campaign moments. Do not use it on food: it kills appetite cues. Do not use it on products whose colour is the point.

### R3 Grain over gradients and flat fields
```css
.grain { position: relative; isolation: isolate; }
.grain::after {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .18; mix-blend-mode: soft-light;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```
- The settings follow research/06 §4.8: base frequency about 0.65, 3 octaves, desaturated, soft-light. Above about 0.5 opacity it reads as static.
- Grain also dithers gradient banding.
- Keep it static. Animated grain costs a repaint every frame and needs a reduced-motion fallback.
- Apply it to flat fields and gradients, not over photographs that already carry grain (that doubles the noise).

### R4 Masks and shapes (Baseline 2023-12-07, modern-web-guidance)
```css
.arch   { aspect-ratio: 4 / 5; border-radius: 50vmax 50vmax 0 0; overflow: hidden; }       /* window/arch: architecture, hotels */
.feather { -webkit-mask-image: linear-gradient(to bottom, #000 70%, transparent);
           mask-image: linear-gradient(to bottom, #000 70%, transparent); }               /* image dissolving into the page colour */
.inset-reveal { clip-path: inset(0 0 0 0 round var(--radius-sm)); }                       /* animate inset() via the clip-reveal recipe */
.arch > img, .feather > img { width: 100%; height: 100%; object-fit: cover; object-position: var(--focus, 50% 40%); }
```
Derive the shape from the brand fact: an arch for a building with arches, a drawer for a cabinet grid, a porthole for a ship. A random blob is decoration and gets flagged.

### R5 Passe-partout frame and museum-label caption
```css
.framed { margin: 0; display: grid; gap: var(--spacing-3); justify-items: start; align-content: start; }   /* stops the mat stretching in a grid row */
.framed__mat {
  background: var(--color-paper-50);                                    /* mat: palette neutral, never pure white */
  padding: clamp(1rem, 6%, 3.5rem) clamp(1rem, 6%, 3.5rem) clamp(1.25rem, 8%, 4.5rem);   /* bottom-weighted mat (framing convention, UNVERIFIED as a rule) */
  box-shadow: inset 0 0 0 1px color-mix(in oklch, var(--color-ink-900) 12%, transparent), var(--shadow-raised);
}
.framed__mat img { display: block; width: 100%; height: auto; box-shadow: inset 0 0 0 1px rgb(0 0 0 / .08); }
.framed figcaption { font: 400 var(--text-caption) / 1.35 var(--font-body); max-width: 38ch; }
.framed figcaption b { display: block; font-weight: 600; }               /* title line, then "medium, place, year" */
```
```html
<figure class="framed"><div class="framed__mat"><img src="…" width="1600" height="2000" alt="…"></div>
  <figcaption><b>The pass, 19:40</b>Service light, forge kitchen, Lyon</figcaption></figure>
```
- **Mat width:** about 6–10% of the image width (DERIVED). Under 4% it reads as a border; over 15% it reads as a card.
- Keep the mat colour, line weight and caption format identical across the site.
- `--shadow-raised` must follow the site's light direction (research/06 §4.1–4.2).

### R6 Scroll-scrubbed sequence (use the `scroll-sequence` recipe; do not hand-roll)
```html
<section data-seq aria-label="The building assembles">
  <div data-seq-stage>
    <img data-seq-poster src="/seq/poster.avif" width="1920" height="1080" alt="Timber frame of the pavilion assembling floor by floor, ending on the finished facade at dusk" fetchpriority="high">
    <canvas data-seq-canvas aria-hidden="true"></canvas>
    <p data-seq-from="0" data-seq-to=".35">Cross-laminated timber, cut in the valley.</p>
  </div>
</section>
```
- The markup contract comes from `recipes/scroll-sequence/scroll-sequence.js`. The poster is the LCP and the reduced-motion still, and the captions are real HTML.
- Never gate the page on frame loading (research/06 §2.9).

### R7 Grade-consistency check (Pillow; run locally 2026-11-08 on synthetic images: it flagged the one cool image in a warm set)
```python
# grade_check.py: run with python3 -I grade_check.py <dir-or-files…>; needs Pillow ≥ 12.1 (get_flattened_data)
import sys, pathlib, statistics as st
from PIL import Image, ImageCms
to_lab = ImageCms.buildTransform(ImageCms.createProfile("sRGB"), ImageCms.createProfile("LAB"), "RGB", "LAB")
def stats(p):
    im = Image.open(p); w, h = im.size; im = im.convert("RGB"); im.thumbnail((256, 256))
    L, a, b = (list(c.get_flattened_data()) for c in ImageCms.applyTransform(im, to_lab).split())
    L = [v * 100 / 255 for v in L]; a = [v - 128 for v in a]; b = [v - 128 for v in b]
    return dict(file=p.name, ratio=round(w / h, 2), L=st.mean(L), contrast=st.pstdev(L),
                warm=st.mean(b), chroma=st.mean((x * x + y * y) ** .5 for x, y in zip(a, b)))
paths = [q for arg in sys.argv[1:] for q in (sorted(pathlib.Path(arg).glob("*.*")) if pathlib.Path(arg).is_dir() else [pathlib.Path(arg)])]
rows = [stats(p) for p in paths]
limits = dict(L=12, contrast=8, warm=6, chroma=10)        # allowed distance from the set median (DERIVED)
med = {k: st.median(r[k] for r in rows) for k in limits}
ratios = sorted({r["ratio"] for r in rows})
print(f"median L {med['L']:.0f} contrast {med['contrast']:.0f} warm(b*) {med['warm']:+.1f} chroma {med['chroma']:.0f} ratios {ratios}")
for r in rows:
    off = [f"{k} {r[k] - med[k]:+.1f}" for k in limits if abs(r[k] - med[k]) > limits[k]]
    print(("DRIFT " if off else "ok    ") + f"{r['file']:<28} ratio {r['ratio']:<5} " + ", ".join(off))
if len(ratios) > 3: print(f"WARN {len(ratios)} aspect ratios; keep a family of ≤ 3")
```
Run it per series, for example all food shots, not food and rooms mixed. A DRIFT line means: regrade the image, or reshoot it.

## Failure modes → fixes
| Symptom | Cause | Fix |
|---|---|---|
| Hero is a gradient, blob or SVG placeholder | No asset plan | Follow the source ladder: ask for client photos, then render in Blender; lint flags placeholder heroes (ARCHITECTURE §1) |
| Visitors recognise stock as "our dish/room" | Rung 5 used as identity | Move stock to ambience, or remove it; get real photography |
| The photo set looks like a collage | Mixed light, grade, angles and ratios | One preset; R7 until there are no DRIFT lines; ≤ 3 ratios; one angle per series |
| UI shadows contradict the photo light | The light token was set without looking at the photos | Set `--shadow-*` offsets from the photos' key light (research/06 §4.1) |
| Visible rectangle around a product or sequence | Image background ≠ section background | Match the render or world colour, or knock out the background (research/06 §2.9) |
| Mobile hero is a crushed centre crop | No portrait art | Supply separate 4:5 or 9:16 art via `<picture>` (R1) |
| Duotone on food or on colour-critical products | Treatment chosen for style alone | Use the full-colour grade; reserve duotone for archive or editorial |
| Grain looks like TV static | Opacity too high, or coloured noise | Opacity ≤ 0.25, desaturate, soft-light (R3) |
| Scenery shader behind a restaurant or spa | Rung 6 used outside abstract, tech or architecture brands | Remove it; use real photography and a material texture instead |
| AI image shows a dish the kitchen never made | Rung 7 depicting reality | Delete it; ledger audit; client photography only |
| Text baked into frames or images | Generated with text, or a flattened design | Regenerate without text; set the copy as HTML |
| An asset has no licence record | No ledger discipline | Add a `licences.json` entry; remove the asset if its source is unknown |

## Critic checks
- [imagery] The hero shows the business's real artefact from rung 1–3. For venues, it is not stock, scenery or AI. The source is confirmed against `licences.json`.
- [imagery] At most 3 aspect ratios appear across the 1440 px full-page capture. Images in a grid share one ratio.
- [imagery] R7 on the site's image folder reports no DRIFT inside a series. Any accepted exception is noted in `ART_DIRECTION.md`.
- [color_light] Shadows in the UI fall in the same direction as the key light in the hero photo, compared in the fold screenshot.
- [art_direction] The image treatment (mat, mask, duotone, grain) is identical everywhere it appears, and its shape or treatment traces back to the brand fact in the R2 record.
- [originality] No stock image is recognisable as a category cliché (crossed-arms doctor, robe-in-hotel, handshake, laughing students). There is no generic shader demo behind a non-abstract brand.
- [responsive] The 390 px capture shows portrait hero art, not a centre crop of the desktop art.
- [accessibility] Every informative `<img>` has purposeful alt text; decorative images have `alt=""`; sequence canvases are `aria-hidden` with a described poster; ambient video longer than 5 s has a pause control.
- [performance] The LCP image is the hero or poster `<img>`, with `fetchpriority="high"`, AVIF or WebP, ≤ 200 KB. A sequence stays within budget (§3) and loads after the LCP.
- [semantics] No text is baked into hero images or frames. A headline visible in a screenshot exists in the DOM.
