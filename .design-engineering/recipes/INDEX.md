# Recipes index

Tested motion, depth, 3D and generative scenery code. Each folder holds:

- a `README.md` with frontmatter (`brand_fit`, `avoid_when`, `deps`, `perf_budget`, `reduced_motion`) and the
  sections When to use / Anatomy / Integration / Tuning knobs / Failure modes / Critic checks / Verification;
- the implementation;
- an offline `demo.html`, which the gate renders.

Load a recipe only when the build needs it. Choose between them with
`knowledge/motion/scroll-and-3d.md` (which technique tells the story most cheaply).

Status:

- **verified demo**: the offline demo renders in Chromium at desktop and mobile, with and without reduced
  motion, with 0 console errors, 0 network requests and no overflow. It was screenshot-reviewed, and its
  fallback path was exercised.
- **deps, verified in /tmp**: the library code was tested against the pinned npm tarballs outside the repo
  (the repo installs none of them). Its `demo.html` shows the dependency-free fallback path only.
- **blender-verified**: renders produced by local Blender 5.2.2 runs.

| Recipe | Technique | Brand fit | Deps | Perf cost | Reduced motion | Status |
|---|---|---|---|---|---|---|
| [scroll-sequence](scroll-sequence/README.md) | Canvas image sequence scrubbed by scroll (sticky stage, priority stride loading, bitmap cache); `video.currentTime` variant | products, hardware, automotive, architecture walk-throughs | none | ≤ 8 MB desktop / ≤ 3 MB mobile; poster is the LCP; decoded cache ≤ 192 MB | poster only, every caption visible, nothing fetched | verified demo |
| [layered-parallax](layered-parallax/README.md) | 3–6 depth planes on a CSS view timeline, plus a cut-out subject between headline layers | outdoor, travel, hospitality, editorial | none | compositor transforms only; plates ≤ 300 KB | static composition | verified demo |
| [sticky-stack](sticky-stack/README.md) | Sticky cards that scale and dim as the next one covers them | studios, case studies, services | none | 2 compositor animations per card; ≤ 6 cards | cards stack, never scale or dim | verified demo |
| [text-reveal](text-reveal/README.md) | Masked line-by-line reveal (accessible split), plus a GSAP SplitText variant | editorial, luxury, fashion, hospitality | none (variant: gsap 3.15.1) | split once after fonts; translate only | no split, text as authored | verified demo |
| [view-transitions](view-transitions/README.md) | Same-document View Transitions gallery → detail morph; cross-document notes | galleries, shops, portfolios | none | ≤ 600 ms, 1–3 shared elements | no transition; focus and history unchanged | verified demo |
| [marquee](marquee/README.md) | Accessible infinite marquee (clone + translate, pause control, focus mode) | hospitality, events, fashion, press strips | none | 1 compositor animation per group; paused off-screen | static wrapped list | verified demo |
| [clip-reveal](clip-reveal/README.md) | `clip-path` image reveals on a view timeline, inside passe-partout frames | galleries, photography, architecture, museums | none | clip-path repaint; ≤ 4 revealing at once | images shown as hung | verified demo |
| [light-and-depth](light-and-depth/README.md) | One light angle drives all shadows, rims and bevels; lightness elevation on dark; grain; glass with solid fallback | every brand (a token system) | none | static shadows; ≤ 2 glass surfaces | hover lift instant; glass opaque under reduced transparency | verified demo |
| [lenis-gsap](lenis-gsap/README.md) | Lenis smooth wheel scroll on GSAP's ticker, synced with ScrollTrigger; own anchors + focus | calm / cinematic brands with scroll choreography | lenis 1.3.27, gsap 3.15.1, @gsap/react 2.1.2 | 5.4 KB gzip (Lenis); one rAF loop | Lenis never created; preference followed live | deps, verified in /tmp |
| [three-hero](three-hero/README.md) | React Three Fiber product turned by scroll: on-demand rendering, DPR clamp, self-hosted HDRI, contact shadows, poster LCP | products with a real model (hardware, design objects) | three 0.187.0, @react-three/fiber 9.8.2, @react-three/drei 10.7.9, next 16.4.5 | 3D chunk 291 KB gzip, loaded lazily near the viewport; frames only while the turn changes | poster only, 3D never downloaded | deps, verified in /tmp |
| [scroll-film](scroll-film/README.md) | One live R3F model, one camera keyframed by each chapter's scroll progress (smootherstep + damping), framed opposite the text with `setViewOffset`; labels projected from the model; a still per chapter as the fallback | products with a real model and 3–5 story beats | three 0.187.0, R3F 9.8.2, drei 10.7.9 (+ three-hero) | three-hero's chunk; dpr ≤ 1.5; 0 draws idle | every chapter's still in normal flow, nothing fetched | deps, verified in /tmp (maths: `node --test`, demo verified; live loop runs on Riser) |
| [sun-study](sun-study/README.md) | Blender scene exported as JSON (`--export-model`) and rebuilt in vanilla three.js as an architect's white model with ink edges, lit by real solar geometry along scroll; fallback triptych rendered from the live scene with Playwright | architecture, landscape, urbanism, anything sold on daylight | three 0.187.0; Blender 5.2.2 for the export | DPR ≤ 1.5/1.25, shadow map 2048²/1024², trees instanced in 1 draw; 0 draws idle (UNVERIFIED by trace) | triptych of stills (CSS, before JS) | deps, verified in /tmp (maths: `node --test`, demo verified; scene runs on Atelier North) |
| [light-through-liquid](light-through-liquid/README.md) | Live three.js glasses whose colour is Beer–Lambert transmission (`exp(−σ·path)`) from the same σ as the Cycles renders; camera matched to the Blender lens; three.js vendored into a static site with Next's bundled terser | wine, spirits, perfume, coffee, glass, anything sold on colour in liquid | three 0.187.0 (vendored) | transmission pass; DPR ≤ 1.5/1.25, transmission scale 0.5 on phones; idle after 1.5 s | the poster still and every caption | deps, verified in /tmp (maths: `node --test`, vendor script output byte-identical; demo verified; scene runs on VERRE) |
| [scenery-waves](scenery-waves/README.md) | Token-bound WebGL backdrop: fbm + two-level domain warp, stretched into fog banks or swell; seamless loop; `deosRenderFrame` | abstract, data, climate, deep-tech, infrastructure (backdrop only) | none | DPR ≤ 1.5 at 0.6× res, ≤ 30 fps, paused off-screen/hidden | one still; CSS gradient poster without WebGL | verified demo |
| [scenery-flowfield](scenery-flowfield/README.md) | Curl-noise streamlines on canvas 2D that draw themselves once (plotter look), then hold; `deosRenderFrame` | wind/water/energy engineering, architecture, research | none | DPR ≤ 1.5, ~0.5 particles/1000 px², zero work once drawn (~26 s) | finished drawing at once | verified demo |
| [scenery-contours](scenery-contours/README.md) | Topographic contours by marching squares over seeded noise (index lines + one datum), slow seamless morph or still; `deosRenderFrame` | landscape architecture, urbanism, surveying, outdoor, editorial about place | none | DPR ≤ 2, ~75 ms/redraw (software) capped at 12/s, paused off-screen | one still | verified demo |
| [scenery-terrain-flight](scenery-terrain-flight/README.md) | Token-bound raymarched valley flight (eroded fbm, river, soft shadows, aerial perspective), sun from afternoon to dusk; live, or `deosRenderFrame` → `frames render` → `frames encode` / MP4 for scroll-sequence | geospatial, survey, hydrology, avalanche/mountain safety, landscape architecture | none | offline 3.1 s/frame at 960×540 (software GL); 72 frames = 0.76 MB WebP or 783 KB MP4; live 0.5× res, 90 steps, ≤ 24 fps, plays once then stops | one still (golden hour); CSS landscape poster without WebGL | verified demo |
| [blender-turntable](blender-turntable/README.md) | Headless Blender Cycles turntable of a real model → numbered PNGs + turntable.json → `bin/deos frames encode` | products, design objects, architecture models | Blender 5.2.2 (local) | offline only: ~20 s/frame at 960×540 on this CPU; page cost is scroll-sequence's | n/a (scroll-sequence shows the poster) | blender-verified |

