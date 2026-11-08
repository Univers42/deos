# atelier-north — Project brief
> Owner: ux-architect · Source: discovery (express depth, 32 core answers; `bin/deos discovery progress atelier-north`) · 2026-11-08
> Tags: **[confirmed]** = the user's words (master prompt) · **[assumption]** = delegated by the user, approved as assumptions · **[open]**

## The project in one paragraph
**[confirmed]** ATELIER NORTH is a premium digital presence for an architecture studio. Its visual direction is luxury editorial and contemporary European architecture.

**[assumption]** It is a small studio (around 14 people) designing calm, light-led residences, small cultural buildings and hospitality projects across Northern Europe. **[confirmed]** This is a demonstration brand: projects, places and quotes are fictional, and the footer says so.

## What visitors must understand in 5 seconds
**[assumption]** This studio designs with northern light as a material, and the work is built, specific and quietly exceptional.

## Business objective & primary action
**[assumption]** The objective is to win qualified private and cultural commissions. The primary action is **start a project conversation**: an enquiry giving site location, programme and timeline.

## The three things to communicate
1. **[assumption]** Light-led, climate-specific architecture.
2. **[assumption]** Built craft at award level, shown through an editorial portfolio with place, year and material.
3. **[assumption]** A small senior team clients work with directly.

## Differentiation
**[assumption]** Competitors lead with glossy renders and service grids. North leads with light, material and time of day: sun studies, raking light, and the shift from day to dusk.

## Success / failure
- Success: **[assumption]** visitors linger in the portfolio, read the approach, and send specific enquiries.
- Failure: **[confirmed]** the site looks like a generic AI layout or a template, not a deliberate composition.

## Must never look or feel like
**[assumption]**:
- a white grid of identical thumbnails;
- a carousel hero;
- corporate stock imagery;
- glossy CGI skies;
- black-and-gold "luxury";
- hype adjectives;
- purple or indigo gradients.

## Definitions agreed in follow-ups
- **"Premium / luxury / sophisticated"** (#1). Quiet luxury: restraint, material honesty, generous space, slow pacing, editorial typography with large scale contrast, and light doing the work. It never means ornament.
- **"Editorial"** (#42), non-negotiable:
  - a magazine-grade serif display;
  - real captions with place, year and material;
  - asymmetric spreads.
- **"Sophisticated interactions"** (#58). They explain something and never block reading:
  - slow eases (600–1200 ms);
  - no bounce;
  - no scroll-jacking.
- **The one bolder moment** (#142). A scroll-scrubbed camera move through a pavilion as the light shifts from morning to dusk. Everything else is clip/mask reveals under 900 ms.

## Constraints
- **[confirmed]** Built from scratch in `sites/atelier-north`.
- **[confirmed]** Imagery is generated mathematically with Blender 5.2.2, rendered locally and licence-clean.
- **[assumption]** Stack: Next.js 16 with Tailwind v4, static export.
- **[assumption]** Desktop is the first impression, and mobile is fully composed.
- **[assumption]** The machine has 6 GB of RAM and no GPU, so the frame-sequence budget is ≤ 80 frames and ≤ 8 MB.

## Open questions
- **[open]** Real studio location, team and projects: replace the fictional content before any real use.
