# asap — Technical spec
> Owner: design-engineer

## Stack & versions (verified)
## Folder structure (sections/, ui/, motion/, styles/)
## Token integration (tokens.css / theme.css)
## Assets & media pipeline
## Commands (dev / build / lint / start)
## Constraints & known limitations

## Decision, 2 December 2026: runtime libraries for the homepage journey
React 19.3.1, react-dom 19.3.1 and @react-three/fiber 9.8.2 are allowed for the scroll-driven opening ("the journey"),
next to three.js r170. Asked for by the owner on 1 December 2026; this replaces the earlier rule that three.js was the
only new runtime library. They are bundled into `concepts/site/journey/journey.js`; three.js is shared through the
page's import map. Rules and measurements: `docs/IMMERSIVE_3D_PLAYBOOK.md` at the repository root.

## Third-party code

Parts found with `/ui-sources` on 2 December 2026 (MCP servers `magicui`, `affectui`, `shadcn`; the vendored
`libraries-dev` skill). This is a static site, so nothing is installed: each mechanism is rewritten in plain JS and CSS
(`community-sources.md` Recipe 9). No React, no `motion`, no runtime request. Every part stops with `html.still`
(system reduced motion or the nav's "Pause animations") and off screen.

| Item | Source (registry / URL) | Version or fetch date | Licence (URL) | Files | Changes from upstream |
|---|---|---|---|---|---|
| animated-beam | @magicui, https://magicui.design/r/animated-beam.json (read through the `magicui` MCP) | 2026-12-02 | MIT, Copyright (c) Magic UI (https://github.com/magicuidesign/magicui/blob/main/LICENSE.md) | `concepts/site/fx.js` (data path), `fx.css` (`.flow`) | Path measured between real elements, redrawn by ResizeObserver, kept. Quadratic curve became a cubic. The sliding gradient became a dash travelling on the path (head plus soft trail). Default orange and violet replaced by `--cobalt-lt`. |
| integration-beam (timing only) | @affectui, https://www.affectui.com/r/integration-beam.json (free item, `get_source` through the `affectui` MCP) | 2026-12-02 | MIT, free item, per https://www.affectui.com/llms.txt | `fx.js` | Only the choreography is reused: 1500 ms per pulse, 280 ms stagger, 1500 ms rest, the target lights up on arrival. Reads and writes alternate. On phones the engines wrap, so one trunk line replaces seven. |
| number-ticker | @magicui, https://magicui.design/r/number-ticker.json | 2026-12-02 | MIT, Copyright (c) Magic UI | `fx.js`, `fx.css` (`.num-tick`) | Same spring (stiffness 100, damping 60), started once in view. The real value stays in the page for assistive technology; only an `aria-hidden` copy counts. |
| border-beam, pulse-inner | Libraries.dev `border-beam` 1.4.1 (reference `.claude/skills/libraries-dev/references/01-border-beam.md`) | 2026-12-02 | MIT, Copyright (c) 2026 Jakub Antalik (https://github.com/Jakubantalik/Libraries.dev/blob/main/LICENSE) | `fx.css` (`.pill.beam`), `fx.js` | Placed where the author's rules put it (a call-to-action button). The shared rAF loop and blur layers became one CSS opacity animation on an inset glow kept to the button's edge, so the label stays at 6.6:1. It breathes three times when first on screen, then rests. |

The engine marks in the data path are the same Simple Icons paths as the extension list (`index.html`), read by
`build.mjs` (`{{flow}}`). They are trademarks of their owners, and the figure says so.
