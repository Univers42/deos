# riser — Project brief
> Owner: ux-architect (played by claude, delegated by dlesieur, 2026-11-09) · Source: discovery, express depth, 32 core answers (`bin/deos discovery progress riser`).
> Tags: **[confirmed]** = the lead's brief (2026-11-09, carrying the human's words) · **[assumption]** = delegated, approved together with `discovery approve-assumptions` · **[recommendation]** · **[open]**.

## The project in one paragraph
**[confirmed]** A "model view" product site: stunning and working, with a personalised touch, whose hero is a real 3D model the visitor can turn, inspect and configure. The brand is fictional, the content honest, and a demo disclosure sits in the footer.

**[assumption]** RISER makes one object, the **Riser stovetop brewer**. Its lower chamber (the boiler) is stainless steel; its upper chamber is **borosilicate glass** held between two steel collars, so the coffee is visible as it rises up a steel column and fills the chamber. A walnut or ash handle sticks out sideways; a brass safety valve sits on the boiler; a silicone seal shows as a thin coloured line where glass meets steel. Every part unscrews and is sold as a spare. The product is pre-launch: there is no shop yet.

## What visitors must understand in 5 seconds
**[assumption]** "A stovetop brewer you can see into, and the thing on screen is the real object: I can turn it."

## Business objective & primary action
- **Objective [assumption]:** make people understand and want the brewer before it is on sale, and collect interest; secondarily, teach brewing and care.
- **Primary action [assumption]:** **Register interest**: an email plus the chosen finish, to be told when Riser is available. In this demo the form stores nothing and says so.
- **Price and availability [confirmed rule]:** `[PLACEHOLDER: price; owner: client]` and `[PLACEHOLDER: availability date; owner: client]`. No sample price is shown.

## The three things this site must communicate
1. **How it brews** [assumption]: steam pressure in the boiler pushes hot water up through the coffee and the column, and you watch it arrive in the glass.
2. **What it is made of, part by part** [assumption]: steel, glass, silicone, brass and wood, each named where it sits; every part unscrews and is a listed spare.
3. **Its exact size, capacity and finishes** [assumption]: millimetres and millilitres measured from the model, and the finishes you can choose.

## Differentiation (vs. named competitors)
- **[assumption]** Stovetop brewers are opaque cast aluminium or steel (the category's archetype is the eight-sided aluminium pot). Their sites show a packshot and a lifestyle photo, sometimes a promo banner.
- Riser is different **in the object** (a glass upper chamber: the brew is visible) and **in the site** (the actual object as a live model, its parts and measurements named, and every number taken from the model).
- The references analysed in `design/references/` record what competitors actually show.

## Success looks like / failure looks like
- **Success [assumption]:** visitors turn the model, open the parts view, choose a finish, read the specification and register interest with that finish.
- **Failure [confirmed]:** a template shop page or a generic 3D demo (a grey model spinning on a gradient); a 3D that is slow, crops or breaks on a phone; copy that invents reviews, awards, ratings or numbers.

## Must never look or feel like
**[assumption]**
- a theme-store product page with stars, badges and a carousel;
- a dark coffee-shop mood with beans, burlap and latte art; Italian-flag nostalgia;
- cream + terracotta; purple or indigo gradients; neon accents on near-black; chrome CSS gradients;
- orbit controls that capture the page scroll; a "Loading 0–100%" gate.

## Constraints (deadline, budget, stack, content readiness, languages, legal)
- **Stack [confirmed]:** Next.js 16 static export, React 19, React Three Fiber, at the `three-hero` recipe's pinned versions (three 0.187.0, @react-three/fiber 9.8.2, @react-three/drei 10.7.9, next 16.4.5). App in `sites/riser/`, served locally at `http://localhost:3002`. Someone else builds it; this phase delivers the design record and the assets.
- **Model [confirmed]:** built procedurally in Blender 5.2.2 (Python, headless), exported as GLB, kept within the recipe's budget (≤ 2 MB). Posters and stills are Cycles renders of the same model.
- **Honesty [confirmed]:** no invented reviews, awards, press, ratings or sales counts. Specs exist because they are the product, and every number is measured from the geometry.
- **Machine [confirmed]:** 8 CPU cores, 6 GB RAM, no GPU; renders are CPU Cycles and share the machine with another site's renders.
- **Language [assumption]:** English only.
- **Legal [assumption]:** no cookies, no analytics, no third-party requests; the form is a demo that sends nothing.

## Open questions
- **[open]** Price, availability date, hob compatibility (gas / electric / induction), warranty: client facts, shown as placeholders.
- **[open]** Real manufacturing tolerances and the materials' grades (e.g. which stainless steel): the site names materials, not grades, until supplied.
