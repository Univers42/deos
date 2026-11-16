# {{SITE}} — Media brief (the signature asset)
> Owner: asset-director, from ART_DIRECTION.md · **Asset first:** the site is built around one signature asset, chosen
> by the visual-critic from ≥ 3 variants **before layout**. The palette and composition are then derived from it, and
> the build gate checks `assets/signature.json` (`bin/deos gate {{SITE}} build`).
> Why: `.design-engineering/references/motionsites-ai/analysis.md`. Asset first, then a strict spec, then one idea and
> one motion.

## The one asset
- **What it is:** a still, a looping video (3–8 s, a seamless loop), a cut-out subject (alpha), a live 3D object, or a
  frame sequence.
- **Why this business:** the swap test. It must look wrong on a competitor's site.
- **Subject:** what is in frame. Real products, places and people only. Generated people are never shown as staff or
  customers.
- **Where the type goes:**
  - behind the subject (cut-out over giant type), beside it, or over a calm area;
  - the safe area as a % of the frame;
  - the h1's lines and size from DESIGN_SYSTEM.

## Look (copied from ART_DIRECTION, made generator-ready)
| Axis | Value |
|---|---|
| Light | key direction and height, softness, colour temperature (K), fill ratio, rim |
| Lens and camera | focal length (mm, full-frame equivalent), height, angle, depth of field (f-stop) |
| Palette | 3–5 OKLCH values the asset must contain; the UI derives its accent from it |
| Material and texture | surfaces, grain or none |
| Motion (video or loop) | camera move and speed, subject motion, loop seam, duration |
| Negative list | the tropes it must not be: glow gradients, generic shader blobs, stock-smile people, "AI" sheen |

## Formats
- **Aspect ratios:** desktop 16:9, plus a phone **portrait cut** (9:16 or 4:5). Use separate art for portrait, not a crop.
- **Sizes:** the LCP poster at ≤ 200 KB AVIF/WebP. Video at ≤ 2.5 MB desktop and ≤ 1.2 MB phone (WebM VP9 + MP4 H.264).
  Alpha via PNG/WebP or VP9 alpha.
- **Reduced motion / Save-Data:** the still that replaces it.

## Variants (≥ 3, genuinely different: framing, light or subject, not seeds of one idea)
| id | Backend | Brief delta (what differs) | File (in `assets/signature/variants/`) | Licence / terms |
|---|---|---|---|---|
| a | | | | |
| b | | | | |
| c | | | | |

**Backends** (record exact settings so the variant can be reproduced):
- **Blender:** `.blend` or script, camera, samples. Alpha for cut-outs is free (film transparent).
- **Live three.js:** a capture of the live scene.
- **Licensed stock:** source URL, licence, author.
- **Free cloud generator** under the user's own account: service, model, its output licence, the prompt and seed. See
  `research/11-free-cloud-generators.md`. Paid services only if the user names them.

## Choice (written by the visual-critic, never the builder)
- **Variants sheet:** `bin/deos media sheet {{SITE}}` → `assets/signature/variants-sheet.jpg`.
- **Record the choice in `assets/signature.json`:**
  ```json
  { "version": 1, "brief": "MEDIA_BRIEF.md", "variants": [{ "id": "a", "file": "assets/signature/variants/a.webp", "kind": "image", "source": "blender", "licence": "own render" }], "chosen": "a", "chosenBy": "visual-critic (reviews/signature-<date>.json)", "derived": { "palette": ["oklch(…)"], "composition": "subject right third, h1 behind" } }
  ```
- **Derived:** the palette fed to tokens, the composition fed to ART_DIRECTION and PAGE_SPECIFICATIONS.
