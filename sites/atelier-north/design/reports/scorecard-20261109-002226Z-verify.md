# Scorecard — atelier-north · run 20261109-002226Z-verify

**78.8 / 100** · Incomplete — 94% of criteria scored · projected 83.8 if the rest scores alike

All hard floors met.

> Bands describe observable quality, never commercial value. A score cannot certify a site as premium; human visual judgement is required above 85.

| Criterion | Category | Source | Weight | Points | /10 | Δ | Notes |
|---|---|---|---|---|---|---|---|
| art_direction | visual | critic | 8 | 5.6 | 7 |  |  |
| originality | visual | critic | 7 | 4.9 | 7 |  |  |
| typography | visual | critic | 6 | 4.5 | 7.5 |  |  |
| composition | visual | critic | 7 | 4.55 | 6.5 |  |  |
| color_light | visual | critic | 4 | 2.8 | 7 |  |  |
| imagery | visual | critic | 3 | 1.8 | 6 |  |  |
| message_ia | ux | critic | 7 | 5.6 | 8 |  |  |
| readability | ux | deterministic | 4 | 4 | 10 |  |  |
| interaction | ux | critic | 6 | 4.2 | 7 |  |  |
| responsive | ux | deterministic | 5 | 5 | 10 |  |  |
| conversion | ux | critic | 3 | 2.1 | 7 |  |  |
| semantics | engineering | deterministic | 4 | 4 | 10 |  |  |
| token_adherence | engineering | deterministic | 5 | 5 | 10 |  | worst off-token colour ratio 0.0% |
| runtime_health | engineering | deterministic | 5 | 5 | 10 |  |  |
| build_quality | engineering | deterministic | 6 | SKIP | SKIP |  | build/lint not run — SKIP (run deos verify --build) |
| accessibility | a11y | deterministic | 10 | 10 | 10 |  |  |
| performance | perf | deterministic | 10 | 9.7 | 9.7 |  | lighthouse perf mobile 0.95 / desktop 1 |

| Category | Points | Max |
|---|---|---|
| visual | 24.2 | 35 |
| ux | 20.9 | 25 |
| engineering | 14 | 20 |
| a11y | 10 | 10 |
| perf | 9.7 | 10 |

## Visual critic — verdict: refine

The direction is right and the system is disciplined: the paper/ink palette, the 5.67× serif lockup, the mono caption layer, computed readouts and diagrams, real spreads, and correct reduced-motion and focus behaviour. What holds it back is the imagery, not the UI. The signature sequence shows no light change from morning to noon, two renders don't show the light their captions name, and the same pavilion view repeats from hero to sequence to spread and on every project page.

