# Reference — MotionSites AI (https://motionsites.ai/)

> Captured 2026-11-16 with `bin/deos refs capture https://motionsites.ai/ --name motionsites-ai`. The desktop and mobile folds and the census are in this folder.
> Read with the lead's own eyes from desktop folds 01–03. The gallery is a prompt store by Viktor Odainyi ("Viktor Oddy" on YouTube and X).

## Boundaries (from the site's Terms of Use, read 2026-11-16)

The Terms say: "Don't scrape, automate bulk access, or try to bypass paywalls or access controls", and "Don't resell, redistribute, or share the prompt text… Don't republish the prompt library". So:

- Crown-marked prompts are paid. They are **never** fetched by resetting sessions ("private mode") or any other workaround.
- No prompt text, free or paid, is stored in DEOS.
- Only a handful of normal page views were made: home, `/3d-websites`, `/mcp`, `/terms`.
- The legitimate route to the prompts is a paid plan plus their MCP ("Free to connect · all prompts on paid plans", `/mcp`). The Terms allow using prompts in your own projects.
- Author's GitHub: `viktoroddy` has 0 public repos (`api.github.com/users/viktoroddy`, 2026-11-16). There is no code to study there.

## What the gallery shows (about 40 showcase sites, read from the thumbnails)

| Dimension | What it does (observable) | Why it works |
|---|---|---|
| Layout | Each showcase: one dominant subject, a minimal nav, one CTA. Display type is huge, often **behind or around a cut-out subject** ("HALDOREN", "HI, I'M JACK", "OBSIDIAN", "red poppy"). Little else above the fold. | The subject and the type form a single image. There is nothing to read before the picture lands. |
| Typography | Heavy grotesks and condensed caps at 10–20vw; occasional serif or italic contrast; tiny UI labels. | Extreme scale contrast (more than 8× display to UI). |
| Colour | Dark studios (near-black) or white studios; colour comes from the imagery, not the UI. | The UI recedes and the asset carries the palette. |
| Spacing | Sparse first folds; dense, catalogue-like inner sections. | |
| Imagery | **This is what makes them.** Photoreal, art-directed hero media in every card: models in studios, products, landscapes, particle portraits. Much of it reads as AI-generated stills or **looping video**. The store sells "Animated backgrounds… Explore Videos" as a product, and its Terms list "video backgrounds" as its own IP. | One expensive-looking asset makes a simple layout feel like a 10K site. |
| Navigation | Pill navs, glass chips, small CTAs. | |
| Motion | From the card labels: scroll-driven 3D ("Particle Self"), hover ink reveal, carousels, orbiting image spheres, 3D shelves and coverflow, virtual store scenes, a 3D product ("Roadster 3D"), 3D characters ("Agehana"), a game menu. | Each site has one signature motion, not ten. |
| Components | Standard React, Tailwind and motion parts. The prompts target AI builders: Lovable, Bolt, Cursor, Claude (Terms). | The prompt is a build spec: stack, fonts, colours, asset URLs, section-by-section layout and timings. |
| Atmosphere | Fashion and tech-editorial; "premium AI". | |
| Distinctiveness | The subject (asset), the giant type layered with it, and one motion idea. | |

## Lessons for DEOS

1. **The asset is the design.** DEOS docs already do what their prompts do: specs, tokens, contracts, timings. DEOS has lacked the asset. For our demo sites the levers are a stronger signature asset (live 3D, Blender renders, real or licensed photo and video) and giant type layered with it (`knowledge/layout/3d-composition.md` § Layering).
2. **AI-generated hero video is their main lever, and DEOS can't run it locally.** `bin/deos doctor` reports no GPU. Using it means a cloud generator (fal, Replicate, Runway, Kling…), and it must be the user's explicit choice: prompts leave the machine (user rule) and it costs money. Until then, DEOS uses Blender, live three.js and licensed stock video.
3. **These 3D effects are worth recipes.** They are generic techniques, not anyone's design:
   - a particle figure (points sampled from a GLB or depth map, scroll-morphed);
   - an image orbit sphere or coverflow;
   - type behind a cut-out subject (partly covered by `layered-parallax`);
   - a looping video hero with a poster and reduced-motion still.
4. **Each site gets one signature motion and one subject.** This confirms DEOS's existing rule (`motion/motion-principles.md`, "one signature moment").

**Take:** subject-plus-giant-type compositions, one signature motion per site, an asset-first budget.
**Don't take:** their prompt text (licensed), their assets (their IP), "AI landing page" tropes (glow gradients, "UNLOCK YOUR AI" headlines).
**Relevance:** all demo sites; it confirms the 3D-composition delta (Riser) and argues for stronger hero assets on Atelier North and VERRE.