## Picking quickly

| The story is… | Use |
|---|---|
| A product turning, exploding or assembling on a fixed path | blender-turntable → scroll-sequence |
| A product the visitor should feel is live 3D, with a real model | three-hero (poster first) |
| Depth in a landscape, interior or portrait hero | layered-parallax |
| A set of projects or steps, read one at a time | sticky-stack |
| Headlines that arrive with intent | text-reveal (sparingly) |
| A grid that opens into a detail | view-transitions |
| Images that "arrive" in an editorial sequence | clip-reveal |
| Depth and material on every surface | light-and-depth (always) |
| Press logos, ticker of offers | marquee |
| One real object with several beats (fill it, take it apart, look inside), one continuous shot | scroll-film (after three-hero's gate and poster) |
| A building or site whose argument is daylight | sun-study (white model + real sun) |
| A liquid whose colour is the product | light-through-liquid |
| Scroll choreography that benefits from eased input | lenis-gsap (only with a stated reason) |
| A terrain business (survey, flood, avalanche) needs a hero film of ground it cannot photograph | scenery-terrain-flight → frames render → scroll-sequence (or live, as a backdrop) |
| An abstract brand with no photographable subject needs atmosphere | scenery-waves / scenery-flowfield / scenery-contours, chosen by a motif that means something for the business (fog for weather data, flow for wind, ground for landscape). Never in place of a venue's real photography |

The scenery recipes share the same token contract: the `--color-scenery-*` aliases mapped onto brand tokens, and a
duration token for the time scale. They take a `seed` and expose `window.deosRenderFrame(i, n)` and
`window.deosSceneReady` for `bin/deos frames render`. Each README names the "generic shader demo" anti-pattern
and the critic checks for it.
