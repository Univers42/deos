# DEOS asset-first pipeline — design

Date: 2026-11-16 · Owner: claude (lead), delegated by dlesieur · Status: approved to start by the user in chat ("we need
to improve the harness so we can keep up with same kind of result using the same techniques").

## Why

The forensics of motionsites.ai (`.design-engineering/references/motionsites-ai/analysis.md`) show the order its
sites are built in:
1. one high-end hero asset (image or looping video);
2. then a strict build spec;
3. one composition idea and one signature motion per site.

DEOS has the spec half: discovery, direction, tokens, contracts. It designs the page first and fills it with assets
afterwards, which is the opposite order.

## User decisions (2026-11-16)

- **Hero media may come from cloud generators if they are free.** Each service is reached through a local MCP or an
  API key under the user's own account for that service; nothing goes through an Anthropic-side connector or account.
  Paid services stay out unless the user names one later.
- **ffmpeg is installed** (8.0.1, `/usr/bin/ffmpeg`; `bin/deos doctor` PASS).

## Goals

- **A1. Asset first, as a gate.**
  - Before layout, the site has a **signature asset**: chosen by the critic from ≥ 3 variants, recorded in
    `design/assets/signature.json`, with source, licence and brief.
  - The palette and the composition are derived from it.
  - `bin/deos gate <site> build` requires it.
  - Existing sites get one through the same process, never by waiver.
- **A2. A media brief.**
  - `design/MEDIA_BRIEF.md` turns the direction's words (subject, light, lens, palette, material, where the type goes,
    loop and motion) into a generation brief.
  - The brief is backend-neutral: it compiles to Blender scene parameters, a generator prompt, or a stock search.
- **A3. Backends.**
  - Local: Blender (alpha renders, so cut-outs come free), live three.js, procedural.
  - Licensed stock.
  - **Free cloud generators** via the user's own accounts, with each backend's free-tier terms, output licence and data
    handling verified and recorded.
  - Paid backends are off.
- **A4. Recipes for the recurring effects**, each proven on a site per [[deos-capture-every-process]]:
  - `video-hero`: a muted loop, a poster as LCP, a reduced-motion still, a pause control (WCAG 2.2.2), paused
    off-screen, and an ffmpeg encode;
  - `cutout-over-type`: an alpha subject in front of giant display type;
  - `particle-figure`: points sampled from a GLB surface or depth, morphing on scroll;
  - `image-orbit`: a sphere or coverflow of images.
- **A5. A one-file spec export.** `bin/deos spec export <site>` packs the approved docs, tokens, interactions, contracts
  and asset manifest into one build spec, so any agent or AI builder gets a complete, taste-free brief.

## Non-goals and anti-goals

- No paid generators. No scraping or paywall workarounds (motionsites' Terms). No stock or generated media without a
  recorded licence.
- No generated people presented as real customers or staff. No fake testimonials (existing honesty rules).
- The asset must not become a trope: no glow-gradient "AI" look, no generic shader blob (`craft/anti-patterns.md`).

## Order

1. Research the free cloud backends: terms, quotas, output licences, MCP or API, data handling → knowledge plus a
   `TOOLING_GUIDE` row each.
2. Engine:
   - the `signature.json` schema and gate check;
   - `deos media sheet` (a variants contact sheet for the critic);
   - `deos spec export`.
   
   TDD, then `npm test`.
3. Process:
   - the `MEDIA_BRIEF.md` template;
   - `/asset-production` and `/creative-direction` updated to put the asset first;
   - the critic's variant-selection step.
4. Recipes, proven on the demo sites' next rounds: Riser (live 3D, already its signature), Atelier North
   (cut-out over type from Blender alpha), VERRE (a video hero from a Blender candlelit loop, or a free generator).
