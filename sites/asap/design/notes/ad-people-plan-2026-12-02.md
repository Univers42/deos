# ASAP advert with people: plan (2026-12-02)

Follows `brand-film-2026-12-02.md`. That film ("One line") has no people in it. This plan adds a second,
human-led advert in the manner of Base44's "It's App to You", with AI-generated people, and says which tool
does which job. Nothing here is produced yet: it needs one paid account (section 2).

## 1. What to copy from Base44, and what not

Base44's 30-second spot is one office, one demo and a chain reaction: a worker shows a colleague what they
built and everyone runs off to build their own. It is story-led, not feature-led, and it ends on one line.
Nothing found says its people are AI-generated; it reads as a filmed spot with actors. Its reach came from
media spend (a Super Bowl slot, YouTube pre-roll), not from the production method.

Copy: one place, one small event, a reaction that spreads, 30–45 seconds, one closing line.
Do not copy: the budget, or the idea that volume of views is the goal. ASAP's first visits come from LinkedIn
and direct outreach, so the advert has to work muted, in a feed, in the first three seconds.

## 2. Tools

| Job | Tool | Cost | Note |
|---|---|---|---|
| Characters (same face in every shot) | Eromify: saved characters, `@mention` in prompts | paid | see below |
| Shots with people, 5–8 s each | Eromify video models (Kling 4.0, Seedance, Veo 3.1) | credits | Veo 3.1 for the few spoken lines |
| Product screens | Real recordings of the Acme Operations workspace | free | already captured for "One line" |
| The line, the eye, the mark | Existing renders in `concepts/film/` | free | ties both films together |
| Edit, supers, status chips, end card | `concepts/film/film.html` timeline + ffmpeg, or DaVinci Resolve (free) | free | |
| Voice | A person, EN / ES / FR | to hire | Piper stays as scratch only |
| Music | Licensed or commissioned | to buy | the synthesized score stays as scratch only |

**Eromify, as read on its site on 2026-12-02**

- No free plan or trial is listed on eromify.com. A "Start creating free" button exists; its terms are not shown.
- Plans, billed yearly: Builder $2.99/mo (500 credits), Launch $7.99 (1,000), Growth $15.99 (4,000),
  Creator $23.99 (6,000). The only monthly-billed price shown is Creator at $99/mo. Check the monthly price of
  the plan before paying: the yearly price is charged for twelve months at once.
- A 5-second Kling 4.0 shot at 720p costs 99 credits. Failed generations are not charged.
- Growth and Creator include a Claude MCP connector and a CLI, so the shots can be generated from this
  terminal once the account is connected.
- Refund within 7 days only if no credits of that purchase were used.
- Output can be used commercially.
- eromify.in is a different-looking site that advertises free still images. It may not be the same product.
- The product also markets adult-oriented models. That does not affect our output, but the name will show on
  an invoice and nowhere in the film.

**Credit estimate for the hero cut:** 14 people shots × about 3 takes × 99 credits ≈ 4,200 credits. One month
of Growth covers it if two or three shots use the plan's unlimited models (Seedance 2.0, Kling 3.0). The five
shorts reuse hero shots plus about 10 new ones: a second month, or Creator.

**If the budget is zero:** keep "One line" as the advert. It needs no people and no account. A free still-image
tier can supply character portraits for the storyboard, not moving shots.

## 3. Rules that come before the creative

1. **AI people are characters, never customers.** No testimonial, no "I use ASAP every day", no job title of a
   real company, no name on screen. They are the staff of the fictional Acme Operations, as actors would be.
2. **Say it on screen.** Photoreal synthetic people fall under the EU AI Act's transparency duty (Article 50,
   applicable since 2 August 2026), and the duty to show the label sits with whoever publishes, not with the
   tool. The label is in frame from the first second and on the end card. Spain and France are the first
   markets, so this is not optional. Have the wording checked before paid distribution.
3. **Turn the label into the brand.** ASAP's promise is that it says what is real. End card line:
   *"The people are generated. The screens are real."*
4. **AI never draws the product.** A video model invents interfaces. In people shots the screen faces away, is
   out of focus, or is a plain cobalt glow. Every readable screen is a real recording, cut in full frame.
5. **Only verified capabilities**, each with its status chip (Available / In development / Planned), as in
   "One line". The calendar stays "In development".
6. **No logos of other companies, no real places, no likeness of a real person** in any prompt. Tool names
   appear as words only.
7. Also switch on each platform's own "altered or synthetic content" setting when uploading.

## 4. Cast (fictional, unnamed on screen)

| Role | Look | Where |
|---|---|---|
| OPS, operations lead | woman, mid-40s, short dark hair, navy overshirt, reading glasses pushed up | desk by a window |
| ACCOUNTS | man, early 30s, light stubble, grey knit, lanyard | standing desk, two monitors |
| WAREHOUSE | woman, mid-20s, hi-vis vest over a hoodie, hair tied back | doorway, then shelves |

