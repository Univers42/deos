# verre — Page specifications
> Owner: ux-architect (played by claude, delegated by dlesieur, 2026-11-09) · Real copy only; unknown facts are `[PLACEHOLDER: …]`.
> **Demo content rule:**
> - The bar, its shop, list, prices, dishes and hours are fictional ([confirmed], brief) and labelled as a sample where they appear.
> - **Every number about the glass, pours, light and colour is computed** by `assets/blender/verre.py --facts` into `assets/facts.json`, the same numbers the renders use.
> - No reviews, ratings, press, awards, counts of guests or bottles, or people's names appear anywhere.
>
> **Patterns** cite `knowledge/layout/hero-compositions.md` (#n) and `knowledge/layout/section-patterns.md` (§n). **Asset ids** are in ASSET_PLAN.md.
> **Facts used** (`facts.json`): glass 206 mm tall, bowl 84 mm, rim 63.2 mm, brim 460 ml; 6 cl fills 24.5 mm, 12 cl fills 37.4 mm; candle 1 850 K, pendant 2 700 K; light through a 12 cl glass (71 mm of wine), per wine, below.

## Shared data: the sample list (used by Home, The list)
Order = pale to dark (this is the list's rule). "Through" is the share of a 1 850 K candle's light that passes through 71 mm of the wine (`candle_through_12cl`), rounded. The colour is `swatch_linear` encoded (60 mm against white light).

| No. | Grape, place | How it was made | 6 cl | 12 cl | Colour | Through |
|---|---|---|---|---|---|---|
| 01 | Clairette, Languedoc | pressed straight off the skins | 3.5 € | 7 € | #faf7da | 93% |
| 02 | Rolle, Provence | pressed straight off the skins | 3.5 € | 7 € | #f9f3cc | 91% |
| 03 | Chenin, Anjou | a year in old barrels | 4.5 € | 9 € | #f8eec0 | 89% |
| 04 | Grenache blanc, Roussillon | two days on the skins | 4 € | 8 € | #f7eab4 | 86% |
| 05 | Savagnin, Jura | topped-up barrels | 5 € | 10 € | #f6e6a8 | 84% |
| 06 | Muscat à petits grains, Roussillon | five days on the skins | 4 € | 8 € | #f4da96 | 79% |
| 07 | Macabeu, Roussillon | three weeks on the skins | 4.5 € | 9 € | #f1cd83 | 73% |
| 08 | Grenache gris, Roussillon | four weeks on the skins | 4.5 € | 9 € | #efc172 | 68% |
| 09 | Pinot gris, Alsace | ten days on the skins | 5 € | 10 € | #f0b87f | 66% |
| 10 | Cinsault, Provence | rosé, pressed at once | 3.5 € | 7 € | #f1b094 | 64% |
| 11 | Grenache, Cinsault, Provence | clairet, one night on the skins | 3.5 € | 7 € | #ea9486 | 55% |
| 12 | Poulsard, Jura | light red | 5 € | 10 € | #de746b | 45% |
| 13 | Gamay, Beaujolais | whole bunches | 4 € | 8 € | #d45a55 | 37% |
| 14 | Pinot noir, Alsace | whole bunches | 5 € | 10 € | #c14448 | 28% |
| 15 | Grenache, Roussillon | concrete tank | 4 € | 8 € | #ad333e | 21% |
| 16 | Carignan, Languedoc | old vines | 4 € | 8 € | #9b2535 | 15% |
| 17 | Syrah, Saint-Joseph | old barrels | 5.5 € | 11 € | #8a1a2e | 11% |
| 18 | Mourvèdre, Bandol | two years in large casks | 6 € | 12 € | #7c1227 | 8% |

**The kitchen (sample), 18:30–23:00:**

| Dish | Line | Price | Mark |
|---|---|---|---|
| Panisse, aïoli | chickpea fritters, garlic mayonnaise | 6 € | vegetarian |
| Poutargue, butter, toast | grated cured mullet roe | 9 € | — |
| Tomatoes, brousse du Rove, basil | fresh goat's cheese from the hills above Marseille | 8 € | vegetarian |
| Chickpeas, cumin, green herbs | warm, with olive oil | 7 € | vegan |
| Sardines, grilled lemon, fennel | from the grill | 11 € | — |
| Daube, polenta | beef braised in red wine | 16 € | — |
| Goat's cheese, honey, thyme | — | 8 € | vegetarian |
| Figs, honey, almonds | — | 7 € | vegetarian |

**Not drinking (sample):** Verjus, sparkling water, rosemary · 5 € — Unfiltered red grape juice · 5 €.

**Hours (sample):** Tuesday to Saturday 18:00–00:30 · kitchen 18:30–23:00 · closed Sunday and Monday.

---

## Page: Home (`/`)
- **Objective:** show the room and tonight's hours in 5 seconds; then the signature, the list, the kitchen, the shop; end on a booking.
- **Audience:** personas 1 and 2.
- **5-second message:** *"A candlelit wine bar in Marseille where everything is poured by the glass — open tonight."*

| # | Section | Job | Pattern | Headline | Body | CTA | Imagery / asset |
|---|---|---|---|---|---|---|---|
| 0 | Header | Wayfinding + tonight | — | — | Wordmark VERRE · The list · Visit · Story · status · **Book a table** | Book a table → `/visit/#book` | — |
| 1 | Hero | Five-second message | #5 full-bleed (render) | Pale to dark, by the glass. | A wine bar and kitchen in an old glazier's shop in Marseille. Eighteen natural wines, poured from the palest to the darkest. | **Book a table** → `/visit/#book` · See the list → `/list/` | `counter-wide` (≥ 768 px), `counter-tall` (< 768 px). Caption under the counter line: "Render — the counter at 21:00 · float glass over oak · candles at 1 850 K" |
| 2 | Tonight | Answer "can we just come?" | §1 editorial split (text 1–6, hours 8–12) | Walk in, or book a table. | The counter is kept for walk-ins from 18:00. Tables for two to six can be booked. The kitchen sends out small plates until 23:00. | Book a table → `/visit/#book` | none. Hours as a `dl` on the counter line: Tuesday to Saturday · 18:00–00:30 / Kitchen · 18:30–23:00 / Sunday, Monday · closed. Under it, muted: "Sample hours." |
| 3 | Signature: Pale to dark | Show the list as light | #11 scroll-scrubbed sequence (as a section) | Six glasses, pale to dark. | Captions per glass (below). Readout: "No. {nn} · {grape, place} · {pct}% of the candle comes through". Note: "The share of a 1 850 K candle's light that passes through the 71 mm of wine across a 12 cl glass, computed from the absorption the renders use." | — | `seq-flight` (desktop 60 × 1600×1000, phone 60 × 720×1080); reduced-motion still = frame 30. Caption: "Render — six glasses from the sample list, 12 cl each" |
| 4 | The list (teaser) | Prove the list exists, with prices | §5 numbered index list + the spectrum band | Tonight's list, pale to dark | Eighteen wines by the glass. A 6 cl taste or a 12 cl glass. This list is a sample. | See the whole list → `/list/` | `spectrum` (computed SVG). Rows: 01, 05, 09, 13, 18 from the shared table, each with its colour drop, both prices. Label above rows: "Five of the eighteen" |
| 5 | The kitchen | "Is there enough food?" | §1 editorial split, reversed (rows 1–7, text 9–12) | Something to eat with it. | A short Marseille kitchen of small plates, from 18:30 to 23:00. Order two or three to share. | See the kitchen → `/list/#kitchen` | none (text only: renders cannot show food honestly). Rows: Panisse, aïoli 6 € · Poutargue, butter, toast 9 € · Sardines, grilled lemon, fennel 11 € · Daube, polenta 16 €. Label: "Sample menu" |
| 6 | The room | The brand fact | §1 editorial split (image 1–7, text 9–12, text bottom-aligned on the counter line) | The glazier left the sign. | VERRE was a glazier's and mirror-maker's shop. We kept the silvered lettering on the window, and the glazier's oak cutting table: we laid 19 mm of float glass on it, and that is the counter. | Read the story → `/story/` | `window-wide` (≥ 768), `window-tall` (< 768). Caption: "Render — the shopfront at night · silvered letters on the inside of the glass" |
| 7 | Closing | Conversion | §23 CTA band (room-raised) | Book a table, or just come in. | Tables for two to six, Tuesday to Saturday. The counter is always kept for walk-ins. | **Book a table** → `/visit/#book` | none |
| 8 | Footer | Facts + disclosure | §26 footer | — | As in SITEMAP.md | — | — |

**Signature captions** (section 3, one per glass, keyed to the glass nearest the frame centre):

| Range of u | Glass | Caption | Readout % |
|---|---|---|---|
| 0.00–0.24 | 01 Clairette, Languedoc | Pressed straight off the skins, and nearly clear. | 93 |
| 0.24–0.38 | 06 Muscat à petits grains, Roussillon | Five days on the skins turn it gold. | 79 |
| 0.38–0.50 | 08 Grenache gris, Roussillon | Four weeks on the skins: amber. | 68 |
| 0.50–0.62 | 10 Cinsault, Provence | A rosé pressed at once, the colour of copper. | 64 |
| 0.62–0.76 | 13 Gamay, Beaujolais | Whole bunches, a red the candle still shows through. | 37 |
| 0.76–1.00 | 18 Mourvèdre, Bandol | Two years in large casks. The end of the list. | 8 |

The ranges follow the eased camera path (`e = ½ − ½cos(πu)`, x from −0.66 to 0.66 m, glasses at −0.60 + 0.24 k). The design-engineer computes the nearest glass per frame from that formula rather than trusting the table's rounded edges (CONTRACT home §03).

- **How the page concludes:** the closing band (7), then the footer with the disclosure.

## Page: The list (`/list/`)
- **Objective:** let anyone read every wine and dish with prices before coming. **5-second message:** "Eighteen wines by the glass, in colour order, with prices."
- **Audience:** persona 2 first (planning), persona 1 second (checking prices).

| # | Section | Job | Pattern | Content |
|---|---|---|---|---|
| 1 | Intro | Orientation | §4 statement band (small), text 1–7 | h1 **The list** · lede: "Eighteen wines by the glass, poured from the palest to the darkest. A 6 cl taste or a 12 cl glass, and we pour you a taste before you choose." · muted: "Sample list · prices in euros · a wine leaves the list when its last bottle is poured." · the `spectrum` band on the counter line |
| 2 | The wines | Read and compare | §5 numbered index list, grouped | Five groups with an h2 each: **Pale** (01–05) · **Gold and amber** (06–09) · **Copper and rosé** (10–11) · **Light red** (12–14) · **Dark** (15–18). Rows from the shared table: No. · colour drop · *grape, place* (Bodoni italic) · how it was made · 6 cl · 12 cl. Desktop: a single table-like row; phone: name + prices on line 1, method on line 2 |
| 3 | Our glass, measured | Exactness | §1 editorial split (drawing 1–5, text 7–12) | h2 **Our glass, measured.** · body: "Every wine is poured into the same glass: 206 mm tall, with a bowl 84 mm across and a rim of 63 mm. A 6 cl taste fills it 25 mm deep; a 12 cl glass, 37 mm. Filled to the brim it would hold 460 ml. We never do." · asset `glass-section` (computed SVG with the two pour lines labelled "6 cl · 25 mm" and "12 cl · 37 mm") |
| 4 | What natural means here | Plain definition | §4 statement band | h2 **What we mean by natural.** · body: "Grapes from organic or biodynamic farms, picked by hand, fermented with their own yeasts. Nothing is added in the cellar except, sometimes, a little sulphur at bottling. That is the whole rule; the rest is in the glass." |
| 5 | The kitchen (`#kitchen`) | The food | §5 index list | h2 **The kitchen** · lede: "Small plates from 18:30 to 23:00. Sample menu." · rows: dish (Bodoni italic) · line · price · mark (vegetarian, vegan as words, not icons) · sub-list h3 **Not drinking**: the two sample drinks |
| 6 | Closing | Conversion | §23 CTA band | h2 "Book a table, or just come in." · body as Home 7 · **Book a table** → `/visit/#book` |

## Page: Visit (`/visit/`)
- **Objective:** hours, address and a booking request. **5-second message:** "Walk in for the counter, or book a table for two to six."

| # | Section | Job | Pattern | Content |
|---|---|---|---|---|
| 1 | Intro | Promise | text 1–7 | h1 **Visit** · lede: "Walk in for the counter, or book a table for two to six." |
| 2 | Hours and address | Facts | §25 visit / location (no map: no address yet) | `dl` on the counter line: **Open** Tuesday to Saturday, 18:00–00:30 · **Kitchen** 18:30–23:00 · **Closed** Sunday and Monday · **Address** `[PLACEHOLDER: street address, Marseille; owner: client]` · **Phone** `[PLACEHOLDER: phone number; owner: client]` · **Email** bonsoir@verre.example · **Getting here** `[PLACEHOLDER: nearest metro stop and walking time; owner: client]`. Muted note: "Sample hours." Beside it (desktop) or above it (phone): `window-tall`, caption "Render — look for the silvered letters on the window" |
| 3 | Book a table (`#book`) | The request | §24 contact (form) | h2 **Book a table** · fields: Date* (Tuesday to Saturday; `type=date`, min = today) · Time* (select: 18:00, 18:30, 19:00, 19:30, 20:00, 20:30, 21:00, 21:30) · Party* (select: 2, 3, 4, 5, 6; help: "More than six? `[PLACEHOLDER: group bookings contact; owner: client]`") · Name* (`autocomplete=name`) · Email* (`type=email`) · Phone (optional, `type=tel`) · Note (optional, 3 rows, help: "Allergies, a birthday, a high chair.") · button **Request the table** · line under the button: "Demonstration site: nothing is sent." |
| 4 | States | Feedback | — | Invalid: inline message per field, prefixed "Error:" (e.g., "Error: we are closed on Sundays and Mondays. Choose Tuesday to Saturday."; "Error: enter an email address, like name@example.com."); focus to the first invalid field. Loading: button label "Sending…" with `aria-busy` for ≤ 600 ms (simulated). **Success:** "Thank you, {name}. This is a demonstration site, so nothing was sent and no table is held. In a real bar, this request would reach the counter, and you would get an answer by email." Focus moves to it. |
| 5 | How it works | Rules, plainly | §5 index list (3 rows) | h2 **Good to know** · "The counter is never booked: walk in from 18:00." · "Tables are for two to six. More than six: `[PLACEHOLDER: group bookings contact; owner: client]`." · "Allergies: tell us in the note, and again at the counter." |

## Page: Story (`/story/`)
- **Objective:** the brand fact and the honesty of the images. **5-second message:** "An old glazier's shop, a glass counter, wine by the glass."

| # | Section | Job | Pattern | Content |
|---|---|---|---|---|
| 1 | Hero | Identity | #12 portal (the window), full-bleed render, h1 on the facade area | h1 **The glazier left the sign.** · deck: "Before us, this was a vitrerie-miroiterie: glass cut to size for the street, mirrors silvered in the back room." · `window-wide` / `window-tall`; caption "Render — the shopfront at night" |
| 2 | The sign | The word | §1 editorial split | h2 **One word on the window.** · body: "The glazier's letters are silvered on the inside of the glass, so they read from the street and shine back at the room. *Verre* was their trade. We kept it as our name, because it is also how we serve: everything by the glass." |
| 3 | The counter | The material | §1 editorial split, reversed; `counter-edge` (fallback: a `counter-wide` crop) | h2 **A cutting table, under glass.** · body: "The glazier cut glass on a long oak table. We laid a slab of float glass on it, 19 mm thick, and that is the counter. Look along its edge: the green is the iron in the glass, and you only see it through the full depth of the slab." · caption "Render — the edge of the counter: 19 mm of float glass over oak" (fallback crop: "Render — the counter at 21:00") |
| 4 | Pale to dark | How we pour | §4 statement band + `spectrum` | h2 **Why the list runs pale to dark.** · body: "An evening tastes best in that order: the clear, pressed whites first, then the ones left on their skins, the rosés, the light reds, and the dark ones last. So that is how we list them, and how we would pour you a flight." |
| 5 | About these pictures | Honesty | §4 statement band (muted) | h2 **About these pictures.** · body: "There is no bar to photograph: VERRE is fictional. Every picture here is a Blender render made for this site from a script, and every number is computed from the same script: the glass, the pours, the colour of each wine and how much candlelight gets through it." |
| 6 | Closing | Conversion | §23 CTA band | as Home 7 |

## Page: 404 (`/404.html`)
- h1 **Nothing poured here.** · body: "The page you asked for does not exist." · links: The list · Visit · Home. Centred is allowed here (ART_DIRECTION).

## Metadata (every page)
- **Titles:**
  - "VERRE — wine by the glass, Marseille (demo)";
  - "The list — VERRE";
  - "Visit and book — VERRE";
  - "Story — VERRE";
  - "Not found — VERRE".
- **Descriptions:** one sentence each, from the page's 5-second message, ending "(demonstration site)".
- **Open Graph:** title, description, `og:image` = `counter-wide` 1200 w; `lang="en"`.
