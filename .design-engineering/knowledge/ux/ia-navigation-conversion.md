---
title: Information Architecture, Navigation and Conversion
id: ux/ia-navigation-conversion
load_when: sitemap, ux brief, navigation design, hero and CTA decisions, copy structure, trust and proof sections, conversion review
rubric: [message_ia, conversion, interaction, readability]
sources: [https://www.nngroup.com/articles/information-architecture-study-guide/, https://www.nngroup.com/articles/five-second-tests/, https://www.nngroup.com/articles/menu-design/, https://www.nngroup.com/articles/mobile-navigation-patterns/, https://www.ftc.gov/legal-library/browse/rules/trade-regulation-rule-use-consumer-reviews-testimonials]
---
# Information Architecture, Navigation and Conversion

## Why it matters
Message and IA is the largest UX line item (7 of 25 points) and conversion another 3. A beautiful page with an unclear offer scores low. Most failures are decided before design: what the page says, in what order, and what the visitor can do next.

## Principles
- One page, one job. Every page has a primary visitor task and a primary action; the sitemap exists to serve a small set of tasks.
- Structure follows the visitor's questions, in the order they ask them: What is it? Is it for me? Why believe it? What does it cost/take? What do I do next?
- Labels use the audience's words (from the discovery interview and reference sites), not the company's.
- Depth is a cost. Every click costs attention; shallow and broad beats deep and narrow, up to the point where choices exceed ~7 per group.
- Honest content: every testimonial, logo, number, award, and press mention is real and sourced by the client. If not supplied, leave a clearly marked content slot in the brief (not on the page) or omit the module. Never invent people, quotes, stats, ratings, or customer logos. FTC rules on fake reviews and testimonials make this a legal risk, not only an ethical one (ftc.gov source above; confirm with the client's counsel).

## Decisions & defaults

### Sitemap and depth
- Marketing site: top level 4 to 7 destinations; max 2 levels for most sites; 3 only for large product/docs sections. Every page reachable in <= 3 clicks from home.
- A single-page scroll site still needs a sitemap: sections are the pages. Give each section an `id`, a heading, and a nav anchor; keep real URLs for pages that deserve search traffic.
- Group by user task, not org chart. Test grouping with card-sort-by-reasoning: for each page, which task answers "why would someone land here?" If two pages answer the same, merge them.
- Always include: Home, the primary offer page(s), Pricing or "How it works", About (who is behind it), Contact, Legal (privacy, terms, cookie preferences when needed). Add Journal/Work only if content exists.
- URL design: short, lowercase, hyphenated nouns, stable (`/work/atlas-redesign`). No dates in URLs unless editorial.

### Navigation patterns
| Context | Pattern | Rules |
|---|---|---|
| Desktop marketing | Horizontal bar, logo left, 4-6 links, 1 CTA button right | CTA visually distinct from links; current page marked (`aria-current`); no hover-only dropdowns |
| Desktop large (> 12 destinations) | Mega-menu or sectioned dropdown opened by click or focus | Keyboard operable; Esc closes; panel hoverable (1.4.13); group headings |
| Desktop app | Left sidebar for primary sections, top bar for context/search | Collapsible, remembers state; breadcrumbs for depth >= 3 |
| Mobile marketing | Logo + menu button opening a full-height dialog/popover | Menu button labelled (text "Menu" or `aria-label`); links >= 44 px tall; CTA inside; focus moves in and returns; scroll locked behind |
| Mobile app | Bottom tab bar (3-5 items) | Icon + label; current state not colour-only |
| Long pages | In-page anchor nav (sticky) or progress rail | `scroll-padding-top` set; active item via scrollspy |
| Footer | Sitemap-style link groups, legal, contact | Repeat primary CTA only if the page is long |

- Header behaviour: sticky headers are allowed if <= 72 px desktop and <= 64 px mobile and they never cover focus targets (2.4.11). Hide-on-scroll-down/show-on-scroll-up is acceptable for mobile.
- Search: add when > ~30 content items or a docs/blog area exists. A search box that has nothing to search is clutter.
- Do not copy hamburger menus onto desktop with fewer than 7 links. Hidden navigation reduces discoverability.

### Labelling
- Nav labels: 1-2 words, nouns for destinations ("Work", "Pricing"), verb for the single CTA ("Book a call").
- Avoid "Solutions", "Resources", "Platform", "Company" unless each has clear contents; ambiguity forces clicks (H2, H6 in `ux/heuristics`).
- Link text states the destination or action; no "click here", no stacks of identical "Learn more" (use "Learn more about pricing" or add hidden context).
- Same thing, same name everywhere (nav label = page `h1` = page title stem).

### The five-second message test
Run on the first fold at 1440x900 and 390x844. Pass when a cold viewer can state, within five seconds of reading only what is visible:
1. What it is (category + specific offer).
2. Who it is for (or an obvious audience signal).
3. What to do next (a single visible primary action).
Headline <= 12 words, specific over clever (a noun and a benefit), subhead <= 25 words, one CTA + at most one secondary. Wordplay headlines must still pass 1.
Critic procedure: read only the screenshot, write the three answers, compare with the brief's value proposition; mismatch = finding with severity 3.

### Page anatomy for a conversion page (default order)
1. Hero: value proposition, primary CTA, one proof signal (real), image/3D/video that shows the product or outcome.
2. Proof strip: real logos or one real metric with source and date.
3. Problem and promise, 1 section.
4. How it works / offer detail: 3-4 steps or features, each claim paired with evidence.
5. Social proof: real testimonials with name, role, company or verifiable permission; case studies.
6. Pricing or what happens next; objection-handling FAQ (price, time, security, cancellation, support).
7. Final CTA repeating the hero action, reduced friction message ("No card needed" only if true).
8. Footer.
Reorder to the audience's biggest doubt, not to a template. Editorial and portfolio sites: lead with work, not mission statements.

### CTAs and hierarchy
- One primary CTA per screen-height; the same primary action label across the page (consistency builds recall). Secondary actions use a clearly lesser style; tertiary are text links.
- Label = verb + outcome ("Start free trial", "Get the brochure"), 2-4 words; avoid "Submit" and "Click here".
- Place the CTA in the hero, after the first proof, after pricing, and at the end; on mobile also in the header menu or a sticky bottom bar (<= 64 px, hides near the form; respects safe-area).
- Visual hierarchy: size, contrast, whitespace, position. Only the primary CTA gets the accent colour at full saturation. Fitts: 44 px minimum height on touch.
- Microcopy under the CTA answers the top anxiety (time, cost, privacy) with true statements only.

### Trust signals (real only)
Acceptable: customer logos with permission; named testimonials with role; metrics with a source and period; certifications actually held (ISO, SOC 2) with scope; press mentions linked; team photos of real people; visible address/phone/email; policies in plain language; secure-payment badges only for real providers; case studies with verifiable outcomes.
Not acceptable: stock-photo faces labelled as customers; "Trusted by 10,000+ teams" without a source; star ratings not tied to a real review source; fabricated counters; fake urgency timers; awards the client lacks.
When the client has none, use process transparency instead (how we work, who we are, what you get, sample deliverables) and put the gap in the brief for the human.

### Friction removal
- Fields: ask only what is needed to complete the action; each extra field costs completion. Delay account creation. Offer email-only contact + optional message.
- Remove steps: guest checkout, inline booking widgets, prefilled values, `autocomplete`.
- Remove surprises: price visible before commitment, cancellation terms near the button, file size and time estimates.
- Remove dead ends: every error state and empty state offers a next action.
- Performance is conversion: LCP > 2.5 s on mobile costs completions (see `engineering/performance`).
- Interruptions: no modal on first paint, no autoplay sound, no exit-intent popups. Cookie notice minimal and non-blocking where law allows.

## Recipes

### Sitemap file (kept in the site's `ux/` folder)
```yaml
pages:
  - path: /
    job: understand the offer and start a project
    primary_cta: Book a call
    sections: [hero, proof, offer, work, process, faq, cta]
  - path: /work
    job: judge quality
    primary_cta: Book a call
  - path: /contact
    job: send a brief
    primary_cta: Send brief
nav: { primary: [Work, Services, About, Journal], cta: Book a call }
footer: [Work, Services, About, Contact, Privacy, Terms]
```

### Message hierarchy block (brief)
```
Value proposition (<= 12 words): ...
Audience signal: ...
Proof available (client-supplied, with source): ...
Proof missing (do not fabricate): ...
Primary action / secondary: ...
Top 3 objections and where each is answered: ...
```

## Failure modes → fixes

| Symptom | Fix |
|---|---|
| Hero is a mood with no statement of the offer | Add category + benefit in the headline or subhead; re-run five-second test |
| Eight nav links, three look like CTAs | Cut to <= 6 plus one CTA; fold the rest into the footer |
| Every section looks the same and says "innovative" | Replace adjectives with specifics; vary section purpose and layout |
| Invented testimonials, round-number stats | Remove; request real material; flag in the report |
| CTA says "Learn more" next to pricing | Name the action: "See plans" |
| Pricing hidden behind a form | Show ranges or starting prices, or explain why not |
| Mobile CTA below four scrolls | Add CTA in menu and sticky bar; shorten sections |
| Footer has legal links only | Add sitemap, contact, and primary action |
| Long form on first screen | Split into steps or ask for minimum fields |
| Anchor nav jumps hide headings under sticky header | `scroll-margin-top` on sections |

## Checks

| Check | Automated by | Rubric |
|---|---|---|
| Nav links resolve, anchors exist, mobile menu opens and closes | `deos interact` | interaction, message_ia |
| Placeholder or lorem text, `#` hrefs, `{{x}}` templates in rendered text | `deos audit` placeholders | message_ia |
| Title, meta description, H1 uniqueness, canonical | `deos audit` meta | message_ia, semantics |
| Repeated ambiguous link labels | `deos audit` ambiguous-repeated-label | message_ia |
| Fold message test, CTA clarity, one-primary-per-fold | Critic on fold screenshots at 1440 and 390 | message_ia, conversion |
| Proof is real and sourced; no fabricated claims | Critic + human sign-off against the brief's supplied-content list | conversion |
| Task paths <= 3 clicks, nav vocabulary | QA task walk + `deos interact` link crawl | message_ia |
| Sticky bars not obscuring content/focus | `deos audit` sticky-obstruction + QA tab walk | interaction, accessibility |
