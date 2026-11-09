# Contract — How to brew (`/brew/`), Care and spare parts (`/care/`), Register interest (`/register/`)
> Written by the design-engineer (claude, delegated by dlesieur, 2026-11-09) BEFORE coding. QA and the critic hold the pages to it.

**Spec source:** PAGE_SPECIFICATIONS.md § How to brew, § Care and spare parts, § Register interest · SITEMAP.md · DESIGN_SYSTEM.md · contracts/home.md § 00 (shell)
**All three pages:** the shell from home.md § 00; no WebGL, no scroll moments, no motion beyond 140/240 ms colour and menu transitions; one `h1`; copy verbatim; numbers from `src/lib/model.ts`; listed placeholders only.

## /brew/ 01 Intro
1. Split: h1 "How to brew on the hob." + lede in columns 1–5; the `section` still (cutaway, lazy) in columns 7–12 with caption verbatim ("Render — the brewer cut in half: …").
2. Four HTML labels over the still — "water, 180.0 ml", "funnel basket", "column", "glass chamber" — each on a 1 px leader to its feature, positioned from the still's projections (`raw/stills/section.json` → `projections_xy_fraction`) as percentages, so they stay on target at every width. Phone: still full width, labels below it as a mono list keyed 1–4 to small numbered markers on the still.

## /brew/ 02 Steps
- A real `<ol>` of six steps, one per row, 1 px `line-rule` between, step number in mono, step name `text-h3` 500, body verbatim (dose placeholder in step 1). Measure ≤ 64ch.

## /brew/ 03 If it goes wrong
- `<dl>`: three problems (grotesk 500) and their answers (body), verbatim.

## /brew/ 04 Closing
- h2 "Tell me when it's ready." + cobalt **Register interest** + text link "Care and spare parts" → `/care/`.

## /care/ 01–02
- h1 "Care and spare parts." + lede; `<ol>` of four routine steps verbatim (dishwasher placeholder in step 3).

## /care/ 03 The seal
- Split: text verbatim (replacement-interval placeholder) + a crop of `exploded-steel-walnut` showing the seal plate (CSS `object-position` on the same file, no new asset), caption "Render — the silicone seal and filter plate."

## /care/ 04 Spare parts
- A real `<table>` with `<caption>` "Spare parts", columns Part · Material · Size · Price; seven rows verbatim; sizes from the model; price cells `[PLACEHOLDER: price]`. Phone: each row becomes a block (part name, then material, size, price as mono label–value lines); no horizontal scrolling.

## /care/ 05 Closing — as /brew/ 04.

## /register/ 01 Form
1. Split: form in columns 1–6, `poster-{body}-{wood}` (eager, not LCP-critical) in columns 8–12 with alt from ASSET_PLAN.md; it swaps when a radio changes.
2. h1 "Register interest." + lede verbatim. Fields: **Email** (`type="email"`, `autocomplete="email"`, required, label above); fieldsets **Body** and **Handle and knob** with `<legend>`, native radios pre-selected from `?body=&wood=` (invalid or missing values fall back to steel / walnut). Button **Register interest**. Note under it verbatim, mono `text-secondary`: "Demo: this form sends and stores nothing."
3. **States:** the button has default/hover/focus/active; while "sending" (≤ 1 s, no network request) it reads "Registering…" with `aria-busy="true"` and is disabled.
4. **Error (02):** on submit with an invalid email: border `status-danger`, icon + "Enter an email address like name@example.com." in `text-primary` under the field, `aria-invalid="true"`, `aria-describedby`; focus moves to the field. No error before the first submit.
5. **Success (03):** replaces the form in place and takes focus: h2 "Registered.", body "{Finish in words}, noted for {email}. This is a demo, so nothing was stored or sent.", text link "Back to Riser" → `/?body=…&wood=…`. **No network request and no storage** (no fetch, no localStorage, no cookies) — QA checks the network log.
6. Phone: poster above the form at 60% width, centred; fields full width; button full width, 48 px.

## Non-goals
Real submission, accounts, newsletters, a CAPTCHA, a price calculator, any 3D on these pages.
