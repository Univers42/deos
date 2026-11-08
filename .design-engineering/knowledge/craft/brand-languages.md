---
title: Brand Languages: Industry Matrix and the Unique-Language Method
id: craft/brand-languages
load_when: creative direction, brand direction, art direction, style tiles, choosing fonts for an industry, palette from brand, hero choice, "make it look like a <industry> site", two sites look alike, originality review
rubric: [art_direction, originality, typography, color_light, imagery, composition, conversion]
sources: [research/06-premium-techniques.md §4.5–4.7, §6, §7, §8.6; research/07-creator-forensics.md §4; research/05-tooling.md §D; discovery/questionnaire.md §D, §E, §O; Anthropic frontend-design SKILL.md (Apache-2.0, convergence clusters paraphrased); XIAS taste/aesthetic-systems.md + design-taste.md (MIT, © 2026 Thientan Soparat, ideas adapted); Google Fonts list (ui-ux-pro-max google-fonts.csv, checked 2026-11-08); Fontshare API https://api.fontshare.com/v2/fonts (fetched 2026-11-08)]
---
# Brand Languages: Industry Matrix and the Unique-Language Method

## Why it matters
The industry sets the *grammar* (what visitors expect to find and trust); the brand sets the *voice* (what makes this one unmistakable). Template output gets the grammar wrong (a spa with SaaS bento) or stops at the grammar (every restaurant: dark, serif, gold, dish hero). Award juries reward "an idea that couldn't be swapped onto any other brand" (research/06 §1.2, [Q2]). This file gives the grammar per industry, then a method that forces the voice. Use the matrix to rule things out, and the method to choose.

## Principles
- **Grammar from the category, voice from the brand.** The matrix row is a starting envelope, not an answer. When the brief's own words or the client's assets contradict a row, the brief wins.
- **The business's real artefact is the hero**: the dish, the room, the building, the garment, the product UI. Stock or invented artefacts are the main tell (research/06 §6.3).
- **One owned signature per brand**: a colour, a typeface, a material, a flourish. Never borrowed (Stripe's gradient, Linear's purple) (research/06 §6.3).
- **Tempo matches the category**: slow and cinematic for hotels and luxury; fast and functional for SaaS and fintech; calm for wellness (research/06 §6.3).
- **Information beats spectacle where intent is transactional**: menu, hours, booking, price, fees (research/06 §6.3).
- **Palette comes from imagery, not from a mood word.** Sample the client's photos; never pick "luxury gold" from a list.
- **Every category has a convergence trap.** Name it before designing (see each row's "Looks cheap when").

## Catalogue

### How to read a row
- **Fonts:** (GF) = in the Google Fonts list; (FS) = on Fontshare, ITF Free Font Licence (research/05 §D). All names were checked on 2026-11-08 against those two sources. The first-listed pairing is the safe default. The last one is the riskier, more ownable choice. Check tabular figures, small caps and language coverage in the font file before committing.
- **Motion appetite:** M0 = state feedback only; M1 = feedback plus crossfades, at most one scroll effect; M2 = one signature moment plus an orchestrated load; M3 = motion is part of the content. The durations are DEOS defaults (DERIVED), set via `--duration-*` and `--ease-*` tokens.
- **Light:** the colour temperatures in kelvin are general photography practice and are UNVERIFIED (research/06 §4.5).
- **Hero archetypes** are cited as `#N name` from `layout/hero-compositions.md`. Its decision table gives the top 3 per brief trait; tie-break with its rules.
- **Bracketed IDs** ([B1], [T9], [Q2]…) resolve to source URLs in research/06 §9.

### 1. Restaurant / fine dining
- **Imagery:** use the client's own photography (research/06 §8.1). Shoot the plate at the pass, at service light, overhead 90° or 30–45° low, and hands at work. Shoot the room during service, with practical light and some people blurred. Add producers and raw ingredients. Do not use stock as "our dish" (Toimi anti-pattern [B1]). If there is no photography, words can be the imagery: Death & Co uses ingredient-first menus with no photos [B1].
- **Type:**
  - Gloock + Hanken Grotesk (GF);
  - Cormorant Garamond (display ≥ 32 px only; it is too thin below that) + Schibsted Grotesk (GF);
  - Gambetta + Switzer (FS).
- **Palette:** neutrals from the tablecloth, stone or wood. The anchor is the darkest tone of the room. The accent is one ingredient or the house colour, and it can change each season (Noma's muted seasonal palette [B1]).
- **Light / material:** warm, low-key, from one direction. Use paper (the menu card), hairlines and ink; no glass.
- **Motion:** M1. One flourish (Noma: live weather). Image crossfades of 600–900 ms. Steam or a slow push-in as the only video [T9].
- **Layout signature:** the menu as typeset HTML with print rhythm, never a PDF [B1]. An asymmetric photo grid that respects the photos' native ratios. Hours and address in both header and footer.
- **Hero options:**
  - #9 layered depth: a dish cut-out with its name behind it;
  - #6 framed image (passe-partout): the plate or the room;
  - #1 typographic monument: wordmark-led, like Noma;
  - #25 input-first when bookings dominate;
  - #4 index / list hero or #24 map / spatial for groups;
  - #11 scroll-scrubbed sequence only when one signature dish *is* the brand (research/06 §2.2).
- **Conversion:** a persistent "Book a table" linking to the booking platform. Menu, hours, address and phone within one click. Private dining as a secondary form.
- **Looks cheap when:** stock food; a PDF menu; a script font standing for "elegance"; gold gradients; invented awards or reviews [T9]; a "Loading 0–100%" gate; an autoplay film that hides the hours.

### 2. Café / bakery
- **Imagery:** morning side-light through the shop window. Show the process: lamination, crumb shots, flour on hands. Show the counter, the day's bake on the real counter surface, and regulars (with their consent). Slight imperfection is on-brand. A phone is fine if the light is good.
- **Type:**
  - Young Serif + Instrument Sans (GF);
  - Fraunces (`SOFT` 100, `WONK` 1, opsz) + Karla (GF);
  - Caprasimo + Figtree (GF; playful, for a neighbourhood shop).
- **Palette:** from the product (crust browns, flour whites) plus one shopfront colour: the painted door, awning or packaging. Cream + terracotta is the convergence default; use it only if it *is* their shopfront (frontend-design cluster 1).
- **Light / material:** soft daylight, cool-neutral. Kraft paper, chalk, tile, stamped ink.
- **Motion:** M1–M2. A slow marquee of today's bakes; tactile hover on products (a 2–3° rotate, 150 ms). No scroll-jacking.
- **Layout signature:** the day's board as a typographic list with prices. A compact product grid. A location card with the opening hour first (cafés open early).
- **Hero options:**
  - #6 framed image (passe-partout): the crumb or the counter;
  - #1 typographic monument: today's bake, driven by the CMS;
  - #15 grid mosaic: many authentic photos of the day.
- **Conversion:** order ahead or click-and-collect, today's menu, hours, map link, wholesale enquiry.
- **Looks cheap when:** an Instagram embed stands in for content; clip-art croissants; Pacifico-style scripts; hours below the fold.

### 3. Hotel / hospitality
- **Imagery:** place, then rituals, then rooms. Six Senses leads with "experiences before rooms" [B3]. Use natural light (Rosewood favours "images that capture natural light" [B3]) at golden and blue hour. Pair wide establishing shots with intimate details (linen, a tap, the view through a window). Keep the horizon height consistent across the set. Video is slow and cinematic (Aman [B3]).
- **Type:**
  - Cormorant + Sofia Sans Condensed (GF; echoes Six Senses' serif + condensed sans, Canto + Avenir Next Condensed [B3]);
  - Bodoni Moda (opsz) + Jost (GF);
  - Zodiak + General Sans (FS).
- **Palette:** materials-derived, like Rosewood's "marble to silk" [B3]. Use stone, timber and linen neutrals. The anchor is the landscape's deep tone (sea, forest, earth).
- **Light / material:** natural, tied to the time of day. Use stone and linen textures, and only a light grain. Go dark only for night-led properties.
- **Motion:** M2. Durations of 800–1400 ms with `--ease-out-expo`. Slow crossfades; multi-plane drift on landscapes (`layered-parallax`); `view-transitions` between rooms.
- **Layout signature:** long-form editorial. Full-bleed sections alternate with framed ones. A persistent booking bar [B3].
- **Hero options:**
  - #5 full-bleed cinematic photo or video loop, muted and slow, with the booking bar (#25 input-first when booking dominates);
  - #12 portal / door spatial entry;
  - #9 layered depth: landscape plates;
  - #11 scroll-scrubbed sequence: a fly-through (fits per research/06 §2.2).
- **Conversion:** a sticky date picker with "Check availability", room pages with "from" prices, and an offer stated only if true.
- **Looks cheap when:** a stock "woman in robe"; a six-slide carousel hero; an unstyled booking iframe; heavy autoplay on mobile; identical room cards.

### 4. Architecture / interiors
- **Imagery:** project photography consumes the viewport; TenBerke has "virtually no text on the homepage" [B4]. Keep verticals corrected, eye height consistent, and light natural, with raking light on materials. People appear only for scale, usually blurred. Drawings, plans and models form a second layer. Label renders as renders.
- **Type:**
  - Familjen Grotesk + JetBrains Mono (GF; mono only for drawing-sheet data: scale, year, area);
  - Host Grotesk + Newsreader (GF);
  - Switzer + Gambetta (FS).
- **Palette:** monochrome by default [B4]; colour comes from the photographs. At most one drawing accent, such as a redline.
- **Light / material:** daylight. No UI shadows; hairlines and paper.
- **Motion:** M1. Subtle hovers and project-to-project `view-transitions`. Use WebGL only when it shows space (TOSEN [B4]).
- **Layout signature:** a project index with name, location and year (SOM [B4]). A strict grid derived from the practice's own module. Tiny text, huge images.
- **Hero options:**
  - #6 framed image (passe-partout);
  - #5 full-bleed cinematic photo: one project;
  - #4 index / list hero with hover previews;
  - #11 scroll-scrubbed sequence: an assembly or fly-through from `blender-turntable`.
- **Conversion:** a quiet project-enquiry route, the studio address, real press and awards, careers.
- **Looks cheap when:** renders shown as built work; converging verticals; Ken Burns on everything; "We design spaces that inspire"; stock interiors.

### 5. Fashion / luxury
- **Imagery:** campaign photography and film, the atelier process, product on a model plus flat lays with exact colour, and 360°/multi-angle views (Bottega [B5]). Each season gets its own grade; within a season the grade is consistent. The quiet-logo strategy "puts more pressure on photography" [B5].
- **Type:**
  - Bodoni Moda (high opsz) + Hanken Grotesk (GF);
  - Libre Caslon Display + Tenor Sans (GF);
  - Syne 800 + Libre Caslon Text (GF; avant-garde).
  - With budget, commission a custom serif, as Bottega did [B5].
- **Palette:** quiet monochrome, or an owned colour as differentiation (Loewe, Jacquemus [B5]). The accent comes from the season's campaign.
- **Light / material:** whatever the campaign uses (hard flash or soft studio). The UI carries no material; the photograph is the material.
- **Motion:** M2. Muted autoplay film, an alternate angle on hover, slow page transitions. Nothing bouncy.
- **Layout signature:** oversized images, extreme scale contrast, small type, two or three crop sizes in the grid. No social or UGC widgets [B5].
- **Hero options:**
  - #7 editorial cover;
  - #19 video loop with type mask;
  - #9 layered depth: text behind a cut-out subject (research/06 §3.3);
  - #5 full-bleed cinematic video loop;
  - #3 minimal logo-first for quiet-luxury houses.
- **Conversion:** shop the look, a size guide, a single-column checkout [B5], and appointment booking for high-end lines.
- **Looks cheap when:** gold-foil gradients, scripts, stock models, discount banners, product shots on mismatched backgrounds.

### 6. Beauty / skincare
- **Imagery:** product on material (stone, water, skin); texture macros (swatches, smears); real, lightly retouched skin across tones; ingredients. Symmetrical compositions (Aesop [B7]). Keep one background colour per range.
- **Type:**
  - Belleza + Hanken Grotesk (GF; Belleza is a humanist display; its Optima likeness is UNVERIFIED);
  - Cormorant Garamond + Manrope (GF);
  - Sentient + Switzer (FS).
- **Palette:** sample the packaging (bottle glass, label, cap). Aesop's layouts are "inspired by the iconic product packaging" [B7]. Neutrals that suit many skin tones, plus one accent per range.
- **Light / material:** soft, diffused top light with specular highlights on glass. Glass, ceramic, liquid.
- **Motion:** M1–M2. Calm transitions [B7] and texture video loops. A product cut-out drifting over texture (`layered-parallax`).
- **Layout signature:** a product grid with consistent heights; regimens as numbered steps (a real sequence, so numbers are allowed); an ingredient glossary.
- **Hero options:**
  - #10 object on pedestal: the product on its material;
  - #9 layered depth: a cut-out over texture;
  - #6 framed image (passe-partout);
  - #11 scroll-scrubbed sequence only for a real transformation, such as pump to texture.
- **Conversion:** regimen finder, add to bag, samples, subscription, ingredient transparency, real reviews.
- **Looks cheap when:** blanket pink; stock smiling models; manipulated before/after shots; unproven "clean" claims; plastic-looking 3D bottles.

### 7. Wellness / spa
- **Imagery:** rituals (hands, water, steam), spaces in daylight, people at rest rather than posing, slow video.
- **Type:**
  - Newsreader (light, opsz) + Figtree (GF);
  - Lora + Albert Sans (GF);
  - Erode + General Sans (FS).
- **Palette:** muted and monochrome-warm [B7], low chroma, taken from the place (stone, clay, eucalyptus). Sage + beige is this category's convergence; derive the palette from photos instead.
- **Light / material:** diffused daylight, steam, soft shadows. Stone, linen, water.
- **Motion:** M2, slow. Durations of 700–1200 ms. Breath-paced ambient loops of 4–6 s, paused under reduced motion.
- **Layout signature:** one generous column. The treatment menu as a list with duration and price. A first-visit guide.
- **Hero options:**
  - #6 framed image (passe-partout);
  - #5 full-bleed cinematic photo or video loop, at a slow tempo;
  - #2 manifesto statement.
- **Conversion:** book a treatment (showing duration and price), gift vouchers, memberships.
- **Looks cheap when:** lotus or stacked-stone stock; sage + beige + script; chat widgets popping up; health claims without evidence.

### 8. SaaS / dev tools
- **Imagery:** real product UI, live demos [B2], code, terminal output, real diagrams. No stock people. Abstract scenery (`scenery-flowfield`, `scenery-contours`) only as a backdrop behind real UI.
- **Type:**
  - Geist + Geist Mono (GF);
  - IBM Plex Sans (wdth) + IBM Plex Mono (GF);
  - Bricolage Grotesque + Martian Mono (GF; personality, in the spirit of PostHog refusing the dominant aesthetic [B2]).
- **Palette:** dark plus one accent (Linear, Raycast [B2]), or light-first (Stripe [B2]). The accent is reserved for the primary action and focus. Cool neutrals. Derive the syntax-highlight colours from the brand ramps.
- **Light / material:** screen light, 1px inner rim highlights, elevation shown by lighter surfaces on dark (research/06 §4.2–4.3).
- **Motion:** M2, fast. 120–250 ms in the UI. The product animates itself [B2]. One signature scroll moment.
- **Layout signature:** live demo → bento with real UI → proof [B2]. Keycaps for shortcuts (Raycast [U4]). A copyable install command.
- **Hero options:**
  - #21 SaaS product-UI preview: an interactive demo;
  - #1 typographic monument over a product screenshot;
  - #13 generative scenery backdrop, only behind real UI or for genuinely abstract products (`three-hero`).
- **Conversion:** "Start free" plus "Read the docs", transparent pricing, a changelog as proof.
- **Looks cheap when:** a purple-blue gradient glowing on white (the "AI slop" signature [L8][Q4]); a fake dashboard illustration; three icon cards; a wall of invented logos; "Empower your workflow".

### 9. Fintech
- **Imagery:** real dashboards with plausible, clearly sample data; cards and devices rendered in Blender (research/06 §8.2). An aspirational landscape photo (Mercury's misty mountains [B6]) instead of handshakes.
- **Type:**
  - Instrument Serif + Hanken Grotesk (GF);
  - Source Serif 4 + IBM Plex Sans (GF);
  - Zodiak + Switzer (FS).
  - Tabular figures are mandatory (`font-variant-numeric: tabular-nums`). Confirm the `tnum` feature in each font file; this is UNVERIFIED per font.
- **Palette:** restraint. Avoid cliché bank blue and green [B6]. One chromatic colour, reserved for the primary action (Mercury's cobalt [B6]). Gain and loss are encoded with sign and icon as well as colour.
- **Light / material:** precise, cool-neutral. A metal or polymer card render; paper statements.
- **Motion:** M1–M2. Counting numbers (real values only) and a scroll-driven walkthrough (Ramp [B2]). Quick, never bouncy.
- **Layout signature:** a formal grid where the bento follows rules (Ramp [B2]). Big numbers with footnoted sources. Regulatory text that is readable, not hidden.
- **Hero options:**
  - #21 SaaS product-UI preview: a sandbox, like Mercury [B6];
  - #23 data-viz hero, with real data only;
  - #5 full-bleed cinematic photo: a landscape;
  - #10 object on pedestal: a card render.
- **Conversion:** open an account, try the demo, a fees table, a status page, disclosures.
- **Looks cheap when:** handshakes, coins, piggy banks; crypto neon; invented metrics; cartoon 3D illustrations.

### 10. Healthcare
- **Imagery:** real clinicians, patients (with consent) and facilities: calm, diverse, documentary. Use illustration to explain procedures. No stethoscope-on-white stock.
- **Type:**
  - Atkinson Hyperlegible Next + Source Serif 4 (GF);
  - Public Sans + Literata (GF);
  - Lexend + Newsreader (GF).
  - Body text 18 px or larger.
- **Palette:** calm and high-contrast. Clinical blue only when it is the brand. Warm neutrals. Never use red/green as the only signal.
- **Light / material:** soft daylight, non-clinical. Paper and fabric.
- **Motion:** M0–M1. Feedback only. No autoplay.
- **Layout signature:** task-first: find care, book, locations, urgent-care notice. Readable 65ch columns; forms built for stress.
- **Hero options:**
  - #25 input-first: find care or book;
  - #8 split asymmetric: the task beside the image;
  - #4 index / list hero: "find care by service".
- **Conversion:** book an appointment, find a clinician, a tap-to-call phone link, accepted insurance, real accreditation.
- **Looks cheap when:** a stock doctor with crossed arms; small grey text; a spectacle hero; a chatbot taking over the screen.

### 11. Real estate
- **Imagery:** listing photography with straight verticals and consistent eye height; twilight exteriors; floor plans; the neighbourhood. For off-plan schemes, Blender renders labelled "Computer-generated image".
- **Type:**
  - Hedvig Letters Serif (opsz) + Hedvig Letters Sans (GF superfamily). Both come in a single 400 weight, so hierarchy must come from size and case alone;
  - Libre Caslon Display + Archivo (wdth) (GF);
  - Gambarino + Supreme (FS).
- **Palette:** from the development's materials and its location. Navy + gold is the convergence; derive instead.
- **Light / material:** blue-hour exteriors, daylight interiors. Brick, stone and timber from the building itself.
- **Motion:** M2. A scroll-scrubbed fly-through for a development; map interactions; gallery `view-transitions`.
- **Layout signature:**
  - **Agency:** search and filters first.
  - **Single development:** location → building → residences → plans → availability table.
- **Hero options:**
  - **Development:** #11 scroll-scrubbed sequence (a Blender fly-through); #5 full-bleed cinematic photo; #12 portal / door spatial entry; #24 map / spatial for the location.
  - **Agency:** #25 input-first (search).
- **Conversion:** register interest, book a viewing, an availability table with prices, an agent's direct contact.
- **Looks cheap when:** overcooked HDR; wide-angle distortion; unlabelled renders; stock families; auto-carousels.

### 12. Automotive / mobility
- **Imagery:** the vehicle static and in motion, with controlled reflections; studio and location shots; detail macros (lamp signature, stitching). Configurator renders and Blender turntables.
- **Type:**
  - Archivo (wdth 125, heavy) + Archivo (wdth 100) (GF);
  - Michroma (short display only) + Hanken Grotesk (GF);
  - Big Shoulders + IBM Plex Sans (GF).
- **Palette:** the paint colours are the accents, set in a dark studio. Metal neutrals.
- **Light / material:** studio strip softboxes that draw long reflections; rim light. Metal, glass, carbon.
- **Motion:** M3. A scroll-scrubbed turntable or explode (`blender-turntable` → `scroll-sequence`). Speed is conveyed by `--ease-out-expo`, not by duration.
- **Layout signature:** cinematic full-bleed sections, a specs table with tabular figures, the configurator.
- **Hero options:**
  - #11 scroll-scrubbed sequence;
  - #22 product configurator;
  - #10 object on pedestal;
  - #5 full-bleed cinematic video loop.
- **Conversion:** configure, book a test drive, find a dealer, "from" price, finance calculator.
- **Looks cheap when:** stock cars; lens flares; chrome CSS gradients; real-time 3D with poor PBR; autoplay with sound.

### 13. Music / events / nightlife
- **Imagery:** real crowd and artist photography (with rights), flash and motion blur, the posters. Clips from the actual nights.
- **Type:**
  - Climate Crisis + DM Mono (GF; mono for set times only);
  - Big Shoulders Stencil + Instrument Sans (GF);
  - Panchang + Supreme (FS).
  - Clash Display + Satoshi (FS) is the Fontshare default convergence: avoid it.
- **Palette:** near-black plus one or two high-chroma lights pulled from the venue's lighting or the poster. Each event can get its own palette on a shared system (Death & Co varies by location [B1]).
- **Light / material:** neon, flash, haze. Xerox, posters, grain.
- **Motion:** M3. Kinetic type, lineup marquees (`marquee`), quick cuts. Never more than 3 flashes per second (WCAG 2.3.1); a reduced-motion version is mandatory.
- **Layout signature:** poster logic, with type as the image and the lineup as a typographic list. Date and venue dominate.
- **Hero options:**
  - #18 marquee wall;
  - #1 typographic monument: the lineup as a poster;
  - #19 video loop with type mask;
  - #14 collage / scattered frames.
- **Conversion:** tickets, showing price, date, venue and the sold-out state; add to calendar; RSVP or newsletter; age policy.
- **Looks cheap when:** a generic neon gradient; stock "hands up" crowds; unreadable kinetic text; a buried ticket link.

### 14. Portfolio / creative agency
- **Imagery:** the work itself: case-study stills, process, the team at work, a reel. Zero stock.
- **Type:**
  - Instrument Serif + Instrument Sans (GF);
  - Bricolage Grotesque (opsz/wdth) + Fragment Mono (GF);
  - Cabinet Grotesk + Sentient (FS).
  - Choose the face that states the studio's stance, then defend it in one sentence.
- **Palette:** neutral so the work speaks, or one ownable colour. Each case study can borrow its project's accent.
- **Light / material:** set per case. The UI stays neutral.
- **Motion:** M3, with one director. `view-transitions` between index and case, a purposeful cursor (or none), `text-reveal` once. Performance is part of the proof.
- **Layout signature:** an index of work (a list with hover previews), long case studies (problem → idea → craft → result), one unexpected grid move.
- **Hero options:**
  - #4 index / list hero with hover images;
  - #1 typographic monument: the statement;
  - #17 horizontal filmstrip;
  - #10 object on pedestal or `three-hero`, only for studios that do 3D.
- **Conversion:** a new-business email with a named person, real results, availability.
- **Looks cheap when:** a cursor blob, default Lenis or a boilerplate WebGL plane [Q2]; "We craft digital experiences"; invented clients; three service cards.

### 15. E-commerce / DTC product
- **Imagery:** the PDP sweep with exact colour; lifestyle shots in context; macro details; a scale reference (in hand); UGC only with rights. Keep one background per collection.
- **Type:**
  - Bricolage Grotesque + Figtree (GF);
  - Familjen Grotesk + Newsreader (GF);
  - Cabinet Grotesk + Erode (FS).
- **Palette:** from the product and packaging. Variant colours are true to the product. One owned brand colour.
- **Light / material:** soft studio light; honest materials, never AI-beautified.
- **Motion:** M2. An image swap on hover, add-to-cart feedback, one hero moment (a scroll-scrubbed explode for hardware). Nothing slows the PDP.
- **Layout signature:** PDP-first thinking, collection grids at consistent aspect ratios, comparison tables, reviews.
- **Hero options:**
  - #10 object on pedestal;
  - #11 scroll-scrubbed sequence, for hardware;
  - #22 product configurator, for variants;
  - #8 split asymmetric.
- **Conversion:** add to cart in the first viewport on the PDP; price, shipping and returns stated plainly; real reviews.
- **Looks cheap when:** mismatched backgrounds; AI mock-ups that misrepresent the product; fake countdown timers; a pop-up on load.

### 16. Nonprofit / education
- **Imagery:** real people and places from the programmes, documentary style, shown with dignity and consent; impact data; student work.
- **Type:**
  - Literata + Public Sans (GF);
  - Source Serif 4 + Source Sans 3 (GF);
  - Newsreader + Atkinson Hyperlegible Next (GF).
- **Palette:** the owned colour from the logo or cause, with high contrast and warm human neutrals.
- **Light / material:** natural, documentary.
- **Motion:** M1. Data reveals of real numbers only; story scroll; reduced-motion safe.
- **Layout signature:**
  - **Nonprofit:** one person's story → the system → impact → how to help.
  - **Education:** a programme finder → course pages.
- **Hero options:**
  - #6 framed image (passe-partout): a documentary portrait;
  - #2 manifesto statement;
  - #23 data-viz hero around real numbers;
  - #25 input-first for an education programme finder.
- **Conversion:** donate (presets plus monthly), volunteer, apply or enrol, financial transparency.
- **Looks cheap when:** stock "diverse students laughing"; saviour imagery; vague impact claims; an unstyled third-party donation form.

## Recipes

### R1 Method: derive a unique language for one brand
Run this after discovery stages 01–03, before the `/creative-direction` style tiles. The outputs go to `ART_DIRECTION.md`. Every step cites discovery answers (questionnaire §D 41–52, §E, §O 210–218) or the client's assets. A step with no evidence is an assumption and must be shown to the user.

1. **Brand traits → one tension.**
   - Collect 3–5 adjectives (Q42) and the "never look like" answer (Q13).
   - Reduce them to **one tension**, "X but Y": "precise but warm", "old but loud", "quiet but expensive".
   - A tension separates brands; a single adjective ("premium") does not.
   - Also record one concrete **brand fact** that no competitor shares: the building, the founder's craft, the origin, a ritual. This fact feeds steps 5–6.
2. **Type voice.**
   - Map the tension to a contrast: X-trait → display face, Y-trait → text face. Example: "precise but warm" → a rational grotesk for display + a soft serif for text, or the reverse.
   - Shortlist 3 pairings: one from the matrix row, two outside it. Set the brand name, a real headline and a real menu or price line in each.
   - Pick the pairing that a competitor in the same row would *not* pick.
   - Record the voice in one sentence ("a hand-cut wood-type display over a book serif").
3. **Light and material.**
   - Decide the scene light from the client's own photos: direction, hardness, temperature.
   - Pick **one** primary material (paper, stone, glass, metal, fabric, screen). Mixing them is "a mood board, not a design direction" (research/06 §4.4 [B2]).
   - Derive `--shadow-*` offsets from the light direction and tint them with the scene hue (research/06 §4.1–4.2).
4. **Palette from imagery.** Run R3 on 5–10 of the brand's own photos. Assign the roles: dominant, deep anchor, 1–2 neutrals tinted toward the scene hue, one sharp accent (research/06 §4.6). Then:
   - build OKLCH ramps;
   - check contrast;
   - reserve the accent for the primary action.

   If the result lands on a convergence cluster (cream + terracotta, black + acid green, purple-blue glow), you need evidence that the photos really are that colour. Otherwise move the anchor hue.
5. **Layout signature.**
   - Turn the brand fact into a structural rule. A forge restaurant → heavy horizontal bands, like iron stock. A former pharmacy → a cabinet grid of small drawers. A practice with a 1.2 m module → a 12-column grid with that ratio.
   - Write the rule in one sentence. Every section must obey it or deliberately break it once.
6. **One signature moment.**
   - Choose exactly one memorable interaction or image, drawn from the brand fact. Examples: the menu that changes at service time; the room seen at the hour you are booking; the drawing that becomes the photograph.
   - Map it to a recipe (`scroll-sequence`, `clip-reveal`, `layered-parallax`, `view-transitions`, `text-reveal`, `marquee`, `light-and-depth`) or to no recipe at all.
   - Everything else on the page stays quiet ("Not 20 effects; one unforgettable one", research/06 §2.2 [Q3]).

**Divergence gates (run before the style tiles):**
- **Swap test.** Put a competitor's name and photos into the draft. If the draft still works, steps 2, 5 and 6 failed.
- **Axis distance.** Compare against every other DEOS site in the same category. The draft must differ on at least 4 of 6 axes: display family, anchor hue (ΔH ≥ 30° in OKLCH, or a different lightness family), light temperature, primary material, layout rule, signature moment. This threshold is a DEOS proposal (DERIVED).
- **Convergence check.** List the frontend-design skill's five clusters (cream/serif/terracotta; near-black + one acid accent; broadsheet hairlines; the SaaS-card kit; template chrome such as eyebrows, middle dots and arrows). For each one the draft hits, write the brand evidence that justifies it, or change it.

**Worked divergence (illustrative, invented brands):** two restaurants, same row, opposite outputs.

| Step | A: wood-fire grill in a former forge | B: 12-seat plant tasting counter in a former pharmacy |
|---|---|---|
| Tension | "brutal but generous" | "clinical but tender" |
| Type voice | Big Shoulders (heavy) + Literata | Instrument Sans + Instrument Serif italic for dish names |
| Light / material | low, hard, orange firelight from the left; iron and soot | soft overhead, cool daylight; enamel, glass jars |
| Palette (from their photos) | soot anchor, ember accent, ash neutral | enamel white, apothecary-glass green anchor, beetroot accent |
| Layout rule | heavy full-width bands like iron stock | a cabinet grid of small labelled drawers |
| Signature moment | the embers brighten as the menu section scrolls in (`light-and-depth`) | each drawer opens to a dish (`clip-reveal`) |
| Hero | #5 full-bleed cinematic photo of the fire, wordmark burned in | #6 framed image: one plate inside a drawer frame |

### R2 Record format (paste into `ART_DIRECTION.md`)
```md
## Brand language
- Category row: <n. name>; deviations from row: <list + reason>
- Tension: "<X> but <Y>"   Brand fact: <one sentence, sourced Q#>
- Type voice: <display> + <text> (<GF|FS>), sentence: "<…>"
- Light: <direction, hardness, temperature>   Material: <one>
- Palette roles: dominant <oklch>, anchor <oklch>, neutrals <oklch…>, accent <oklch> (from <photo ids>)
- Layout rule: "<one sentence>"
- Signature moment: <what> → recipe <name|none>; reduced-motion state: <what shows>
- Hero archetype: #<N> <name> (layout/hero-compositions.md); runners-up: <#, #>
- Divergence: swap test <pass/fail>; axes differing vs <site>: <n>/6; clusters hit + evidence: <…>
```

### R3 Palette from the brand's photos (local, no dependency)
Pillow is installed and this script was run locally (research/06 §0.2, §4.6). Run it with `python3 -I palette.py photo.jpg`.
```python
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGB"); im.thumbnail((256, 256))
q = im.quantize(colors=8, method=Image.Quantize.MEDIANCUT); pal = q.getpalette()
for count, idx in sorted(q.getcolors(), reverse=True):
    r, g, b = pal[idx*3:idx*3+3]; print(f"#{r:02x}{g:02x}{b:02x}", count)
```
Pool the results across 5–10 photos. Discard specular whites and the near-black of shadows. Convert the survivors to OKLCH and assign roles as in R1 step 4.

### R4 Type voice as tokens
```css
:root {
  --font-display: "Gloock", "Iowan Old Style", Georgia, serif;
  --font-body: "Hanken Grotesk", system-ui, sans-serif;
  --text-display-xl: clamp(3.5rem, 2rem + 6vw, 8rem);   /* ≥ 3× body: extreme scale contrast (research/06 §7) */
  --text-body: clamp(1rem, 0.95rem + 0.2vw, 1.125rem);
}
h1, .display { font-family: var(--font-display); font-size: var(--text-display-xl); line-height: 1.02; text-wrap: balance; }
.price, .figure { font-variant-numeric: tabular-nums; }   /* fintech, menus, specs */
```
Self-host the font files (Google Fonts and Fontshare both allow it, research/05 §D) and keep the licence file next to them.

## Failure modes → fixes
| Symptom | Cause | Fix |
|---|---|---|
| Two DEOS restaurants look like siblings | Both stopped at the matrix row | Run R1; fail the axis-distance gate until at least 4 of 6 axes differ |
| "Luxury" means gold + black + script everywhere | A mood word used instead of imagery | Run R3 on the client's photos; one material; cut the script |
| Spa built from SaaS parts (bento, glow, 200 ms snaps) | The category grammar was ignored | Use the row's tempo (M2 slow) and its layout signature |
| Beautiful hero, menu or price impossible to find | Spectacle beat transactional intent | Put the conversion items within one click; poster first, information visible without the animation [T9] |
| Fonts feel generic despite being "nice" | The safe pairing chosen by default | Shortlist 3 pairings set in real copy; pick the one no competitor would |
| Palette is cream + terracotta "because warm" | Convergence cluster 1 | Re-derive from photos; move the anchor hue ΔH ≥ 30° or justify it with evidence |
| Stock image stands in for the client's product | No asset plan | Ask for the client's own photography first; see `craft/imagery-and-art-direction.md` |

## Critic checks
- [art_direction] `ART_DIRECTION.md` contains a filled R2 record: a tension, a brand fact, one material, a layout rule and one signature moment.
- [originality] The swap test fails when tried: with a competitor's name and photos swapped in, the page no longer makes sense. The critic writes down what breaks.
- [originality] There is at most one signature moment per page; the screenshot strip shows no second spectacle.
- [typography] Display and text faces match the R2 record. Neither is Inter, Roboto or Arial unless the record justifies it. The display/body size ratio is ≥ 3× at 1440 px.
- [color_light] The sampled page colours match the R2 palette roles. The accent appears only on primary actions, focus and the signature. Shadows fall consistently with the stated light direction.
- [imagery] The hero shows the business's real artefact (dish, room, building, garment, UI), or the record states why not.
- [composition] The layout rule is visible in at least 3 sections in the 1440 px full-page capture.
- [conversion] The row's conversion items (book, menu, hours, price, tickets, donate, etc.) are reachable within one click from the first viewport at 390 px and 1440 px.
