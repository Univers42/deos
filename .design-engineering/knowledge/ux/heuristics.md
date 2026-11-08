---
title: UX Heuristics for Marketing Sites and Web Apps
id: ux/heuristics
load_when: ux architecture, design critique, reviewing a page or flow, writing a UX brief, QA triage of usability findings
rubric: [message_ia, interaction, readability, conversion]
sources: [https://www.nngroup.com/articles/ten-usability-heuristics/, https://lawsofux.com/, https://www.nngroup.com/articles/progressive-disclosure/, .design-engineering/research/02-design-harness-and-review.md]
---
# UX Heuristics for Marketing Sites and Web Apps

## Why it matters
Heuristics turn "this feels off" into an observable, fixable defect. The critic and QA agents cite a heuristic id (H1..H10) plus a screenshot or selector for every UX finding, so findings are reproducible and fixable. Marketing sites fail mostly on H2, H4, H6, H8 (message, consistency, recognition, minimalism). Web apps fail mostly on H1, H3, H5, H9 (status, undo, error prevention, recovery).

## Principles
- A heuristic is a prompt to look for evidence, not a verdict. Every finding needs: where (viewport + selector or crop), what is observed, which heuristic, severity, fix.
- Severity (NN/g scale, mapped to DEOS findings): 0 not a problem, 1 cosmetic, 2 minor (fix when time), 3 major (fix before ship), 4 catastrophe (blocks the task). Rate by frequency x impact x persistence (will users learn their way around it?).
- Recognition beats recall, and fewer, clearer choices beat more. Never add UI to explain UI.
- Subjective claims ("feels premium") are not heuristic findings. Tie them to art_direction in the critic rubric instead.

## Decisions & defaults

### Nielsen's 10 applied

| # | Heuristic | Marketing site: observable violation | Web app: observable violation | Fix |
|---|---|---|---|---|
| H1 | Visibility of system status | Scroll-driven section gives no sense of progress; a form submit gives no response; page transition shows blank frame | Button click with no pending state; save with no confirmation; long task with no progress | Pending state within 100 ms; progress for waits > 1 s; success/error toast with `role="status"`; show the current nav item (`aria-current="page"`) |
| H2 | Match between system and real world | Hero says "synergistic solutions"; nav says "Offerings" when users search "Pricing" | Internal jargon in labels, ids in error text | Use the audience's words (from discovery interview); label nav with nouns users search for; no codenames |
| H3 | User control and freedom | Auto-playing carousel or video with no pause; scroll-jacking that traps wheel input; modal with no close | No undo after delete; no cancel on multi-step flows | Pause/stop control; never hijack native scroll without escape (Lenis only with reduced-motion and keyboard parity); Esc closes dialogs; undo toast for destructive actions |
| H4 | Consistency and standards | Same action styled three ways (button, text link, arrow); logo not linking home; hamburger placed unpredictably | Same icon, different meaning; primary action left on one screen, right on another | One button system (primary/secondary/tertiary); follow platform conventions (Jakob's law); tokens enforce it (`token_adherence`) |
| H5 | Error prevention | Form accepts a malformed email and fails after submit; destructive-looking CTA beside a safe one | Delete next to Edit with equal weight; free-text where a picker fits | Right input type, constraints, confirm for irreversible actions, disable only with an explanation |
| H6 | Recognition rather than recall | Pricing details on another page; user must remember plan features while comparing | Hidden commands only in menus; filters that reset | Show comparison in place; keep context visible; persist state; breadcrumbs for depth >= 3 |
| H7 | Flexibility and efficiency | No keyboard shortcut or skip link; no anchor links on a long page | No bulk actions, no search, no saved filters | Skip link, in-page anchors, command/search for apps with > ~20 destinations; sensible defaults |
| H8 | Aesthetic and minimalist design | Five competing focal points above the fold; decorative motion that carries no meaning | Dense dashboards with equal visual weight | One primary message and one primary action per fold; every element earns its place; reduce, then group |
| H9 | Help users recognise, diagnose, recover from errors | 404 with no navigation; "Something went wrong" | Raw error codes; error shown away from the field | Plain language + cause + fix; place next to the field; keep user input; 404 offers search and top destinations |
| H10 | Help and documentation | No contact, no FAQ for obvious objections (price, security, cancellation) | No onboarding or empty-state guidance | Answer top objections near the CTA; contextual help beats a help centre; empty states teach the next step |

### Cognitive load
- Intrinsic load (the task) is fixed; extraneous load (layout noise, ambiguous labels, competing CTAs) is what design removes.
- Working memory holds about 4 chunks. Group choices into <= 4-5 chunks per decision; chunk long forms into steps of <= 5-7 fields; break long numbers/codes into groups.
- Miller's "7 plus or minus 2" is not a menu limit. Use it as a smell for flat lists > 7 items without grouping, not as a rule.
- Scanning pattern: users read F-shaped on text-heavy pages and Z-shaped on sparse heroes. Put the key word at line starts; front-load headings with the keyword.

### Laws that change decisions
- **Hick's law**: decision time grows with the number of equally weighted options. Fold: 1 primary CTA, at most 1 secondary. Nav: <= 7 top-level items (desktop), group the rest.
- **Fitts's law**: time to hit a target grows with distance and shrinks with size. Primary mobile actions sit in the thumb zone (lower half), at least 44x44 CSS px (DEOS floor; WCAG 2.5.8 minimum is 24x24). Make the whole row/card clickable, not just the text. Use screen edges/corners for important targets on desktop.
- **Jakob's law**: users expect your site to work like the ones they already use. Logo top-left links home, cart/profile top-right, footer holds legal. Innovate in visuals and motion, not in navigation grammar.
- **Law of proximity / common region**: related items closer together than unrelated ones; the gap between groups must be visibly larger than the gap within.
- **Von Restorff**: the one different element is remembered; reserve visual contrast (accent colour, size) for the primary CTA.
- **Peak-end rule**: polish the hero and the final CTA/confirmation moment, they weigh most in recall.
- **Doherty threshold**: respond within ~400 ms or show progress; skeletons over spinners for layout-known content.
- **Zeigarnik / goal-gradient**: show progress in multi-step flows; start the user at step 1 already complete when true.

### Progressive disclosure
- Show the 20% that serves 80% of intent; reveal the rest on demand (accordion, "show more", detail page, tooltip on focus and hover, popover).
- Disclosure triggers must be obvious (chevron/plus + label), keyboard operable (`<button aria-expanded>` / `<details>`), and never hide critical info (price, deadlines, legal consequences).
- Limit to 2 disclosure levels. A third level means the IA is wrong (see `ux/ia-navigation-conversion`).
- On mobile, disclosure replaces columns: tabs/accordions for secondary specs, but keep the comparison table scrollable with a sticky first column rather than hiding it.

### Applying heuristics by page type

| Page type | Lead heuristics | What to walk through |
|---|---|---|
| Landing / home | H2, H8, H4 | Fold test, one CTA, nav vocabulary, proof near the CTA |
| Pricing | H6, H2, H10 | Plans comparable side by side, billing toggle state visible, FAQ for cancellation, no hidden fees |
| Product / feature | H6, H8 | Each section = one claim + one proof (image, number with source, demo) |
| Editorial / case study | H8, H4 | Reading width, heading outline, related content, end-of-article next step |
| Contact / signup | H5, H9, H1 | Minimum fields, error handling, confirmation state, response expectation ("we reply within 1 business day" only if true) |
| Dashboard / app shell | H1, H3, H7 | Status, undo, search/shortcuts, empty/loading/error states per panel |
| Checkout / onboarding | H5, H1, Zeigarnik | Progress, guest option, inline validation, preserve data on error |

### Severity to DEOS action

| Severity | Meaning | DEOS handling |
|---|---|---|
| 4 | User cannot complete the main task (CTA unreachable, form cannot submit, content hidden) | Hard floor: round fails; fix before any polish |
| 3 | Most users hit it and it costs them (unclear CTA, confusing nav, missing error recovery) | Must fix in the current round |
| 2 | Some users hit it, easy workaround | Fix if cheap; list in the scorecard |
| 1 | Cosmetic | Backlog |

### Evidence discipline
- One finding per root cause, not per viewport; list the viewports affected. Deterministic deductions take the maximum across viewports (ARCHITECTURE section 9).
- Never write "users will..." as fact. Write "a first-time visitor must..." (task walk) and cite the steps counted (clicks, scrolls, fields).
- Count things: clicks to reach pricing from home, fields in the form, competing CTAs per fold, words in the headline (target <= 12), nav items. Counts make findings falsifiable.
- Compare with the references captured by `deos refs`; a convention found in 3+ of them is a Jakob's-law signal, a deviation needs a stated reason in the direction doc.

### Task walk (the cheapest high-yield method)
1. Name the top 3 visitor tasks from the brief (e.g. understand the offer, see pricing, contact).
2. For each task, from a cold landing on the home page at 390x844 and 1440x900, list every click/scroll/field to completion.
3. Flag any step that needs recall (H6), is ambiguous (H2), or has no feedback (H1).
4. Pass criterion: each top task <= 3 clicks from home on both viewports and its entry point is visible in the nav or first fold.

## Recipes

### Finding template (critic and QA)
```
heuristic: H4 consistency
viewport: 390x844
evidence: runs/<id>/sections/pricing@390.png, selector .plan-card .cta
observed: three CTA styles inside one section (filled, outline, text arrow)
expected: one secondary style per section
severity: 3
fix: use <Button variant="secondary"> from ui/, remove local overrides
```

### Five-second sanity test (agent-run on the first fold screenshot)
1. What is this? 2. Who is it for? 3. What can I do next? If any answer is not visible within the fold text and imagery, log a `message_ia` finding (see `ux/ia-navigation-conversion`).

### Quick H1 pattern: optimistic pending button
```tsx
<button type="submit" aria-disabled={pending} data-pending={pending || undefined}>
  {pending ? "Sending…" : "Send message"}
</button>
<p role="status" className="sr-only">{status}</p>
```
Use `aria-disabled` not `disabled` while pending so focus is not lost; ignore clicks in the handler.

## Failure modes → fixes

| Symptom | Heuristic | Fix |
|---|---|---|
| Hero has headline, subhead, two CTAs, badge, logo wall, video all same weight | H8, Hick | Pick one message and one action; demote the rest below the fold |
| Nav items "Solutions / Platform / Resources / Company" with no clear destinations | H2, H6 | Rename to user tasks; mega-menus only for > 12 destinations |
| Carousel auto-advances while reading | H3 | Remove autoplay or add a persistent pause and stop on hover/focus |
| Form errors appear only at top | H9 | Inline per field plus summary linked to fields (see `ux/forms-and-states`) |
| Same card style for pricing, features, blog | H4, visual-weight | Vary scale by importance; see composition knowledge |
| Disabled button with no reason | H1, H9 | Leave enabled and validate on submit, or state the missing requirement next to it |
| Scroll-jacked section blocks the footer on mobile | H3, H7 | Release scroll at section end; provide a skip; test touch |
| Icon-only controls without labels | H6 | Visible text label or tooltip + `aria-label`; confirm universal icons only (search, close, menu) |
| Destructive action next to safe one, same style | H5 | Separate, de-emphasise, confirm or provide undo |
| Dead-end 404 | H9 | Add nav, search, and top links |

## Checks

| Check | Automated by | Notes | Rubric |
|---|---|---|---|
| Missing accessible names, form labels | `deos audit` (axe + missing-accessible-name) | Machine | interaction, accessibility |
| Ambiguous repeated link labels ("Learn more" x6) | `deos audit` (ambiguous-repeated-label heuristic) | Machine, low confidence | message_ia |
| Disabled controls with no explanation | `deos audit` (disabled-without-explanation heuristic) | Heuristic, needs review | interaction |
| Broken links, anchors, mobile nav reachability | `deos interact` | Machine | interaction |
| Competing focal points, one-primary-CTA-per-fold | Critic judgement on fold screenshots | Cite screenshot | message_ia, conversion |
| Five-second message test | Critic judgement (first fold at 1440x900 and 390x844) | Cite crop | message_ia |
| Consistency of components, button styles | `deos audit` style census vs tokens + critic | Mixed | interaction, token_adherence |
| Carousel/autoplay without controls | `deos audit` (moving-content check) + critic | Mixed | interaction, accessibility |
