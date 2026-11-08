---
title: Copywriting (premium voice, headlines, specificity, microcopy, CTAs, honest placeholders)
id: craft/copywriting
load_when: writing or reviewing page copy, headlines, CTAs, microcopy, error/empty/success states, alt text, PAGE_SPECIFICATIONS copy decks, BRAND_DIRECTION voice, proof and testimonial sections, any missing content
rubric: [message_ia, conversion, readability, originality, interaction, accessibility]
sources: [Anthropic frontend-design SKILL.md "More on writing in design" (Apache-2.0; rules adapted, short quotes attributed), plugin87/ux-ui-agent-skills taste/design-taste.md "Anti-AI-Pattern Tells" (MIT, © 2026 Thientan Soparat; ideas adapted), .design-engineering/research/06-premium-techniques.md (§1.2, §6.2, §7; keys B1, Q2, Q3, Q4, T9), .design-engineering/scripts/checks/inpage.ts:154, https://codemyspec.com/blog/vibe-coded-websites-look-the-same, https://www.hontran.dev/blog/awwwards-judging-criteria, https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html, knowledge/ux/ia-navigation-conversion.md, knowledge/ux/forms-and-states.md]
---
# Copywriting

## Why it matters
Copy decides whether a premium shell reads as a business or a demo: "A gorgeous shell wrapped around thin,
generic copy reads as a template demo" [Q2]. The Anthropic skill makes the same point: "Copy can make a design
feel as templated as the design itself." In the DEOS score, message and IA carry 7 points and conversion 3
(ARCHITECTURE §9); in the critic's eyes copy also moves `originality`, because "Empower / Unlock / Transform"
is a template tell [Q4].

**Hard rule: never invent facts, testimonials, statistics, awards, client names, prices, hours or quotes.**
A missing fact becomes an explicit `[PLACEHOLDER: …]`, never a plausible guess. Invented proof is
dishonest, it is recognisable, and for some sectors it is a legal exposure (UNVERIFIED for any given
jurisdiction; flag it, don't rule on it).

## Principles
1. **Every claim has a source.** Public copy may state only what is in `discovery.json` with
   `source: user`, in a client-supplied document, or at a public URL recorded next to the claim. Answers
   with `source: inferred` or `assumed` shape tone and structure; they never become stated facts.
2. **Replace each adjective with the fact that made you want to use it.** If no fact exists, delete the
   adjective or ask for the fact with a placeholder.
3. **Write from the reader's side.** Use the audience's words from the discovery interview, name things by
   what users understand, describe what something is or does "rather than selling it" (Anthropic skill).
4. **One job per element.** A headline states, a deck explains, a CTA acts, a caption credits. If an element
   does two jobs, split it; if none, cut it.
5. **Premium voice is restraint plus precision.** Fewer words, concrete nouns, active verbs, no hedging, no
   hype, no exclamation marks. Let names, materials, places and numbers do the boasting.
6. **Voice is brand-specific.** Define it once in `BRAND_DIRECTION.md` (recipe below) and apply it to every
   page, error message and toast. The brief's own words and the brand guide win over this file.
7. **Same action, same word.** "The button that says 'Publish' produces a toast that says 'Published'"
   (Anthropic skill). Nav label = page `h1` = title stem (ux/ia-navigation-conversion).

## Decisions & defaults

### Premium voice: the dials
| Dial | Default for premium work | Move it when |
|---|---|---|
| Sentence length | short declaratives, varied with one longer sentence per paragraph | editorial/long-form brands: longer, rhythmic sentences |
| Person | "you" for the reader; "we" sparingly; never "our valued customers" | institutional brands may use the name, not "we" |
| Adjectives | ≤ 1 per sentence, and only one that a fact supports | poetic hospitality copy may carry sensory adjectives tied to real things |
| Category words | don't name the category ("luxury", "premium", "world-class", "exclusive"): show the evidence and let the reader conclude | the brand guide uses the word as a proper noun |
| Numbers | specific, sourced, with units; no rounding up | none: never invent or inflate |
| Punctuation | periods and commas; no exclamation marks; no sprinkled em dashes in sentences (an XIAS "top AI tell") | the brand guide uses dashes as a signature; en dash in numeric ranges ("18:00–23:00") is correct typography |
| Case | sentence case for headings and buttons (Anthropic skill) | the brand guide specifies title case or all-caps wordmarks |
| Humour | none by default | the brand is playful by evidence (PostHog-type personality [B2]) |

Register by category (pick, then adjust to the brief):
- **Hospitality / luxury:** material and sensory nouns (stone, linen, tide, smoke), time and place, few verbs
  of persuasion. Booking language is plain ("Reserve", "Book a table").
- **SaaS / devtools:** verb-led, precise, names the job the product does; proof is a demo, code or numbers
  with a source.
- **Fintech:** calm, exact, regulatory-careful; never promise outcomes; every number dated and sourced.
- **Studios / architecture:** project names, places, years, collaborators; almost no claims.
- **Restaurants:** the menu is the copy; hours, address and booking findable without the animation [06 §1.2].

### Words to question (defaults, not bans)
| Default | Why it fails | Move |
|---|---|---|
| empower, unlock, transform, elevate, supercharge, revolutionise | promise without content [Q4][XIAS] | name the concrete change: what the reader can now do |
| seamless, effortless, intuitive, powerful, robust | unfalsifiable adjectives | the fact behind it (steps removed, time saved: sourced) |
| solutions, platform, ecosystem, experience (as filler nouns) | says nothing about what it is | the noun for the thing: "accounting software", "a 24-seat dining room" |
| cutting-edge, innovative, next-level, world-class, best-in-class | category claims the reader discounts | evidence: a named method, award with year, client with permission |
| curated, bespoke, artisanal, crafted, handpicked | luxury filler unless literally true | who made it, from what, where |
| "In today's fast-paced world", "We're passionate about" | throat-clearing | delete; start with the second sentence |
| Three adjectives in a row ("fast, simple and beautiful") | the hollow triad [XIAS] | one specific, verifiable claim |
| "You may want to consider possibly…" | over-hedged [XIAS] | front-load the verb |

### Headline craft
- Length: ≤ 12 words with a ≤ 25-word deck (ux/ia-navigation-conversion); display headlines wrap to ≤ 3
  lines at 390 px. If it wraps more, shorten the copy before shrinking the type.
- Angles that work (pick by what is true and distinctive):
  1. **Plain statement:** what it is, for whom. Safest; often the best.
  2. **The specific fact:** one detail only this business can claim.
  3. **The named thing:** the object, place or person at the centre.
  4. **The reader's outcome:** what changes for them, concretely.
  5. **Tension:** a contrast or reversal, only if true and understood in 5 seconds.
- Tests (run all five):
  - **Swap test:** a competitor could publish it unchanged → rewrite.
  - **So-what test:** the reader can't answer "so what?" from the headline plus deck → rewrite.
  - **Source test:** every fact in it traces to discovery or a client document.
  - **Read-aloud test:** it sounds like a press release or "a model warming up" (XIAS) → shorter and more
    specific.
  - **Five-second test:** a stranger can say what this is and who it's for after five seconds on the fold
    (ux/ia-navigation-conversion).
- Don't accent one word in italic or colour to fake emphasis (an Anthropic-skill tell; `craft/anti-patterns`
  T5). If the line needs a highlighted word, it needs a better line.
- The deck adds the fact the headline left out; it never restates the headline.

### Specificity ladder
Adjective → claim → fact → proof. Climb until you run out of sourced material, then stop or placeholder.

| Rung | Example (generic SaaS) | Example (restaurant) |
|---|---|---|
| Adjective | "Fast onboarding" | "An unforgettable dining experience" |
| Claim | "Set up in minutes" | "A menu that changes with the season" |
| Fact | "Connect your bank in `[PLACEHOLDER: median setup time; source: product analytics; owner: client]`" | "The menu changes `[PLACEHOLDER: how often, e.g. weekly or monthly; owner: chef]`" |
| Proof | link to the setup docs or a recorded demo | this week's menu as HTML text, dated |

### Microcopy
- **Buttons:** verb + object, 2–4 words, sentence case, saying exactly what happens: "Save changes", not
  "Submit" (Anthropic skill); "Book a table", "Download the menu (PDF, `[PLACEHOLDER: size]`)".
- **Links:** the text names the destination ("See the autumn menu"), not "click here" or a bare "Learn
  more". Link purpose must be clear from the text or its context (WCAG 2.4.4). Repeated "Read more" links get
  visually hidden context.
- **Labels and hints:** labels are nouns ("Email"); hints give the format; a placeholder attribute is an
  example, never the label (ux/forms-and-states).
- **Errors:** what happened + how to fix, in the interface's voice; errors "don't apologize, and they are
  never vague" (Anthropic skill); no blame, no codes (ux/forms-and-states).
- **Empty states:** "an invitation to act" (Anthropic skill): what belongs here + one action to fill it.
- **Success:** state the result and the next step with the action's own verb ("Table booked. We'll email
  the confirmation to you."). Promises of timing ("we reply within a day") only if the client confirmed it.
- **Loading over 1 s:** say what is loading ("Loading this week's menu").
- **Alt text:** what the image shows and why it's there, ≤ ~125 chars as a habit (UNVERIFIED as a standard;
  it's a screen-reader convention); no "image of"; decorative images get `alt=""`. Real names only when the
  client supplied them.
- **Numbers, dates, prices:** locale-formatted, with units and currency; tabular figures in tables; no fake
  precision ("97.3%" without a source is invented).
- **Legal and consent:** plain words, same voice, no dark patterns ("No, I don't like saving money").

### CTA language
Placement and hierarchy (one primary per fold, ≤ 1 secondary) live in `ux/ia-navigation-conversion`; this is
about the words.
- The primary CTA names the outcome in the reader's words and makes the commitment level clear: "Book a
  table", "Request a quote", "Start free trial" (only if there is a free trial).
- Match the CTA to intent:

  | Visitor stage | CTA pattern | Examples |
  |---|---|---|
  | Browsing | look / see | "See the menu", "View projects", "Browse rooms" |
  | Considering | compare / check | "Compare plans", "See rooms and rates", "Check availability" |
  | Ready | do the thing | "Book a table", "Reserve your stay", "Request a quote", "Open an account" |
  | After acting | confirm with the same verb | "Booked", "Request sent", "Account opened" |
- Anxiety-reducing microcopy under the CTA answers the top objection (time, cost, privacy) with true
  statements only: "No card required" exists only if the client confirmed it; otherwise
  `[PLACEHOLDER: card required for trial? owner: client]`.
- Questionable defaults: "Get started" (what starts?), "Learn more" next to pricing ("See plans"), "Contact
  us" when you mean "Request a quote", "Submit", cute CTAs that hide the action ("Let's go!" with a rocket).
- Luxury may understate ("Reserve", "Enquire") when the action is unambiguous; still a verb, still the same
  word through the flow.

### Proof and claims policy
| Proof type | Required before it ships | If missing |
|---|---|---|
| Testimonial | exact quote, name (or initials if agreed), role/context, date, recorded permission; trims marked with "…" and approved | `[PLACEHOLDER: testimonial; 1–2 sentences; name + role + permission; owner: client]` |
| Statistic | number, unit, period, source, date | `[PLACEHOLDER: stat; what is measured + period + source; owner: client]` or cut the sentence |
| Client logos | permission per logo | omit the logo wall |
| Awards / press | name, year, link | omit |
| Prices, hours, address | client-confirmed and dated | placeholder; never a guess |
| Certifications (ISO, SOC 2…) | actually held, with scope | omit |

Never: composite or "representative" testimonials, stock faces captioned as customers, star ratings without a
review source, "Trusted by 10,000+ teams" without a source, round numbers that were not measured
(ux/ia-navigation-conversion lists the same).

### The placeholder format
`[PLACEHOLDER: <what is needed>; <length or format>; <owner>]`, e.g.
`[PLACEHOLDER: chef's biography; 40–60 words; owner: client]`,
`[PLACEHOLDER: hero photo; overhead shot of a plated course, 3:2, warm light; owner: client/photographer]`.
- Exact prefix `[PLACEHOLDER:` so it can be grepped. `deos audit`'s placeholder regex (inpage.ts:154)
  does **not** match it (tested 2026-11-08), so the ship check greps for it (`craft/anti-patterns`, recipe
  "Ship check for explicit placeholders").
- Render placeholders visibly in the build (recipe below) so a screenshot never passes them off as finished
  copy.
- The design layout must still work at the real copy length: size the placeholder to the requested length.

## Recipes

### Voice spec (in `BRAND_DIRECTION.md`)
```markdown
### Voice
Three words: <e.g. exact, warm, unhurried>   (each with "this, not that")
- exact, not technical: "Open Tuesday to Saturday", not "Operating hours vary by service period"
- warm, not chummy: "See you at the table", not "Can't wait to see ya!!"
- unhurried, not slow: short sentences, no urgency language, no countdowns
We say: <client's own nouns from discovery>       We don't say: <banned list for this brand>
CTA verbs: Book, Reserve, See, Download          Headings: sentence case
Numbers: always sourced (discovery id or URL)       Exclamation marks: never
```

### Copy deck per section (in `PAGE_SPECIFICATIONS.md`)
```markdown
### Section 3: The room
Job: show the space and answer "can I book for a group?"
Headline: <≤ 12 words>                       Source: discovery #<id> (user)
Deck: <≤ 25 words>                            Source: client doc <file>
Body: <≤ 60 words>
CTA: Book a table for a group (primary)      → /book?party=large
Proof: [PLACEHOLDER: group-dining capacity; number of seats; owner: client]
Swap test: pass / fail (why)
```

### Headline worksheet
```markdown
Facts available (sourced): <list with discovery ids>
1 Plain:     …
2 Fact:      …
3 Named:     …
4 Outcome:   …
5 Tension:   …
Tests: swap, so-what, source, read-aloud, 5-second → keep the one that passes all; else rewrite the best.
```

### Visible placeholders in the build
```html
<mark class="placeholder" data-placeholder>[PLACEHOLDER: chef's biography; 40–60 words; owner: client]</mark>
```
```css
.placeholder {
  background: repeating-linear-gradient(-45deg, var(--color-warning-100) 0 8px, transparent 8px 16px);
  color: var(--color-ink-900);
  outline: 1px dashed var(--color-warning-600);
  font: inherit;
}
```

### Rewrites (generic → specific; facts stay placeholders until sourced)
| Before | After |
|---|---|
| "Elevate your dining experience" | "Dinner at one long table, `[PLACEHOLDER: seats]` seats, menu by `[PLACEHOLDER: chef's name]`" |
| "Seamless, powerful, intuitive invoicing" | "Send an invoice from your phone and see when it's opened" (only if both features exist) |
| "Unlock your potential with our solutions" | the noun + the job: "Bookkeeping for `[PLACEHOLDER: audience]`, done by people who `[PLACEHOLDER: fact]`" |
| "Get started" | "Start free trial" / "Book a call" (whichever is real) |
| "Oops! Something went wrong 😢" | "We couldn't save your booking. Check your connection and try again." |
| "Learn more" (×6 on one page) | "See the autumn menu", "Read the case study", "View room 4" |

## Failure modes → fixes
| Failure | Fix |
|---|---|
| Plausible invented stat or quote fills a gap | delete; insert `[PLACEHOLDER: …]`; list it in the open-content report |
| Adjective stack in the hero | specificity ladder; keep one sourced fact |
| Headline passes the swap test for every competitor | rebuild from the "fact" or "named thing" angle |
| One-word colour/italic accent carries the headline | rewrite the line; remove the accent |
| CTA label differs from the confirmation ("Join" → "Subscribed") | same verb through the flow |
| "Learn more" links everywhere | name each destination |
| Copy written at a different length than the layout expects | write real-length copy or length-specified placeholders before layout sign-off |
| Em dashes in every paragraph | periods and commas; keep dashes only if the brand guide uses them |
| Tone switches between hero (poetic) and forms (robotic) | voice spec applied to errors, toasts and emails too |
| Placeholders shipped invisibly as grey lorem-like text | visible `.placeholder` styling; ship grep must be clean |

## Critic checks
- [message_ia] At 1440 and 390, the fold's headline + deck say what this is and for whom in 5 seconds.
- [message_ia] Every number, testimonial, award, logo, price and opening time on the page has a source in
  discovery or a client document; otherwise it is a visible `[PLACEHOLDER: …]`.
- [originality] Swap test on the hero headline and each section headline: no line a competitor could publish
  unchanged.
- [originality] No more than one word from the "words to question" table per page, each justified by a fact.
- [conversion] Primary CTA is verb + object, names the outcome, and the same verb appears in the
  confirmation state.
- [accessibility] No link text is "click here" or a bare repeated "Learn more" without context (WCAG 2.4.4);
  every informative image has purposeful alt text; decorative images `alt=""`.
- [readability] Display headlines wrap ≤ 3 lines at 390 px; body copy sits in a 60–75 ch measure.
- [interaction] Error, empty and success messages state what happened and what to do next, in the brand
  voice, without apology or blame.
- [message_ia] Ship: the `[PLACEHOLDER:` grep returns nothing, and `deos audit` reports no `placeholder-text`.
