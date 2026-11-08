---
title: UI Shells Catalogue (navigation, grid, layering, states, stacks)
id: layout/ui-shells
load_when: starting a new site or app, choosing the overall page frame, navigation model, app shell, sidebar and topbar, dashboard, docs site, e-commerce PLP PDP cart checkout, portfolio, editorial site, immersive WebGL world, split-screen, scroll-snap slides, layered panels, sheets, drawers, glass, z-index or z-scale tokens, command palette, map-first, chat or AI app, mobile app shell, PWA
rubric: [message_ia, interaction, responsive, composition, art_direction, accessibility, semantics, token_adherence, performance, runtime_health]
sources: [research/06-premium-techniques.md §2.5 (Lenis), §3.5, §5.1–§5.5 (z ladder, overlap, glass, sticky stacks, app-shell patterns; keys L1 L2 L4 U1 U2 U3 B2 B6), §6.1–§6.2 (category realism), research/07-creator-forensics.md §3.1 (Codrops stacks, single render clock), knowledge/engineering/design-tokens.md:210-212 (existing z tokens header 50, overlay 80, toast 100), knowledge/foundations/composition-and-layout.md (z-depth rules, page grid R1, overlap R4), knowledge/ux/ia-navigation-conversion.md (navigation patterns), knowledge/ux/responsive.md (breakpoints), knowledge/layout/section-patterns.md, knowledge/layout/hero-compositions.md, modern-web-guidance 0.0.194 (Apache-2.0) guides ui-components/navigation-drawer.md, ui-components/stack-drill-down.md, ui-components/persistent-toast-notifications.md, ui-behaviors/animate-to-from-top-layer.md, ui-behaviors/prevent-page-scroll-under-modal-dialog.md, ui-behaviors/light-dismiss-a-dialog.md, ui-behaviors/cross-document-transitions.md, ui-behaviors/same-document-transitions.md, ui-behaviors/scroll-snap-state-sync.md, ui-atoms/state-aware-sticky-headers.md, ui-atoms/responsive-table.md, ui-components/scrollspy.md, visual-design/expose-canvas-content-to-browser-features.md, css/css-layout.md, ui-behaviors/persistent-top-layer-ui.md, npm registry `npm view <pkg> version license` run 2026-11-08 (versions and licences below), WAI-ARIA 1.2 log role https://www.w3.org/TR/wai-aria-1.2/#log, ARIA APG combobox https://www.w3.org/WAI/ARIA/apg/patterns/combobox/, WCAG 2.2 https://www.w3.org/TR/WCAG22/]
---
# UI Shells Catalogue

## Why it matters
- The shell is the frame every page lives in: how people move, what stays on screen, what slides over what, and how all of that survives at 390 px. Pick the wrong shell and no section craft saves the site: a sidebar app shell on a brand site, a marketing page for a tool people use daily, a WebGL world for a restaurant that needs its hours found in 5 seconds.
- Most layering bugs (menus under headers, `z-index: 9999` wars, scroll bleeding under modals, focus lost behind a drawer) come from having no layering model. This doc gives one: a z-scale token set plus the browser's top layer.
- 15 shells follow. Each lists the navigation model, layout grid, layering strategy, responsive behaviour, state patterns and recommended stacks, then a decision table maps brief words to shells.

## Principles
1. **The job picks the shell.** Read once (editorial), browse and buy (commerce), find and learn (docs), work daily (app), feel (immersive). One primary shell per route group. A marketing site and its product app may use different shells but share every token.
2. **Navigation is visible before it is clever.** Palettes, gestures and hidden menus accelerate; they never replace a visible path (ia doc: no desktop hamburger under 7 links).
3. **The top layer beats z-index.** Modals, popovers, menus, drawers and toasts go to the browser's top layer (`<dialog>.showModal()`, `popover`), which renders above every stacking context regardless of z-index (mwg navigation-drawer.md). The `--z-*` scale is only for in-flow layers: sticky chrome, raised panels, canvases.
4. **One scroll owner per region.** Marketing and editorial: the document scrolls. Apps: the document is fixed at `100dvh` and named regions scroll. Never both, or sticky and scroll restoration break.
5. **Couple depth cues.** Each step up the ladder is lighter on dark UI and more diffuse in shadow on light UI, using one light direction [06 §5.1 L1 L4]. At most 3 planes in view, plus chrome.
6. **State lives in the URL** where a person could share it or press Back: filters, tabs, selected item, open sheet, slide number.
7. **Every shell has a reduced path:** reduced motion, no WebGL, no JS for content routes, keyboard only, 200 % zoom (WCAG 1.4.10).
8. **The brief's own words win.** If it asks for a sidebar on a marketing site, build the best one and record why.

## Decisions & defaults

### The z-scale token set (global tier; keeps the existing `header 50`, `overlay 80`, `toast 100`)
| Token | Value | Holds | Elevation coupling (shadow · surface · blur) |
|---|---|---|---|
| `--z-backdrop` | -1 | fixed WebGL canvas, atmosphere plate behind content | none · `--color-surface-page` · none |
| `--z-base` | 0 | page content | none · page |
| `--z-raised` | 1 | overlapping cards and panels inside a section | `--shadow-raised` · `--color-surface-raised` |
| `--z-sticky` | 20 | in-content sticky: table headers, scrolly media, sub-nav, filter bar | hairline + `--shadow-raised` · raised |
| `--z-rail` | 30 | sidebars, inspectors and map panels that overlay content when narrow | `--shadow-overlay` · raised |
| `--z-header` | 50 | site header, app topbar, immersive HUD | hairline when stuck · raised at ≥ .85 alpha · optional blur 8–12 px |
| `--z-dock` | 60 | mobile tab bar, sticky add-to-cart, booking bar | `--shadow-overlay` (upward) · raised |
| `--z-overlay` | 80 | fallback scrim and drawer when the top layer isn't used | `--shadow-overlay` · `--color-surface-overlay` |
| `--z-modal` | 90 | fallback modal only | `--shadow-modal` · overlay + `--color-scrim` |
| `--z-toast` | 100 | fallback toasts | `--shadow-overlay` · `--color-surface-inverse` |
| top layer | n/a | `<dialog>` modals, popovers (menus, tooltips, drawers, toasts) | stacks in opening order; ignores z-index |
- **Local tier:** inside any component or section with `isolation: isolate`, use 0–4 only (the hero catalogue's plate → type → subject → copy → UI). Local values never leak, so they never fight the global tier.
- **Rules:** never a raw `z-index` outside the local tier; never above 100; a new global role needs a token and a row in DESIGN_SYSTEM.md. The DTCG `z` group is `$type: number` (`engineering/design-tokens`).

### Layering primitives (support from mwg 0.0.194 data)
| Need | Primitive | Support | Notes |
|---|---|---|---|
| Modal (traps focus, inerts page) | `<dialog>` + `showModal()` | Widely available since 2022-03-14 | add scroll containment (R3) |
| Menu, listbox, tooltip, toast, drawer | `popover` (`auto` light-dismisses, `manual` doesn't) | Newly available since 2025-01-27 | toasts and drawers use `manual` (persistent-toast-notifications.md, navigation-drawer.md) |
| Hide the rest of the page from AT and tab | `inert` | Widely available since 2023-04-11 | for non-modal patterns that still block |
| Light-dismiss a modal dialog | `<dialog closedby="any">` | Limited: Chrome 134, Firefox 141 | backdrop click handler as fallback |
| Animate in and out of the top layer | `@starting-style` + `transition-behavior: allow-discrete` | Newly available since 2024-08-06 | `overlay` in the transition list is Chromium-only and harmless elsewhere |
| Anchor a popover to its trigger | CSS anchor positioning | Limited availability (mwg css-layout.md:273) | fallback: centred popover or JS positioning |
| Stuck-header styling | `container-type: scroll-state` | Limited: Chrome 133 | fallback: IntersectionObserver sentinel |
| Route transitions | View Transitions (same document) | Newly available since 2025-10-14 | cross-document: Limited (Chrome 126, Safari 18.2) |
| Reparent an open dialog or a playing video | `moveBefore()` | Limited: Chrome 133, Firefox 144 | persistent players across layouts |

### Glass layers [06 §5.3 U1 U2]
- `backdrop-filter: blur(8–15px)` over a fill at ≥ .7 alpha for text panels; never blur ≥ 20 px; one glass surface in view at a time; it needs something behind it to blur.
- Opaque fallback under `@supports not (backdrop-filter: blur(1px))`, under `prefers-reduced-transparency: reduce` (Chromium only), and by default on phones (GPU cost).

### Shared defaults
| Decision | Default |
|---|---|
| Viewport units | `100dvh` for app frames that must track browser UI; `svh` for hero and pinned heights (never animate `dvh`, `ux/responsive`); Widely available since 2022-12-05 |
| Header height | ≤ 72 px desktop, ≤ 64 px mobile; set `--header-h` and `scroll-padding-top: var(--header-h)` (ia doc) |
| Breakpoints | `md 48rem` and `lg 64rem` switch the navigation model; components use container queries (Widely available since 2023-02-14) |
| Scrollbars | `scrollbar-gutter: stable` on app scroll regions (Newly available since 2024-12-11) |
| Loading | the shell paints immediately; regions show skeletons that match their final layout |

## Catalogue
Wireframes: desktop left, phone right. `≡` menu, `▓` media, `#` UI or data, `◇` 3D, `▒` sticky or docked, `◧` panel, sheet or drawer, `⌘K` palette. Stacks list versions and licences from `npm view` on 2026-11-08.

### 1. Marketing single-page
```text
+-------------------------------------+  +----------------+
| logo  Work Menu Visit       [Book]  |  | logo    [Book]≡|
| hero ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ |  | hero ▓▓▓▓▓▓▓▓▓ |
| sections (layout/section-patterns)  |  | sections       |
|                                     |  |▒[Book a table]▒|
+-------------------------------------+  +----------------+
```
- **Navigation:** sticky header with 4–6 in-page anchors and one CTA; it may condense to a pill on scroll [06 §5.5]; phones get a menu button that opens a full-height dialog, plus an optional sticky bottom CTA ≤ 64 px (ia doc). Active anchor via IntersectionObserver (`scroll-target-group` is Limited: Chrome 140, mwg scrollspy.md).
- **Grid:** the page grid with named lines (`composition-and-layout` R1); sections from `layout/section-patterns`.
- **Layers:** header `--z-header`, dock `--z-dock`, sections isolated, menu in the top layer.
- **Responsive:** < 64rem: menu button; the bottom CTA hides when the in-page form is visible.
- **States:** header over the hero (transparent) → stuck (solid, hairline); form success and error inline; reduced motion.
- **Stack:** Astro 7.4.7 (MIT) static output with islands, or Next 16.4.5 (MIT) inside a product; CSS scroll-driven first; GSAP 3.15.1 (Standard no-charge licence) for choreography; Lenis 1.3.27 (MIT) only when smooth scroll is part of the brand feel [06 §2.5].
- **Cheap when:** the transparent header becomes unreadable over a light image; anchors land under the header; a desktop hamburger.

### 2. Multi-page editorial (magazine, journal, blog)
```text
+-------------------------------------+  +----------------+
| MASTHEAD   Food Places Essays  ⌕    |  | MASTHEAD   ⌕ ≡ |
| lead story ▓▓▓▓▓▓▓▓ | river t t t   |  | lead ▓▓▓▓▓▓▓▓▓ |
| ░ story  ░ story  ░ story           |  | ░ story        |
| article: notes | 68ch body | aside  |  | 68ch body      |
+-------------------------------------+  +----------------+
```
- **Navigation:** masthead with ≤ 7 sections and search; section fronts lead with one story then a river; articles get a minimal header that hides on scroll down and returns on scroll up, a reading progress bar, and related and next stories at the end.
- **Grid:** editorial asymmetric (2/7/3) with a margin column for notes and captions; article body 60–75 ch with break-outs at 2 widths.
- **Layers:** almost flat: header, footnote popovers, image lightbox `<dialog>`.
- **Responsive:** margin notes move inline after their paragraph or into footnote popovers; wide tables scroll inside a labelled wrapper.
- **States:** reading position and scroll restored on Back; `<article>`, `<time>`, `<figure>`; index → article as a cross-document view transition where supported, a plain load elsewhere.
- **Stack:** Astro 7.4.7 (MIT) with Markdown or MDX; Next 16.4.5 (MIT) for very large sites; any headless CMS.
- **Cheap when:** a grid of identical thumbnails; a sidebar of widgets; a body size below 17 px.

### 3. Portfolio / case-study site
```text
+-------------------------------------+  +----------------+
| NAME           Work  About  Contact |  | NAME         ≡ |
| 01 Harbour Baths   Oslo   2025  ░░  |  | 01 Harbour ░░  |
| 02 Kiln House      Arles  2024      |  | 02 Kiln Hou ░░ |
| → case page: cover ▓▓ · story · NEXT|  | → case page    |
+-------------------------------------+  +----------------+
```
- **Navigation:** three items (Work, About, Contact); the work index is a list or grid [06 §6.2 SOM, TenBerke]; case pages end on the next project; Back returns to the same index position and filter.
- **Grid:** index pattern 5 or 7 plus manuscript case pages (section-patterns 14).
- **Layers:** the thumbnail → cover shared-element transition (recipe `view-transitions`); hover previews local; lightbox in the top layer.
- **Responsive:** inline thumbnails; shorter transitions.
- **States:** filter in the URL; scroll restoration; media posters first; reduced motion turns transitions into cuts.
- **Stack:** Astro 7.4.7 with cross-document view transitions, or Swup 4.10.0 (MIT) / Barba 2.10.3 (MIT) for animated multi-page routing; Next 16.4.5 with same-document view transitions. The 2025–2026 Codrops convergence is GSAP + Lenis on Nuxt, Astro or Next [07 §3.1].
- **Cheap when:** a page transition > 600 ms that blocks every click; a loader on every route.

### 4. E-commerce (PLP, PDP, cart, checkout)
```text
+-------------------------------------+  +----------------+
| logo  Women Men Home   ⌕  ♡  Bag(2) |  | logo   ⌕ Bag ≡ |
| PLP: filters │ ▓▓ ▓▓ ▓▓ ▓▓  sort ▾  |  | Filter▾ Sort▾  |
| PDP: ▓▓▓▓▓▓▓▓▓▓▓▓ │ ▒ Name €240 ▒    |  | ▓▓▓▓▓▓ 1/6     |
|      ▓▓▓▓▓▓▓▓▓▓▓▓ │ ▒ Size [Add] ▒   |  |▒[Add to bag]  ▒|
+-------------------------------------+  +----------------+
```
- **Navigation:** header with category nav (a mega-menu opened by click or focus when there are > 12 destinations, ia doc), prominent search, account and bag count; breadcrumbs on PLP and PDP; the cart is a drawer for add-confirmations and a page for review; **checkout is its own minimal shell** (logo, secure note, help; no site nav), single column [06 §6.2 Bottega].
- **Grid:** PLP: filter rail (3 of 12) plus collection grid (section-patterns 7). PDP: 7/5 split, stacked gallery left, buy box right `position: sticky`. Checkout: 7/5 form plus order summary.
- **Layers:** header `--z-header`; buy box `--z-sticky`; filter sheet and cart drawer in the top layer; phone add-to-cart bar `--z-dock`; toasts as `popover="manual"`.
- **Responsive:** 2-column PLP at 390; filters in a bottom sheet with a "Show 48 results" button (R8); the PDP gallery becomes a snap row with a count; the docked add-to-cart bar hides while the in-page button is visible (IntersectionObserver).
- **States:** out of stock and unavailable variants (disabled with a reason); price and currency; filters in the URL; optimistic add to bag with rollback; empty search with suggestions; payment errors inline beside the field.
- **Stack:** Shopify Hydrogen 2026.10.2 (MIT) for Shopify merchants; Medusa 2.22.4 (npm licence field "SEE LICENSE IN LICENSE": read it, UNVERIFIED here) for headless; Next 16.4.5; Embla Carousel 8.6.0 (MIT) for galleries; vaul 1.1.2 (MIT) drawers in React.
- **Cheap when:** badges and ratings on every card; auto-advancing carousels; fake urgency timers (ia doc).

### 5. Documentation
```text
+-------------------------------------+  +----------------+
| Product ▾ v3 ▾    ⌕ Search ⌘K   ☾ GH|  | Product  ⌕  ≡  |
| ┃Guide     │ # Heading     │On page |  | On this page ▾ |
| ┃ Install ●│ t t t t t t   │ - Setup|  | # Heading      |
| ┃ Config   │ [code      ⧉] │ - API  |  | t t t [code ⧉] |
+-------------------------------------+  +----------------+
```
- **Navigation:** left tree of sections (collapsible, `aria-current="page"`); centre content; right "On this page" with scrollspy; topbar with product and version switchers, search (⌘K), theme toggle and repository link; prev and next at the bottom.
- **Grid:** `16rem minmax(0, 1fr) 14rem` at ≥ 80rem; content 65–75 ch; code blocks may break out wider.
- **Layers:** topbar `--z-header`; both sidebars sticky with their own scroll and `overscroll-behavior: contain`; search in a `<dialog>`.
- **Responsive:** < 80rem the right TOC folds into a disclosure at the top of the page; < 64rem the left tree becomes a drawer.
- **States:** outdated-version banner; copy-code feedback announced ("Copied", live region); heading anchor links; empty search; a 404 with search.
- **Stack:** Starlight 0.42.10 (MIT, Astro), Fumadocs UI 16.18.3 (MIT, Next), Docusaurus 3.10.2 (MIT), Nextra 4.6.1 (MIT).
- **Cheap when:** the TOC repeats the sidebar; code without copy; 14 px body; no versioning on a versioned API.

### 6. SaaS app (sidebar + topbar)
```text
+-------------------------------------+  +----------------+
|┃Acme ▾   │ Projects / Atlas  ⌘K  + |  | ≡ Atlas    ⌘K +|
|┃Inbox    │ #################  │◧ det|  | ############## |
|┃Projects●│ #################  │◧ ail|  | ############## |
|┃Settings │ #################  │◧    |  |▒ ⌂  ✓  ◷  ●  ▒|
+-------------------------------------+  +----------------+
```
- **Navigation:** sidebar for 5–9 primary sections, the workspace switcher on top and the user menu at the bottom; topbar for context (breadcrumbs, title, page actions, ⌘K); secondary navigation as in-page tabs; details in a side inspector or a full page; the palette is the power path (12).
- **Grid:** `grid-template: "side top" auto "side main" 1fr / auto 1fr` at `100dvh` (R2); sidebar 15–17rem, rail 3.5–4rem; resizable inspector 20–28rem; `main` is a container for container queries.
- **Layers:** flat frame; `main` scrolls, not the body; menus and tooltips as popovers; modals as `<dialog>`; a narrow-screen inspector overlays at `--z-rail`.
- **Responsive:** < 64rem sidebar → rail; < 48rem drawer or bottom tabs (15); tables become stacked cards or scroll with a sticky first column (mwg responsive-table.md).
- **States:** per-region skeletons; empty states with the next action; per-panel error boundaries; permission denied; optimistic updates; unsaved-changes guard; selection; URL for filters, tab and selected item; collapsed sidebar persisted (cookie, so the server renders it right).
- **Stack:** Next 16.4.5 or SvelteKit 3.1.1 (MIT); shadcn 4.23.0 (MIT CLI) on Radix (`@radix-ui/react-dialog` 1.3.1, MIT) or Base UI 1.9.0 (MIT), or React Aria Components 1.22.1 (Apache-2.0); react-resizable-panels 4.20.0 (MIT); TanStack Table 9.3.1 and Virtual 3.14.26 (MIT); Tailwind 4.3.5 (MIT).
- **Cheap when:** 20 icon-only sidebar items; every page a card grid; modals for everything; no keyboard path.

### 7. Dashboard
```text
+-------------------------------------+  +----------------+
|┃ │ Last 30 days ▾  Region ▾  ▒ saved |  | 30 days ▾  ⚙   |
|┃ │ 41 %   │ 2.3 M  │ 12   │ € 88 k   |  | 41 %  │ 2.3 M  |
|┃ │ ######## primary chart ######### |  | ## primary ### |
|┃ │ #### chart │ #### table ######### |  | #### table ### |
+-------------------------------------+  +----------------+
```
- **Navigation:** inside the SaaS shell; a sticky global filter bar (date range, segment) under the topbar; tile → detail page or inspector; saved views.
- **Grid:** 12-column modular, sized by importance: KPI row (3–5) → primary chart (8–12 columns) → secondary charts (4–6) → table; each tile a container.
- **Layers:** filter bar `--z-sticky`; chart tooltips local or popover; full-screen tile as `<dialog>`.
- **Responsive:** at 390 a dashboard is a priority list: KPIs 2-up, one chart per row, the table as cards. Never a shrunken grid.
- **States:** per tile loading, empty, error and stale ("updated 4 min ago"); partial data; live updates throttled so tiles don't reflow on every tick; tabular figures.
- **Stack:** the SaaS stack plus Observable Plot 0.6.19 (ISC), ECharts 6.1.0 (Apache-2.0) or Recharts 3.10.1 (MIT); load the `dataviz` skill before any chart.
- **Cheap when:** 12 equal tiles; gauges and 3D pies; a rainbow palette; KPIs with no comparison period.

### 8. Immersive canvas / WebGL world
```text
+-------------------------------------+  +----------------+
| logo                  Chapters ≡  ♪ |  | logo       ≡ ♪ |
|        ◇ ◇   (canvas, --z-backdrop) |  |   ◇ (lighter)  |
|   ▒ panel: chapter text + [CTA]     |  | ▒ chapter text |
| 02 / 05 ───────      [View as list] |  | 02/05  [List]  |
+-------------------------------------+  +----------------+
```
- **Navigation:** scroll drives a camera through scenes, or free exploration (drag, hotspots). Either way an HTML HUD stays: menu, chapter list with progress, sound toggle, and a "view as list" route that carries every piece of content. Each scene has a deep link.
- **Grid:** a fixed full-viewport canvas behind; DOM corners for UI (logo top-left, menu top-right, progress bottom-left, sound bottom-right); content panels slide over the scene.
- **Layers:** canvas `--z-backdrop`, DOM content 0–1, HUD `--z-header`, dialogs in the top layer. Text stays in the DOM: HTML-in-Canvas "is not natively supported by any major browser yet" (mwg expose-canvas-content-to-browser-features.md).
- **Responsive:** DPR capped at 1.5–2, fewer particles, a simpler scene or a video or poster fallback on phones; vertical swipe keeps scrolling the page unless the user enters explore mode.
- **States:** poster first and a real progress indicator (the LCP is DOM text or an image, `layout/hero-compositions`); WebGL unavailable or context lost → static fallback; reduced motion → stills; hidden tab or off-screen canvas → render loop paused; audio off until asked.
- **Stack:** three 0.187.0 (MIT); React Three Fiber 9.8.2 + drei 10.7.9 (MIT); OGL 1.0.11 (Unlicense) for shader-only scenes; GSAP 3.15.1 for camera timelines; Theatre.js core 0.7.2 (Apache-2.0) for authored sequences; one render clock for scroll, tweens and frames [07 §3.1 Trionn]. Recipes `three-hero`, `blender-turntable`, `scroll-sequence`.
- **Cheap when:** a decorative loader > 3 s; content only inside the canvas; a lagging custom cursor; a scene that never shows the product or the place.

### 9. Split-screen
```text
+-------------------------------------+  +----------------+
| ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │ TITLE           |  | ▓▓▓ band 45svh |
| ▒ fixed media or ▒ │ t t t t t t     |  | TITLE          |
| ▒ brand or form  ▒ │ scrolling list  |  | t t t t t t    |
| ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │ t t t [CTA]     |  | [CTA]          |
+-------------------------------------+  +----------------+
```
- **Navigation:** minimal header across both halves or inside one; one half fixed (media, brand, form), the other scrolls; or two equal choices ("For guests" / "For hosts").
- **Grid:** `1fr 1fr` or 5/7 at `100dvh`; the fixed half is `position: sticky; top: 0; block-size: 100dvh`.
- **Layers:** flat.
- **Responsive:** the fixed half becomes a 40–60 svh band or hero; the two-choice variant stacks.
- **States:** pointer hover widens one side (50/50 → 60/40, pointer devices only); auth forms with inline validation.
- **Stack:** plain CSS in any framework.
- **Cheap when:** the same stock-image-plus-form split on every page; the scrolling half runs long while the fixed half never changes.

### 10. Fullscreen slides / scroll-snap
```text
+-------------------------------------+  +----------------+
|                              ● 01   |  |           ● 01 |
|   ONE IDEA PER VIEWPORT      ○ 02   |  | ONE IDEA       |
|   ▓▓▓▓▓▓▓▓▓▓▓                ○ 03   |  | ▓▓▓▓▓▓▓▓       |
|                              ○ 04   |  | (proximity)    |
+-------------------------------------+  +----------------+
```
- **Navigation:** one slide per viewport; a numbered pager (buttons with `aria-current`), arrow and Page keys, a hash per slide, a menu overlay.
- **Grid:** scroller with `scroll-snap-type: y mandatory` and slides at `min-block-size: 100svh; scroll-snap-align: start`. Use `mandatory` only if every slide fits the viewport; otherwise `proximity`, or content gets trapped.
- **Layers:** pager `--z-header`; slide-local layers isolated.
- **Responsive:** phones and landscape phones switch to `proximity` or no snap when slides overflow.
- **States:** active slide from `scrollsnapchange` (Limited: Chrome 129, mwg scroll-snap-state-sync.md) or IntersectionObserver; next slide's media preloaded; no smooth scroll under reduced motion.
- **Stack:** CSS scroll snap (Widely available since 2020-01-15); no wheel-hijacking libraries.
- **Cheap when:** content clipped on short screens; a long eased tween on each wheel tick; the same centred title on every slide.

### 11. Layered z-depth shell (overlapping panels, sheets, drawers, glass)
```text
+-------------------------------------+  +----------------+
| ░ base page (scaled .96, dimmed)  ░ |  | ░ base page  ░ |
| ░  ╭─────────────╮                ░ |  | ╭────────────╮ |
| ░  │ raised panel│  ◧ side sheet  ◧ |  | │ ◧ bottom   │ |
| ░  ╰─────────────╯  ◧ 28–40rem    ◧ |  | │ sheet 50 % │ |
+-------------------------------------+  +----------------+
```
- **Navigation:** context is kept: details, filters, booking and quick views open as sheets over the page instead of navigating away; drill-downs push a stack (mwg stack-drill-down.md); Back and Esc close the topmost layer.
- **Grid:** the base grid plus panels overlapping on grid lines (`composition-and-layout` R4); sheets anchored to an edge.
- **Layers:** the z-scale above; ≤ 3 planes in view; glass on one surface at a time; when a sheet opens the base recedes (scale .96, brightness .9) so depth reads as physical; z, shadow, surface lightness and blur step together [06 §5.1].
- **Responsive:** desktop side sheets (28–40rem) become phone bottom sheets with snap points: peek, half, full (R8); drawers swipe closed (mwg navigation-drawer.md).
- **States:** open sheet and snap level in the URL; modal sheets are `<dialog>` and trap focus; peek sheets are non-modal and don't; focus returns to the trigger on close.
- **Stack:** native `<dialog>`, `popover` and scroll-snap first; vaul 1.1.2 (MIT) in React; Radix dialog 1.3.1 (MIT).
- **Cheap when:** glass soup (`craft/anti-patterns` E1); three sheets stacked; mixed shadow directions; `z-index: 9999`.

### 12. Command-palette driven
```text
+-------------------------------------+  +----------------+
|          ╭──────────────────────╮   |  | ╭────────────╮ |
|          │ > invoice            │   |  | │ > invoice  │ |
|          │ Go to  Invoices   G I│   |  | │ Invoices   │ |
|          │ Action New invoice ⌘N│   |  | │ New invoice│ |
+-------------------------------------+  +----------------+
```
- **Navigation:** ⌘K / Ctrl+K opens it from anywhere; it lists navigation targets, actions and recent items with fuzzy matching and shows each item's shortcut. Every action also exists in visible UI: the palette accelerates, it doesn't hide features.
- **Grid:** a dialog 36–40rem wide placed 12–20 vh from the top so results grow downward; input plus grouped listbox; an optional preview column at ≥ 56rem.
- **Layers:** modal `<dialog>` in the top layer with a light scrim.
- **Responsive:** phones get a full-screen sheet and a visible trigger in the header (no keyboard shortcut on touch).
- **States:** empty query → recent and suggested; no results → a create or search-docs action; async results without layout jumps; nested pages (Backspace goes up). ARIA combobox: `role="combobox"` input, `aria-controls` listbox, `aria-activedescendant` (APG).
- **Stack:** cmdk 1.1.1 (MIT) in React, or `<dialog>` plus the APG combobox pattern (R5).
- **Cheap when:** six items in the palette; no shortcut hints; capturing Ctrl+K inside rich-text editors where it inserts a link.

### 13. Map-first
```text
+-------------------------------------+  +----------------+
|◧ ⌕ Search area   │ ░░░ map ░░░ ●  ░ |  | ⌕ Search  ▢List|
|◧ 24 places       │ ░ ●  ░░░  ●   ░ |  | ░░ map ● ░░ ●  |
|◧ ▓ Kiln House ●  │ ░░ [Search here]░ |  | ╭── 24 places ╮|
|◧ ▓ Salt Library  │ ░░░░░░░░░ ＋ − ░ |  | │ ▓ Kiln House│|
+-------------------------------------+  +----------------+
```
- **Navigation:** the map is the base layer; a floating search; results in a side panel (desktop) or bottom sheet (phone), synced with the markers; filter chips; "Search this area" after a pan; a list/map toggle.
- **Grid:** map at `100dvh` behind; a 24–28rem panel on the left; controls in the corners.
- **Layers:** map canvas base; markers and clusters inside the map; panel `--z-rail`; search `--z-header`; the phone sheet with snap points (R8).
- **Responsive:** the sheet peeks with the map still usable; the list view is always one tap away.
- **States:** geolocation denied; nothing in this area; tiles loading; hover and selected markers; clusters. The list is the accessible interface: map canvases are weak for keyboard and screen readers, so every place is reachable in the list.
- **Stack:** MapLibre GL 6.17.0 (BSD-3-Clause) with PMTiles 4.5.0 (BSD-3-Clause) for self-hosted tiles; `@vis.gl/react-maplibre` 8.1.3 (MIT); deck.gl 9.4.1 (MIT) for large data layers; Leaflet 1.9.4 (BSD-2-Clause) for simple raster maps. Mapbox GL 3.34.2 ships under its own licence (npm: "SEE LICENSE IN LICENSE.txt"); read it first.
- **Cheap when:** a default basemap that fights the brand (style it with the tokens); default pins; no list equivalent.

### 14. Chat / AI app
```text
+-------------------------------------+  +----------------+
|┃ + New chat │ thread 44–48rem   │◧ a|  | ≡  Atlas    ⋯  |
|┃ Today      │ you: t t t        │◧ r|  | you: t t t     |
|┃  Pricing q │ ai: t t t t t t   │◧ t|  | ai: t t t t t  |
|┃ Yesterday  │ [ Ask… ⏎ ]        │◧  |  |▒[ Ask…     ⏎ ]▒|
+-------------------------------------+  +----------------+
```
- **Navigation:** a sidebar of conversations (search, new chat); the thread; the composer pinned at the bottom of `main`; an optional resizable artifact panel on the right; model and settings in the header.
- **Grid:** `main` is `grid-template-rows: auto 1fr auto` at `100dvh`; the thread is centred at 44–48rem; the artifact split is resizable.
- **Layers:** the composer is in flow at the bottom (not `fixed` over the text); a "Jump to latest" button `--z-raised` inside the thread; menus as popovers.
- **Responsive:** sidebar → drawer; artifact panel → full-screen sheet; for the virtual keyboard use `100dvh` and consider the viewport meta `interactive-widget=resizes-content` (UNVERIFIED support; check MDN).
- **States:** streaming with a Stop button; no auto-scroll once the user scrolls up; retry on error; rate limits; tool-call progress; citations; empty state with prompts specific to the product. The thread is `role="log"` (implicit `aria-live="polite"`, WAI-ARIA 1.2), held `aria-busy` while a reply streams so it is announced once, not token by token (R7).
- **Stack:** Next 16.4.5 with the AI SDK (`ai` 7.0.165, `@ai-sdk/react` 4.0.169, Apache-2.0); Streamdown 2.7.1 (Apache-2.0; "a drop-in replacement for react-markdown, designed for AI-powered streaming", npm); react-resizable-panels 4.20.0 (MIT).
- **Cheap when:** a sparkle icon on a purple gradient; generic example prompts; auto-scroll yanking the reader; fake typing delays.

### 15. Mobile-first app shell
```text
+-------------------------------------+  +----------------+
|┃⌂ Home  │ Title          ⋯         |  | Title       ⋯  |
|┃✓ Tasks │ list · list · list        |  | list           |
|┃◷ Log   │ (rail at ≥ 48rem,         |  | list           |
|┃● Me    │  sidebar at ≥ 64rem)      |  |▒ ⌂  ✓  ◷  ●  ▒|
+-------------------------------------+  +----------------+
```
- **Navigation:** a bottom tab bar of 3–5 items with icon and label (ia doc); each tab keeps its own drill-down stack with swipe back (mwg stack-drill-down.md); a top app bar with the title and 1–2 actions; a floating action button only for one dominant create action; sheets for secondary tasks.
- **Grid:** `grid-template-rows: auto 1fr auto` at `100dvh`; bottom padding `env(safe-area-inset-bottom)` with `viewport-fit=cover` (standard CSS; not in the local mwg docs, UNVERIFIED this session).
- **Layers:** tab bar `--z-dock`, app bar `--z-header`, sheets and dialogs in the top layer.
- **Responsive:** ≥ 48rem the tab bar becomes a left rail; ≥ 64rem a sidebar (6). Same routes and state.
- **States:** each tab keeps its stack and scroll position; offline banner; pull to refresh (mwg pull-to-reveal.md); skeletons; an installable web app manifest.
- **Stack:** SvelteKit 3.1.1 or Next 16.4.5; native `<dialog>`, `popover` and scroll-snap before libraries; vaul 1.1.2 for React sheets.
- **Cheap when:** a squeezed desktop site; a hamburger and a tab bar together; content hidden under the tab bar; 6 or more tabs.

## Recipes

### R1. z-scale tokens (DTCG) and their CSS output
```json
{ "z": { "$type": "number",
  "backdrop": { "$value": -1 }, "base": { "$value": 0 }, "raised": { "$value": 1 },
  "sticky": { "$value": 20 }, "rail": { "$value": 30 }, "header": { "$value": 50 },
  "dock": { "$value": 60 }, "overlay": { "$value": 80 }, "modal": { "$value": 90 }, "toast": { "$value": 100 } } }
```
```css
.site-header { position: sticky; top: 0; z-index: var(--z-header); }
.dock        { position: fixed; inset-block-end: 0; inset-inline: 0; z-index: var(--z-dock);
               padding-block-end: env(safe-area-inset-bottom); }
.section, .card-with-overlap { isolation: isolate; } /* local tier 0–4 inside */
```

### R2. App frame: sidebar, topbar, one scroll owner
```css
.app { display: grid; block-size: 100dvh; grid-template: "side top" auto "side main" 1fr / auto minmax(0, 1fr); }
.app__side { grid-area: side; inline-size: 16rem; overflow-y: auto; overscroll-behavior: contain; }
.app:has(#rail-toggle:checked) .app__side { inline-size: 4rem; } /* or [data-collapsed] from a cookie */
.app__top  { grid-area: top; block-size: var(--header-h, 3.5rem); }
.app__main { grid-area: main; overflow-y: auto; scrollbar-gutter: stable; container-type: inline-size; }
@media (width < 48rem) {
  .app { grid-template: "top" auto "main" 1fr / minmax(0, 1fr); }
  .app__side { display: none; } /* the same <nav> lives in a drawer popover on phones */
}
```

### R3. Modal dialog or side sheet: top-layer animation and scroll containment
```css
dialog.sheet { margin-inline: auto 0; block-size: 100dvh; max-block-size: none; inline-size: min(100%, 36rem); max-inline-size: 100%;
  translate: 0 0; opacity: 1;
  transition: translate var(--duration-base) var(--ease-out-expo), opacity var(--duration-base),
              display var(--duration-base) allow-discrete, overlay var(--duration-base) allow-discrete;
  overscroll-behavior: contain; }
@starting-style { dialog.sheet[open] { translate: 100% 0; opacity: 0; } }
dialog.sheet:not([open]) { translate: 100% 0; opacity: 0; }
dialog.sheet::backdrop { background: var(--color-scrim); overflow: hidden; overscroll-behavior: contain; }
@media (prefers-reduced-motion: reduce) {
  dialog.sheet, dialog.sheet:not([open]) { translate: 0 0; transition-property: opacity, display, overlay; }
}
```
Don't lock scrolling with `overflow: hidden` on `<html>` or `<body>`: it shifts layout and breaks sticky (mwg prevent-page-scroll-under-modal-dialog.md). The `::backdrop` containment relies on `overscroll-behavior` for non-scrollable containers, Limited: Chrome 144, Firefox 150 (same guide); elsewhere the backdrop may still chain scroll. Return focus to the trigger on `close`.

### R4. Glass layer with its fallbacks
```css
.glass { background: color-mix(in oklch, var(--color-surface-raised) 92%, transparent); }
@supports (backdrop-filter: blur(1px)) {
  @media (width >= 64rem) {
    .glass { background: color-mix(in oklch, var(--color-surface-raised) 72%, transparent);
             backdrop-filter: blur(12px) saturate(1.2); }
  }
}
@media (prefers-reduced-transparency: reduce) { .glass { background: var(--color-surface-raised); backdrop-filter: none; } }
```
Check text contrast against the worst background that can sit under the panel, with and without the blur [06 §5.3 U1].

### R5. Command palette skeleton (APG combobox inside a dialog)
```html
<dialog id="palette" aria-label="Command menu">
  <input role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-autocomplete="list"
         aria-activedescendant="cmd-0" placeholder="Type a command or search">
  <ul id="cmd-list" role="listbox"><li id="cmd-0" role="option" aria-selected="true">Go to Invoices <kbd>G I</kbd></li></ul>
</dialog>
```
```js
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && !e.target.closest('[contenteditable], .editor')) {
    e.preventDefault(); palette.open ? palette.close() : palette.showModal();
  }
});
```
Arrow keys move `aria-activedescendant`; Enter runs the option; Esc closes (native for `<dialog>`).

### R6. Immersive canvas behind DOM, paused when not needed
```css
.world { position: fixed; inset: 0; z-index: var(--z-backdrop); }
.world__fallback { position: fixed; inset: 0; z-index: var(--z-backdrop); object-fit: cover; } /* poster */
```
```js
// render() and showPoster() come from your scene module.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const gl = canvas.getContext('webgl2');
if (!gl || reduce) { canvas.remove(); /* poster stays; content is DOM anyway */ }
else {
  let running = true;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) tick(); });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); running = false; showPoster(); });
  function tick() { if (!running) return; render(); requestAnimationFrame(tick); }
  tick();
}
```

### R7. Chat thread: log semantics and scroll-follow
```html
<div class="thread" role="log" aria-label="Conversation" aria-busy="false"><!-- messages --></div>
<button class="jump" hidden>Jump to latest</button>
```
```js
const thread = document.querySelector('.thread');
const jumpBtn = document.querySelector('.jump');
const nearBottom = () => thread.scrollHeight - thread.scrollTop - thread.clientHeight < 80;
function onStart() { thread.setAttribute('aria-busy', 'true'); }
function onToken(msgEl, text) {
  const follow = nearBottom();                 // decide before the DOM grows
  msgEl.append(text);
  if (follow) thread.scrollTop = thread.scrollHeight; else jumpBtn.hidden = false;
}
function onDone() { thread.setAttribute('aria-busy', 'false'); } // AT reads the finished reply
jumpBtn.addEventListener('click', () => { thread.scrollTop = thread.scrollHeight; jumpBtn.hidden = true; });
```
How screen readers treat `aria-busy` on a live region varies (UNVERIFIED across NVDA, JAWS and VoiceOver); test, and keep focus in the composer throughout.

### R8. Bottom sheet with peek, half and full snap points (pattern adapted from mwg navigation-drawer.md)
```html
<dialog class="bsheet" aria-labelledby="bsheet-h"><div class="bsheet__scroller">
  <div class="bsheet__closed"></div><div class="bsheet__peek"></div><div class="bsheet__half"></div>
  <section class="bsheet__panel"><h2 id="bsheet-h">Filters</h2>…</section>
</div></dialog>
```
```css
.bsheet { inset: 0; margin: 0; padding: 0; border: 0; inline-size: 100%; max-inline-size: none;
          block-size: 100dvh; max-block-size: none; background: transparent; overscroll-behavior: contain; }
.bsheet__scroller { block-size: 100%; overflow-y: auto; scroll-snap-type: y mandatory; overscroll-behavior: contain; }
.bsheet__closed { block-size: 25dvh; scroll-snap-align: start; } /* scrollTop 0: panel below the fold = closed */
.bsheet__peek   { block-size: 25dvh; scroll-snap-align: start; } /* 25dvh: panel shows 25 % = peek */
.bsheet__half   { block-size: 50dvh; scroll-snap-align: start; } /* 50dvh: half open */
.bsheet__panel  { min-block-size: 92dvh; scroll-snap-align: start; scroll-margin-block-start: 8dvh; /* full */
                  background: var(--color-surface-overlay); border-radius: var(--radius-sheet) var(--radius-sheet) 0 0; }
```
Open: `showModal()`, then `scroller.scrollTo({ top: half.offsetTop, behavior: 'smooth' })`. Close when `scrollend` (Newly available since 2025-12-12, mwg defer-work-until-scroll-ends.md) fires at `scrollTop === 0`. With reduced motion use `behavior: 'instant'`. For a non-modal peek over a map, open with `show()` and set `pointer-events: none` on the scroller and `auto` on the panel so the map keeps its gestures (UNVERIFIED on iOS Safari; test).

## Failure modes → fixes
| Failure | Seen as | Fix |
|---|---|---|
| z-index war | values like 999, 9999; menu under the header | top layer for overlays; the z-scale for in-flow layers; `isolation: isolate` per section |
| Scroll bleeds under a modal | the page moves behind an open sheet | R3 containment on `dialog` and `::backdrop`; no `overflow: hidden` on `<body>` |
| Two scroll owners | the body and `main` both scroll; sticky breaks | one owner per shell (principle 4) |
| Focus lost | Esc or close leaves focus on `<body>` | `<dialog>` restores focus; custom layers return it to the trigger |
| Hidden navigation | desktop hamburger, palette-only actions | visible nav (ia doc); the palette as accelerator only |
| Shrunken app on phones | a 3-column dashboard at 390 | a priority list, rail or tabs, sheets (shells 6, 7, 15) |
| Glass soup | several blurred panels, text over busy imagery | R4: one glass surface, fallbacks, contrast checked |
| Canvas-only content | text drawn in WebGL; nothing selectable | DOM overlay; "view as list" route (shell 8) |
| Map without list | places only reachable by dragging a map | synced list as the accessible interface (shell 13) |
| Chat flood | screen reader reads every token; auto-scroll fights the reader | R7 |
| Wrong shell | sidebar on a brand site; marketing page for a daily tool | the decision table below |

## Critic checks
- [message_ia] The chosen shell matches the brief's primary job in the decision table; the build log names the shell number and any combination.
- [interaction] Every overlay (menu, drawer, sheet, palette, modal) opens and closes by keyboard, Esc closes the topmost layer only, and focus returns to its trigger.
- [token_adherence] No `z-index` outside `var(--z-*)` except 0–4 inside an `isolation: isolate` context; no value above 100 (grep the built CSS).
- [accessibility] With a modal open, the page underneath neither scrolls nor receives focus; no focused element is hidden under sticky chrome or a dock (WCAG 2.4.11).
- [responsive] At 390 the navigation model has changed as specified (menu dialog, tabs, drawer, bottom sheet), nothing overflows at 320 (WCAG 1.4.10), and docked bars respect the safe area.
- [composition] At most 3 depth planes are visible in any capture besides chrome, and all shadows share one light direction.
- [performance] At most one `backdrop-filter` surface is visible at a time; WebGL shells pause their render loop when the tab is hidden (check in a trace).
- [runtime_health] Opening and closing every overlay ten times leaves zero console errors and no orphaned listeners or backdrops.
- [semantics] One `<header>`, `<nav aria-label>` per navigation, one `<main>`, one `<footer>`; overlays are `<dialog>` or `popover`; the chat thread is `role="log"`.
- [art_direction] The shell carries the brand (type, surfaces, motion tempo), not a stock admin or docs theme left at its defaults.

## Choosing a shell from the brief
| Words in the brief | Primary job | Shell | Often combined with | Avoid |
|---|---|---|---|---|
| launch, landing, waitlist, one product | convert one audience | 1 marketing | 9 for sign-up; 11 booking sheet | 6 (app frame on a brand page) |
| book, reserve, table, stay | find facts, then act | 1 with a docked booking bar | 13 for many locations; 11 booking sheet | 8 unless the place is the story and hours stay one tap away |
| magazine, journal, stories, essays | read | 2 editorial | 10 for one feature story | identical card grids |
| portfolio, studio, selected work | show work | 3 portfolio | 8 for one signature project; 9 | a loader on every route |
| shop, collection, products, catalogue | browse and buy | 4 commerce | 11 cart and filter sheets; 12 for large catalogues | auto carousels; fake urgency |
| docs, API, guides, developers | find and learn | 5 docs | 12 search palette | marketing sections inside docs |
| app, workspace, manage, daily use | do tasks repeatedly | 6 SaaS | 12 palette; 11 inspector | marketing hero inside the app |
| metrics, monitor, reports, KPIs | monitor and decide | 7 dashboard inside 6 | 11 drill-down panels | equal tiles; 3D charts |
| experience, explore, world, immersive, 3D | feel and explore | 8 immersive | 10 chapters; a list route | content only in the canvas |
| two audiences, choose, sign in, compare | choose a path | 9 split | 1 | splits on every page |
| pitch, deck, chapters, presentation | present in sequence | 10 slides | 8 | `mandatory` snap on tall content |
| depth, layers, native-feeling, quick view | keep context while drilling | 11 layered | 4, 6, 13 | glass soup |
| power users, keyboard, fast | act fast | 12 palette over 6 | 5 | palette-only features |
| locations, near me, properties, routes | find by place | 13 map-first | 11 sheets | map without a list |
| assistant, ask, copilot, chat | converse and generate | 14 chat | 6 sidebar; 11 artifact panel | sparkle-gradient clichés |
| mobile, on the go, field, PWA | use on a phone | 15 mobile-first | 11 sheets; 6 at ≥ 64rem | desktop site squeezed down |
Decision rule: pick the shell from the primary job, add at most one combination, and write both in PAGE_SPECIFICATIONS.md. When two rows fit, the route people use most often wins; the other becomes a route group with its own shell and shared tokens.