A small company: open office of eight desks next to a stockroom, morning light, plants, real clutter. Not a
glass tower. Palette pulled toward the brand: night blue shadows, one cobalt accent per shot (a mug, a cable,
the lanyard), warm skin tones.

Character sheet prompt (one per role, still image, saved as a character):

> Photoreal portrait and three-quarter view of [look], neutral expression then a small relieved smile, soft
> window light from the left, small European office in the background out of focus, 50 mm, natural skin
> texture, no text, no logos, no brand marks, no screen content visible.

Shot prompt template:

> @OPS at her desk in the same office, [action in one clause], laptop seen from behind so the screen is not
> visible, handheld camera, slow push-in, morning light, shallow depth of field, a single cobalt-blue mug on
> the desk, no text, no logos, 5 seconds.

## 5. Hero cut: "Two clicks", 45 seconds, 16:9 and 9:16

| # | Time | Picture | Source | Sound / line | On screen |
|---|---|---|---|---|---|
| 1 | 0–3 | OPS at her desk, phone buzzing, eyes moving between windows | AI | notification blips, the same as "One line" | "Monday, 9:02" · AI label |
| 2 | 3–6 | ACCOUNTS leans over the partition holding a printout | AI | ACCOUNTS: "Which address is right? I have three." | |
| 3 | 6–9 | WAREHOUSE in the doorway holding up a clipboard | AI | WAREHOUSE: "System says forty. Shelf says twelve." | |
| 4 | 9–12 | OPS closes her eyes, breathes, opens one window. Sound drops out | AI | silence, then one swell | |
| 5 | 12–14 | The cobalt line draws across black | existing render | swell lands | "ASAP runs one line through them." |
| 6 | 14–20 | Invoices from SQL Server beside customers from PostgreSQL; the address is corrected once | real recording | VO: "One place. Your data stays where it lives." | chip: Available |
| 7 | 20–26 | An agent proposes three changes; she approves | real recording | VO: "It proposes. You decide." | chip: Available |
| 8 | 26–29 | ACCOUNTS, watching over her shoulder, eyebrows up | AI | ACCOUNTS: "It asked first?" OPS: "It always asks." | |
| 9 | 29–33 | ACCOUNTS back at his own desk, already typing; WAREHOUSE pulls a chair to a free desk | AI | pulse starts | the chain reaction, as in Base44 |
| 10 | 33–36 | Permissions: the Analyst role, one field masked | real recording | VO: "Who sees what, down to a single field." | chip: Available |
| 11 | 36–39 | The office, wide: phones face down, nobody rushing, OPS drinks her coffee while it is hot | AI | pulse eases | |
| 12 | 39–42 | Statement on black | type | VO: "Do the everyday in ASAP. Go deep in the tool built for it." | the statement |
| 13 | 42–45 | The particle mark, then the word | existing render | bell | "Early access is open" · `[ASAP domain]` · "The people are generated. The screens are real." |

Spoken lines total nine seconds, so the film still works muted with supers. Shot 7 needs the real approval
capture that "One line" still shows as an illustration.

## 6. Shorts: "One thing", 5 × 15–20 seconds, 9:16

Same three characters, one capability each, one question and one answer. Each ends on the mark and the label.

| # | Question, asked by | Answer on a real screen | Chip |
|---|---|---|---|
| 1 | "Do we have to move our data?" (ACCOUNTS) | six engines read in place, nothing imported | Available |
| 2 | "What if the agent gets it wrong?" (WAREHOUSE) | nothing is saved until a person approves | Available |
| 3 | "Can the intern see salaries?" (OPS) | a field mask, and the live test of who can do what | Available |
| 4 | "Where does it run?" (ACCOUNTS) | paired machines; a stack you can host yourself | Available |
| 5 | "Does the calendar work yet?" (WAREHOUSE) | "Not yet. It says so." | In development |

Number 5 is the one to run first on LinkedIn: an advert that admits what is not ready is the difference.

## 7. Order of work

1. Choose: zero budget ("One line" only) or one month of Eromify Growth. The account and the payment are
   the owner's to make.
2. Connect the Eromify MCP connector or CLI to this terminal.
3. Generate the three character sheets; pick one face each; save as characters.
4. Generate shots 1–4, 8, 9, 11 at 720p, three takes each. Reject any take with readable text, a logo, extra
   fingers or a screen that shows an interface.
5. Record the missing real screens: the approval, the address correction, titled pages.
6. Cut in the existing timeline (`film.html`) with the same supers, chips, line and mark; render with
   `render.mjs`; mix with `score.py` as scratch.
7. Review against section 3, then against `capability-verification`.
8. Replace voice and music; add ES and FR; upscale the chosen takes.
9. Cut the five shorts from the same shots plus ten new ones.

## 8. Open points

- Monthly price of Growth is not shown on the pricing page.
- Which plans include character ("Influencer") training could not be read from the page.
- The Article 50 summary above comes from secondary guides, not from the regulation text or the Commission's
  guidelines. Read the primary text or ask counsel before paid distribution.
- `[ASAP domain]`, the human voices and the music are still open from the first film.
