# atelier-north — Page specifications
> Owner: ux-architect (played by claude, delegated by dlesieur, 2026-11-08) · Real copy only; unknown facts are `[PLACEHOLDER: …]`.
> **Demo content rule.** Projects, places, years and quotes are fictional ([confirmed], brief). **Dimensions are real facts of the 3D models** in `assets/blender/scenes.py`. **Sun angles are computed** with the render's own formulas. No awards, client names, people's names or statistics appear anywhere.

## Page: Home (`/`)
- **Objective:** prove light-led architecture in 5 seconds; then show built craft, the method and the team; end on an enquiry.
- **Audience:** personas 1 and 2.
- **5-second message:** *"An architecture studio that designs with light — and shows it."*

| # | Section | Job | Pattern (knowledge/layout) | Headline | Body | CTA | Imagery / asset id |
|---|---|---|---|---|---|---|---|
| 1 | Hero | Five-second message | hero #6 framed image | We draw the sun *before* the walls. | Atelier North designs houses, small cultural buildings and places to stay in Northern Europe. | — (nav carries the primary action) | `pavilion-wide` (desktop), `pavilion-tall` (mobile). Caption: "Study — Hald Pavilion, Jutland · blue hour, room lit · board-marked concrete, oak, glass" |
| 2 | Statement | Three things to communicate | manifesto statement plus a numbered list with rules | Most buildings are drawn at noon. | Ours are drawn for the hours you actually live in them. **01** Light first: every project starts with a sun study of its own site. **02** Built, not rendered for show: we name the place, the year and the material of everything we make. **03** Small on purpose: the partner who draws your building answers your email. | — | none (type only) |
| 3 | Signature: One day at Hald | Show the method moving | hero #11 scroll-scrubbed sequence (as a section) | One day at Hald. | Morning: "Six degrees up, due east, the sun comes in level under the roof and warms the concrete." · Noon: "At 33.9° the sun reaches 2.4 m past the glass, onto the floor and never into your eyes." · Dusk: "The sun sets due west behind the spruce, the room comes on, and the pool shows it twice." Readout: "sun {elev}° · {compass}", computed per frame. | — | `seq-wide` (72 frames), `seq-tall` (72 frames); poster = frame 71 (dusk) |
| 4 | Spread: Hald Pavilion | Built craft 1 | spread 7 + 4, image left | A roof, a pool, and the evening arriving twice. | A 32 × 11 m concrete roof on two rows of fourteen slender columns. The glass room sits behind a pool, so at dusk the light comes once from the sky and once from the water. | Read the project → `/work/hald-pavilion/` | `pavilion-detail` (inside the glass room at dusk; not the hero's view) |
| 5 | Spread: Lysø Library | Built craft 2 | spread 4 + 7, image right | A library that steps down to the lake. | Six concrete terraces fall 0.38 m each toward the water, and every reading table faces the lake. The tower holds the stacks and keeps four slots of light on after closing. | Read the project → `/work/lyso-library/` | `terraces-wide` |
| 6 | Spread: Saltholm Chapel | Built craft 3 | spread 7 + 4, image left | One slot, one blade of sun. | An 8 × 18 m room, 11 m tall, in limewash. A single 0.6 m slot in the east wall draws a moving line of sun across the pews through the morning. | Read the project → `/work/saltholm-chapel/` | `chapel-tall` |
| 7 | Index | Everything at a glance | index / list (rules) | All work | Hald Pavilion · Jutland · 2025 · retreat · Lysø Library · Funen · 2024 · library · Saltholm Chapel · Saltholm · 2023 · chapel | View all work → `/work/` | none |
| 8 | Approach (`#approach`) | Method in quotable words | split: text plus diagram | Sun first. / Then the plan. / Then the material. (one sentence per line) | **Sun study.** We draw the sun's path over your site through the year before we draw a wall. **Plan.** Rooms are placed by the hour you use them: breakfast east, reading north, evenings west. **Material.** Limewash, oak and board-marked concrete, chosen for how they hold low light. | — | computed sun-path diagram (56.1° N, equinox and June solstice) |
| 9 | Studio (`#studio`) | Who you work with | split: image plus text | A small studio, on purpose. | We are about fourteen architects and makers. Two partners lead every project from the first sun study to the last site visit, and the partner who draws your building answers your email. | — | `study-wide`. Caption: "Study — board-marked concrete under raking light · 35 boards of 120 mm" |
| 10 | Closing | Conversion | closing CTA band | Tell us about your site. | Where it is, what you want to build, and when. | **Start a project conversation** → `/contact/` | none |

- **How the page concludes:** the closing band (10), then the footer with the disclosure.

## Page: Work index (`/work/`)
- **Objective:** let a visitor scan every project and open one. **5-second message:** "Three buildings, each shown at its hour."

| # | Section | Job | Pattern | Headline | Body | CTA | Imagery |
|---|---|---|---|---|---|---|---|
| 1 | Intro | Orientation | typographic monument (small) | Work | Every building here is a study of light at a particular hour and place. | — | none |
| 2 | Project list | Scan and open | index / list with thumbnails; rows with 1 px rules; thumbnail on hover (desktop), inline (mobile) | — | Row: name · place · year · programme · "the hour" (blue hour / dusk / morning) | Each row links to its project | `pavilion-tall`, `terraces-tall`, `chapel-tall` (thumbs) |
| 3 | Closing | Conversion | closing CTA band | Tell us about your site. | (as on home) | Start a project conversation | none |

## Page: Project (template) (`/work/[slug]/`)
- **Objective:** one building, its facts, and how its light works. **Conclusion:** the next project, then the closing CTA.

| # | Section | Job | Pattern | Content |
|---|---|---|---|---|
| 1 | Project hero | Identity | hero #6 framed image | h1 = project name; one-line thesis; caption |
| 2 | Facts | Exactness | definition list in mono | Place · Year · Programme · Materials · Key dimensions (from the model) |
| 3 | Text | The idea | text column, 56–68ch | 2 short paragraphs |
| 4 | Light note | Method, computed | split: diagram plus text | The sun altitude at the site's latitude for the equinox and the June solstice, plus a one-line consequence |
| 5 | Second image | Atmosphere | full-width image in the mat | tall or wide render, with a caption |
| 6 | Next project | Continue | index row | "Next: {name} →" |
| 7 | Closing | Conversion | closing CTA band | as on home |

### Hald Pavilion (`/work/hald-pavilion/`)
- **Thesis:** "A roof, a pool, and the evening arriving twice."
- **Facts:** Jutland, Denmark (56.1° N) · 2025 · retreat and gathering room · board-marked concrete, oak, glass · roof 32 × 11 m, 380 mm slab; 14 columns a side, 13 bays of 2.3 m; glass room 18 × 6.2 m; pool 34 × 7 m.
- **Text:**
  - "The pavilion is one roof. Fourteen columns on each side carry a 380 mm slab across a glass room, a bench and a long table. Nothing else stands above the plinth."
  - "The pool lies south of the room. In the morning it throws light up onto the ceiling; at dusk it doubles the lit room, so the building is seen twice from the meadow."
- **Light note:**
  - "At 56.1° N the equinox sun stands 33.9° at noon and reaches 2.4 m past the glass. At the June solstice (57.3°) it stops 0.55 m short of it."
- **Images:** `pavilion-wide` / `pavilion-tall` (hero), `pavilion-detail` (second: a different camera, never the hero again).

### Lysø Library (`/work/lyso-library/`)
- **Thesis:** "A library that steps down to the lake."
- **Facts:** Funen, Denmark (55.3° N) · 2024 · public library and reading terraces · board-marked concrete, glass · six terraces 3.2 m deep, each 0.38 m lower; stack tower 6 × 6 × 9 m with four 6.5 m light slots.
- **Text:**
  - "Six terraces fall to the water like a shallow amphitheatre. Each step is a reading room with a glass front a little over half a metre tall, low enough to sit at, high enough to keep the wind out."
  - "The stacks live in the tower. After closing, its four slots stay lit, and the lake keeps a second copy of them."
- **Light note:**
  - "At 55.3° N the June sun sets in the north-west behind the forest, and the lake holds the glow; the sky stays in nautical twilight all night, because the sun never sinks more than 11.3° below the horizon."
- **Images:** `terraces-wide` / `terraces-tall` (hero), `terraces-detail` (second).

### Saltholm Chapel (`/work/saltholm-chapel/`)
- **Thesis:** "One slot, one blade of sun."
- **Facts:** Saltholm, Denmark (55.6° N) · 2023 · chapel for about 50 (6 pews of 4.4 m) · limewash, stone, oak · room 8 × 18 m, 11 m tall; one 0.6 m slot in the east wall; one 0.6 m skylight along the west wall.
- **Text:**
  - "The chapel is a single tall room. Its only views are of the sky: a slot in the wall and a skylight above the west wall, so the light that enters is always moving."
  - "Through the morning the slot draws a line of sun across the pews and up the opposite wall. The skylight washes the limewash with an even, northern grey."
- **Light note:**
  - "At 55.6° N the equinox sun reaches 34.4° at noon and the June sun 57.8°. Through the morning, with the sun in the east, the blade of light crosses the room and climbs the west wall."
- **Images:** `chapel-wide` / `chapel-tall` (hero), `chapel-detail` (second).

## Page: Contact (`/contact/`)
- **Objective:** a specific enquiry. **5-second message:** "Tell us where, what and when."

| # | Section | Job | Content |
|---|---|---|---|
| 1 | Header | Promise | h1 "Tell us about your site." Lead: "Three things help us most: where the site is, what you want to build, and when you hope to start." |
| 2 | Form | Enquiry | Fields: Name (required) · Email (required, type email) · Site location (required, e.g. "Mols, Jutland") · Programme (select: A house, A cultural building, A place to stay, Something else) · Timeline (select: Within a year, In one to two years, Not decided yet) · Message (optional, 4 rows). Button "Send the enquiry". |
| 3 | States | Feedback | Invalid: an inline message per field, and focus moves to the first invalid one. **Success (demo):** "Thank you — this is a demonstration site, so nothing was sent. In a real studio this would reach the partners directly." Error: not applicable (no network). |
| 4 | Studio details | Alternatives | "Or write to studio@atelier-north.example" · "Studio in Aarhus, Denmark" |
