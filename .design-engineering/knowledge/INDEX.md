# DEOS knowledge library — index

Load on demand. Each module follows the same shape: *Why it matters → Principles → Decisions & defaults → Recipes → Failure modes → fixes → Critic checks*, so an agent can read only the part it needs (`grep -n '^## ' <file>`).

## Route by task

| You are… | Load first | Then, if needed |
|---|---|---|
| Running discovery / writing the brief | `craft/brand-languages.md` | `craft/copywriting.md`, `ux/ia-navigation-conversion.md` |
| Analysing references | `craft/premium-principles.md`, `craft/anti-patterns.md` | `foundations/composition-and-layout.md` |
| Setting art direction (creative director) | `craft/brand-languages.md`, `foundations/color-and-light.md`, `foundations/typography.md` | `craft/imagery-and-art-direction.md`, `foundations/art-mathematics.md` |
| Choosing the page frame | `layout/ui-shells.md` (*Choosing a shell from the brief*) | `ux/ia-navigation-conversion.md` |
| Choosing the hero | `layout/hero-compositions.md` (*Decision table*) | `motion/scroll-and-3d.md` |
| Composing a page around a 3D object (stage, layers, chapters) | `layout/3d-composition.md` (*The stage contract*, *The framing-change rule*) | `motion/3d-scroll-sites.md`, `layout/hero-compositions.md` (archetypes 9, 10) |
| Sequencing the page | `layout/section-patterns.md` (*Pacing*) | `foundations/spacing-and-rhythm.md` |
| Choosing a scale ratio, ramp or easing curve | `foundations/art-mathematics.md` | `engineering/design-tokens.md` |
| Building tokens (visual designer) | `engineering/design-tokens.md`, `foundations/color-and-light.md` | `foundations/typography.md`, `foundations/spacing-and-rhythm.md` |
| Planning imagery (asset director) | `craft/imagery-and-art-direction.md` | `foundations/color-and-light.md` (*The lighting model*), `../recipes/INDEX.md` (renders, sequences, scenery) |
| Choreographing motion (motion designer) | `motion/motion-principles.md` | `motion/scroll-and-3d.md`, `../recipes/INDEX.md` |
| Building sections (design engineer) | `engineering/semantic-html.md`, `engineering/modern-css.md` | `engineering/react-next.md`, `ux/forms-and-states.md`, `ux/responsive.md` |
| Writing copy | `craft/copywriting.md` | `craft/brand-languages.md` |
| Reviewing (visual critic) | the *Critic checks* section of every module relevant to the round, `craft/anti-patterns.md` | `../evaluations/rubric.json` anchors |
| QA, accessibility, performance | `ux/accessibility.md`, `engineering/performance.md` | `ux/heuristics.md`, `ux/responsive.md` |
| Pulling community components, 3D parts or free assets | `engineering/community-sources.md` | `../recipes/INDEX.md`, `motion/3d-scroll-sites.md`, `craft/anti-patterns.md` |

## Modules

### foundations/
| Module | Covers |
|---|---|
| `composition-and-layout.md` | grids, proportion, focal hierarchy, asymmetry, figure–ground, layering |
| `spacing-and-rhythm.md` | spacing scales, vertical rhythm, density, section pacing |
| `typography.md` | typography as brand voice: pairing, scales, measure, optical sizing, licensing |
| `color-and-light.md` | perceptual colour (OKLCH), palettes by brand, contrast, and **the lighting model** for layered UI (key light, depth, shadow, glow) |
| `art-mathematics.md` | which maths-flavoured rules are measured, judged, chosen or myth: scale ratios, the golden-section evidence, OKLCH ramps and gamut, light direction, easing and springs, grid maths |

### layout/
| Module | Covers |
|---|---|
| `ui-shells.md` | 15 page frames (single-page marketing, editorial, portfolio, e-commerce, docs, SaaS, dashboard, immersive canvas, split-screen, fullscreen slides, layered z-depth, command palette, map-first, chat, mobile app), z-scale tokens, glass layers, and how to choose from the brief |
| `hero-compositions.md` | the hero catalogue — every composition archetype, defaults, failure modes, brief → 3 candidates table |
| `section-patterns.md` | the section catalogue and pacing rules for a full page |
| `3d-composition.md` | composing the page around a 3D object: one persistent stage with DOM anchors, type behind and labels in front, scale contrast, the framing-change rule, crossing sections, stylisation by brand (line art, white model, glass, toon, point cloud), light and lens, ground shifts, pointer, mobile, reduced-motion stills, the `deosSettled` settle contract, critic checks |

### craft/
| Module | Covers |
|---|---|
| `brand-languages.md` | industry matrix and the method for deriving a unique visual language from a brief |
| `premium-principles.md` | what separates agency-grade work from competent work, observable criteria |
| `imagery-and-art-direction.md` | photography, 3D renders, frame sequences, generative scenery, licensing, the asset plan |
| `copywriting.md` | headlines, voice, specificity, CTA language, banned filler |
| `anti-patterns.md` | the template-tell catalogue the critic and the audit look for |

### motion/
| Module | Covers |
|---|---|
| `motion-principles.md` | easing, duration, choreography, one signature moment, reduced motion |
| `scroll-and-3d.md` | choosing between CSS scroll timelines, GSAP, frame sequences, video scrub, Three.js; budgets |
| `3d-scroll-sites.md` | frame sequence vs live 3D vs white model; one source of truth for renders and live geometry; scroll-film camera rules, framing clear of text, budgets, verifying 3D, three.js r186+ gotchas |

### engineering/
| Module | Covers |
|---|---|
| `semantic-html.md` | landmarks, headings, metadata, structured data |
| `modern-css.md` | container queries, `:has()`, cascade layers, `clamp()`, scroll-driven animation, view transitions |
| `react-next.md` | Next.js 16 architecture for marketing and editorial sites, static export, images, fonts |
| `design-tokens.md` | W3C DTCG and the DEOS token engine (`bin/deos tokens`) |
| `performance.md` | budgets for art-directed sites: LCP imagery, frame sequences, WebGL |
| `community-sources.md` | shadcn registries (shortlist with verified licences, deps, trope risk), affectUI, Libraries.dev, 21st.dev and their MCP servers, porting a React part to a static site, the registry procedure and `components.json`, drei and post-processing for 3D composition, Poly Haven (CC0 + API terms) fetch-and-self-host, the Figma call budget and ledger, headless Blender and blender-mcp |

### ux/
| Module | Covers |
|---|---|
| `heuristics.md` | usability heuristics applied to marketing sites and apps |
| `ia-navigation-conversion.md` | sitemap, navigation patterns, conversion paths |
| `forms-and-states.md` | forms, validation, every interaction state |
| `responsive.md` | mobile as its own composition, not a squeezed desktop |
| `accessibility.md` | WCAG 2.2 AA working checklist by success criterion |

## Related
- Tested code: `../recipes/INDEX.md` (motion, 3D, scroll sequences, scenery).
- Interview: `../discovery/questionnaire.md` and `protocol.json`.
- Scoring: `../evaluations/rubric.json`, `../evaluations/calibration/README.md`.
- Sources and research notes: `../research/`.
