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
| login-04 (arrangement only) | `@shadcn/login-04`, item details read through the `shadcn` MCP (`view_items_in_registries`): "A login page with form and image", a block of 2 files. The files themselves were not fetched. | 2026-12-02 | MIT (shadcn/ui, https://github.com/shadcn-ui/ui/blob/main/LICENSE.md) | `concepts/site/_src/signin.html`, `auth.css` (`.auth`, `.auth-card`, `.auth-side`) | No code reused, only the arrangement: the form in a card beside a panel. The panel carries the ASAP mark and three links instead of an image, and stacks under the form below 860 px. |
| otp-input | @affectui, https://www.affectui.com/r/otp-input.json (free item, `get_source` through the `affectui` MCP) | 2026-12-02 | MIT, free item, per https://www.affectui.com/llms.txt | `_src/signin.html` (`.otp`), `auth.css`, `auth.js` | Upstream renders six inputs. Here one real `<input>` (`autocomplete="one-time-code"`, `inputmode="numeric"`, one label, paste works) sits over six drawn boxes, so a screen reader meets one field. Kept: the ring that glides to the current box, the short shake on a wrong code, the morph into "Verified". Added: a "Verify the code" submit button, the gateway's own error wording, and the hint that the code is checked at the sixth digit. Under `html.still` nothing moves. |
| thinking-orbs (placement rule only) | Libraries.dev `thinking-orbs` (reference `.claude/skills/libraries-dev/references/02-thinking-orbs.md`) | 2026-12-02 | MIT, Copyright (c) 2026 Jakub Antalik | `auth.css` (`.orb`) | No code reused. Only its rule is followed: a waiting animation for waits of 2 s and more, beside a text label. The three orbiting dots are our own CSS. |
| shine-border | Magic UI `shine-border`, https://magicui.design/r/shine-border.json, source read through the `magicui` MCP (`getRegistryItem`, `includeSource`) | 2026-12-02 | MIT (Magic UI) | `auth.css` (`.auth-shine`) | Upstream is a React component with a moving radial gradient behind a masked 1 px ring. Here it is plain CSS on the sign-in card: the same content-box mask, the site's cobalt colours, a 14 s loop that speeds up while the page waits for the account service, and no animation under `html.still`. The halo behind the card (`.auth-halo`, a conic gradient turned with an `@property` angle) is our own. |
| (none) the sign-in background | Original code, no third-party source | 2026-12-02 | ours | `auth-sky.js` | A Canvas 2D ribbon of 56 lines drawn from one path (the "one line" of the brand film). Written here; the Magic UI and Aceternity backgrounds were left out because they are recognisable. |

The engine marks in the data path are the same Simple Icons paths as the extension list (`index.html`), read by
`build.mjs` (`{{flow}}`). They are trademarks of their owners, and the figure says so.