### Findings
- **P1 · art_direction · The signature loses its morning: no visible light change for the first 60% of the sequence** — observed: Frames f_0000–f_0043 (u 0–0.61) have mean luma 159–164/255 and mean RGB within ±5 of each other (measured from public/seq/hald/desktop). The morning frame starts at 25.0° ESE in flat, shadowless daylight, and no sun reaches under the roof or across the plinth. Desktop fold-03 (Morning) and fold-04 (Noon) differ only in the caption. All visible change happens at u 0.70–1.0. The copy says 'Low sun' at 25–30°, which the 'Exact' trait does not allow. · expected: ART_DIRECTION thesis: 'the home page walks one pavilion from morning to dusk'. Concept C was rejected precisely because it 'loses the morning half of the signature'. Mood 'Lit' requires exteriors lit by a low sun (≤ 12°). · fix: Re-render both 72-frame sets with a sun path whose morning really is low: u=0 at ≤ 8° from ESE, rising to about 35° at noon and falling to 1° at dusk. Use a warmer sun colour (≈ 3500–4500 K) at low elevations, so the column shadows rake across the plinth and floor in the first third. Update the readout formula in the component, scenes.py and ART_DIRECTION together. Accept the result only when f_0000, f_0035 and f_0071 differ visibly in shadow direction, length and colour temperature. (desktop/fold-03.png#stage, Morning, desktop/fold-04.png#stage, Noon, motion-desktop.jpg#rows 2–3, mobile/fold-03.png#tall stage, Morning)
- **P1 · imagery · Chapel and studio renders don't show the light their captions name** — observed: Chapel: the headline is 'One slot, one blade of sun' and the project hero caption reads 'morning, one slot of sun', but the render shows a cool roof skylight and a wall slot as two pale strips, with no sunlit blade on any pew or wall (live: /tmp/critic-an/m-chapel-top.png). Studio: the caption reads 'board-marked concrete under raking light', but the board wall is in even shade, the boards are flat lines with no relief shadow, and the sky is a saturated mid-blue daytime. · expected: ASSET_PLAN/ART_DIRECTION shot list: 'chapel: a blade of sun through a slot'; 'study: board-marked concrete under raking light'. 'Exact' requires every caption to be true to the image, and 'Light-literate' means the imagery is chosen for its light first. · fix: Chapel: add a hard sun lamp (angle ≤ 0.5°) at about 110° azimuth and 15–25° elevation through the 0.6 m east slot, so a sharp blade crosses at least 3 pews and climbs the west wall. Halve the skylight's contribution so the blade is the brightest thing in frame. Studio: put the sun at ≤ 8° grazing along the board wall, add 4–6 mm relief between the 120 mm boards so every board casts a line, and use blue-hour or low-sun sky. If a re-render isn't possible, rewrite the captions and the headline to describe what is visible. (desktop/sections/06-spread-3.png#chapel image, mobile/fold-09.png#chapel image, mobile/sections/09-studio.png#studio image)
- **P1 · composition · The same pavilion view repeats: hero, sequence and first spread, and both images on project pages** — observed: The hero and the sequence stage are identical framed rectangles (both 1354×758 at x=43, measured live) showing the pavilion from the same side and angle, so fold-01 and fold-03 read as the same picture. Spread 1 then shows the blue-hour hero render a third time. On mobile the same pavilion-tall file serves the hero and spread 1. Live, every project page uses the same render for the hero and the 'second image', and on mobile both are the identical *-tall file (/tmp/critic-an/d-work_hald-pavilion-full.png). · expected: ART_DIRECTION pacing: '1. framed hero; 2. statement; 3. full-bleed sequence', with the sequence as the page's one full-bleed change of pace. PAGE_SPECIFICATIONS gives the project 'Second image' an 'Atmosphere' job, which a repeat cannot do. · fix: (a) Make the sequence stage full-bleed (edge to edge, no 43 px mat) so it is the page's one change of pace. (b) Give spread 1 a new Hald camera: from inside the glass room toward the pool at dusk, or a low detail of the 380 mm roof edge and a column. (c) Give each project page's second image a different camera (interior or material detail), and never serve the same file twice on one page at any viewport. (contact-sheet.png#desktop folds 1 and 3, desktop/fold-07.png#Hald spread image, mobile/fold-01.png#hero image, mobile/fold-07.png#spread image)
- **P2 · interaction · Sequence captions double-expose during the cross-fade** — observed: During each 1100 ms cross-fade the outgoing and incoming paragraphs sit in the same box at partial opacity and both are legible: 'Noon. At 35° the sun…' over 'Morning. Low sun from…'. Live, they resolve to opacity 0/1 at rest, but every transition passes through an unreadable second. · expected: INTERACTIONS: 'Motion explains light; it never decorates.' The rubric asks for motion that explains, and two overlapping sentences explain nothing. · fix: Make it a sequential cross-fade. The outgoing caption fades out over 350 ms; the incoming one starts at 350 ms and fades in over 750 ms (same ease, total still 1100 ms). Alternatively, clip the outgoing caption upward (clip-path inset) while the incoming one fades in. (desktop/fold-04.png#caption card, desktop/fold-05.png#caption card, mobile/fold-04.png#caption block)
- **P2 · typography · Approach headline breaks its own three-beat rhythm** — observed: 'Sun first. Then / the plan. Then / the material.' renders at 54.7 px in a 468 px box at 1440, and the same wrap appears at 390. · expected: Balanced headline wraps (rubric typography 8). The copy is three sentences, so each should own a line. · fix: Set each sentence as a display:block span: 'Sun first. / Then the plan. / Then the material.' 'Then the material.' fits 468 px at 54.7 px. (desktop/fold-10.png#approach h2, mobile/sections/08-approach.png#approach h2)
- **P2 · imagery · Low-poly spruce undermines the renders** — observed: Every tree is 4–5 identical stacked flat-shaded cones. In daylight sequence frames the treeline fills the right half of the stage and reads as a game asset next to the precise architecture. · expected: An art-directed render set (imagery 8) whose craft matches the 'Exact' trait. Nothing in the frame should look like a placeholder. · fix: In scenes.py, build the spruce with at least 10 tiers, jittered tier radius and rotation, and noise displacement on the tier edges. Use 3 variants with random scale 0.7–1.3, and add faint volumetric haze (Principled Volume density ≈ 0.002) so the far trees fall back. Alternatively, crop the stage so the trees are a band behind the roof, not half the frame. (desktop/fold-04.png#right half treeline, laptop/fold-04.png#treeline and reflection)
- **P2 · composition · The sequence caption card covers the building** — observed: The 448×280 paper card at the stage's lower left covers the pavilion's west columns and plinth, the same plinth the Morning caption describes. The 'One day at Hald.' heading sits over the building. · expected: ART_DIRECTION crop rule: 'a headline over an image must sit entirely on sky or on a flat wall, never across the building.' · fix: Move the card into the sky at columns 9–12, top 8–35% of the stage (the dusk sky stays dark enough behind a paper card). Alternatively, dock the captions below the stage on desktop as mobile already does. (desktop/fold-03.png#lower-left card, desktop/fold-05.png#lower-left card)
- **P3 · typography · Sun-diagram labels collide with gridlines and curves** — observed: '21 June · 57.3°' sits on the 60° gridline at 1440. At 390 the June curve runs through '21 March · 33.9°'. · expected: Exact: computed numbers must read cleanly. · fix: Give the SVG labels a paper-coloured halo (stroke #f4f0e7, 4 px, paint-order: stroke) and anchor the March label left of its apex on narrow widths. (desktop/fold-10.png#diagram apex labels, mobile/sections/08-approach.png#diagram labels)
- **P3 · typography · 'Read the project →' underline is split in two** — observed: The text and the arrow each carry their own underline, with a gap between them, on every spread and on 'View all work →'. · expected: One link, one rule (craft detail at typography 8). · fix: Underline only the text span and leave the arrow undecorated, or draw one border-bottom on the anchor across both. (desktop/fold-07.png#'Read the project →', mobile/fold-10.png#'View all work →')
- **P3 · composition · Project-page h1 is off the grid edge** — observed: Inner page, not in this run. Live, the h1 'Hald Pavilion' starts at x=101 while the facts list and every other block start at x=58 (1440 wide); on mobile the offset is about 19 px (/tmp/critic-an/d-hald-top.png, m-chapel-top.png). · expected: One left edge on the 12-column grid (outer margin clamp(20px, 4vw, 64px)). · fix: Remove the extra inset on .project-head h1 so it starts at the grid margin. Add the inner pages to the verify capture so this is checked every run. (contact-sheet.png#not captured: inner page, see /tmp/critic-an/d-hald-top.png)
- **P3 · interaction · The studio image has an undocumented reveal, and the capture caught it empty** — observed: The section crop shows the studio caption under a blank paper area where the image should be. Live, the figure carries class 'reveal is-in', but INTERACTIONS lists studio motion as 'none'. · expected: INTERACTIONS: clip reveals only on the three spreads, and content is never hidden waiting for motion. · fix: Remove .reveal from the studio figure, or add it to INTERACTIONS.md and make capture wait for .is-in before cropping. (desktop/sections/09-studio.png#left half)
- **P3 · composition · Mobile index rows stack meta into three lines** — observed: Each row puts place, year and programme on separate mono lines, so the three rows take about 430 px of a 844 px screen. · expected: A dense index that recomposes for mobile (composition 8). · fix: On mobile, set the meta as one inline line, 'Jutland · 2025 · retreat and gathering room', as /work/ already does. (mobile/fold-10.png#All work rows)
- **P3 · composition · The hero headline spans columns 5–12, not 7–12** — observed: The h1 starts at x=585 (about column 5/6) and is 764 px wide. It still sits entirely on sky in two balanced lines. · expected: ART_DIRECTION: 'the headline sits on the sky in columns 7–12'. · fix: Keep the two-line lockup, which is better than a three-line wrap in columns 7–12. Update ART_DIRECTION to say columns 6–12 so the doc matches the render. (desktop/fold-01.png#hero headline)

### Preserve (do not change)
- Hero lockup: Cormorant 300 at 106.56 px (5.67× body), italic 'before', two lines on sky, a lead underneath and a mono caption on the mat edge, with the tall render on mobile
- Paper/ink UI with no shadows, one 2 px radius, lamp-ink for text accents and lamp amber only for non-text light marks
- Live computed sun readout and the 1 px lamp progress line on the sequence
- Computed sun-path diagram with latitude caption on home and project pages
- Mono 'Study —' caption layer with place · year · material on every image
- Spreads: 7 + 4 columns, alternating sides, text bottom-aligned to the image
- Typographic 'All work' index with 1 px rules and the /work/ rows naming 'the hour'
- Reduced-motion fallback: dusk poster, three captions in flow, readout 'sun 1.0° · NW'
- The blue-hour hero render and the Lysø dusk render
- Contact form behaviour: inline errors, focus to the first invalid field, success replaces the form with honest demo copy
- Full-screen mobile menu sheet with serif links and correct focus handling

## Deterministic findings
- none
