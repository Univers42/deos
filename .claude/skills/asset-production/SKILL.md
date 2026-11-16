---
name: asset-production
description: Produce the imagery for a site per ASSET_PLAN.md — optimized photography, Blender renders, token-bound generative scenery, scroll-scrubbed frame sequences — with a licence ledger. Use when a site needs real visuals, 3D-looking objects, or "frames of images"; never ship gradient placeholders.
argument-hint: <site>
---

# /asset-production $ARGUMENTS

Delegate to the **asset-director** (load `knowledge/craft/imagery-and-art-direction.md` and `knowledge/motion/scroll-and-3d.md`).

0. **The signature asset comes first** (asset first, `references/motionsites-ai/analysis.md`).
   - Write `MEDIA_BRIEF.md` (template in `templates/project/`). Produce ≥ 3 variants into `design/assets/signature/variants/` with any backend:
     - Blender: alpha renders give cut-outs for free;
     - a live-scene capture;
     - licensed stock;
     - a **free** cloud generator under the user's own account (`research/11-free-cloud-generators.md`; paid only if the user names it).
   - Run `bin/deos media sheet <site>`. The visual-critic chooses.
   - Record `design/assets/signature.json` with source, licence and, for generators, model, prompt and seed.
   - The video hero (`recipes/video-hero`) encodes with ffmpeg: WebM VP9 + MP4 H.264, a poster as LCP, a reduced-motion still.
1. Use ASSET_PLAN.md: one row per asset (id, use, subject and framing, source, status) and one grade for the whole set.
2. Produce each asset with the pipeline its source calls for:
   - **Photography**: `bin/deos images optimize <in> --out sites/<site>/public/images --formats avif,webp`.
   - **Blender**: `blender -b -P .design-engineering/recipes/blender-turntable/render_turntable.py -- …`, or a site-specific script in `design/assets/blender/`. Render frames to `design/assets/raw/`, which is gitignored.
   - **Generative scenery**: a `recipes/scenery-*` scene bound to the site tokens, rendered with `bin/deos frames render <scene.html> --out … --frames N`.
   - **Video**: `bin/deos frames extract <video> --out …`.
   - **Sequences**: `bin/deos frames encode <pngDir> --out sites/<site>/public/seq/<name> --width 1920 --mobile-width 900`. Keep each one at ≤ 10 MB.
   - **Live 3D** (load `knowledge/motion/3d-scroll-sites.md`): the Blender script that renders the stills also exports the live geometry: a GLB plus a manifest, or the scene as JSON (`--export-model`, see `recipes/sun-study/export_model.py`). Make the fallback stills from that source: Blender renders, or `recipes/sun-study/posters.mjs` on the live scene. Never retype a dimension.
3. Record every asset in `design/assets/licences.json`.
4. LOOK at every output. Check sharpness, grade consistency, background seams, and that each asset is on-brief.
