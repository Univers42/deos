# RGAA 4.1.2 self-audit — ASAP concept site — 2 December 2026

Self-assessment by the ASAP team, criterion by criterion, on the eleven pages of the concept site
(`sites/asap/design/concepts/site/`). Grid: `rgaa-audit-2026-12-02.csv` (one line per criterion, one column per page).

## Result

| | Criteria |
|---|---|
| Conform (C) on every page where they apply | **74** |
| Not conform (NC) | **0** |
| Owed: code and tools pass, screen-reader test not done (AT) | **3** (4.13, 7.1, 7.5) |
| Not applicable (NA) | 29 |

**Status: not compliant (non conforme), audit in progress.** No criterion failed, but RGAA counts a criterion as
met only once its tests are done, and three of them ask how a screen reader renders the page (tests 4.13.1, 7.1.2
and 7.5.x). No screen reader was available. Until NVDA or JAWS with Firefox, or VoiceOver with Safari, has been
run on the sample, no rate is published and the site keeps the "non conforme" status. If those tests pass, the rate
is 77 / 77 = 100 %; each failure lowers it.

## Sample (échantillon)

Home `index.html`, Product `product.html`, Platform `platform.html`, Agents `agents.html`, Extensions
`extensions.html`, Developers `developers.html`, Company `company.html`, Accessibility statement
`accessibility.html`, Site map `sitemap.html`. Every template of the site, the statement, the site map, every
page with media, tables or forms.

## Environment

- Google Chrome 149 (Linux) driven by Playwright 1.65; Firefox (Playwright build 1572) for the engine run.
- Widths 1440 and 390 px everywhere, 320 px for contrast and reflow, 320×256, 1280×256 and 844×390 for 10.11/13.9.
- Still mode (the site's "Pause animations" state) unless stated; motion-on runs for contrast and the motion meter.
- Forced colours dark and light emulated in Chrome.
- No screen reader (owed: see Result).

## Tools and commands

All tools are in `tools/a11y/` of this repository (copy kept in step in Univers42/agent_qa_accessibility).

```sh
B=http://127.0.0.1:4400/site/ P=index,product,platform,agents,extensions,developers,company,accessibility,sitemap
node tools/a11y/audit.mjs     --base $B --pages $P --out OUT [--width 390 --height 844] [--browser firefox]
node tools/a11y/contrast.mjs  --base $B --pages $P --out OUT [--width 390 --height 844] [--width 320 --height 700] [--still 0] [--states 1]
node tools/a11y/nontext.mjs   --base $B --pages $P --out OUT [--width 390 --height 844]
node tools/a11y/keyboard.mjs  --base $B --pages $P --out OUT [--width 390] [--forced 1]
node tools/a11y/modes.mjs     --base $B --pages $P --out OUT
node tools/a11y/inventory.mjs --base $B --pages $P --out OUT
node tools/a11y/lighthouse.mjs --base $B --pages $P --out OUT
A11Y_BASE=$B node --test --test-concurrency=1 "tools/a11y/tests/*.test.mjs"
```

Asqatasun 6.0.0-rc.6 (RGAA 4.1.2 rules) in Docker, scenario API, same pages: see `tools/a11y/asqatasun/`.

## Measured on 2 December 2026 (final run, after the fixes below)

Commands as above, base `http://127.0.0.1:4400/site/`, all nine pages. Raw outputs are kept outside the repository.

**Privacy notice and legal notice (added later on 2 December 2026, GDPR and LCEN work).** `privacy.html` and `legal.html`
were measured with the same tools on the five pages the change touched (index, company, privacy, legal, sitemap):
`audit.mjs` Chrome 1440 and 390 and Firefox 1440: 0 on every engine; `contrast.mjs` 1440 and 390 with opened states and
320: 0 below threshold; `nontext.mjs` 1440 and 390: 0 below 3:1; `keyboard.mjs`: every tabbable element reached, no trap,
the same two known items on the home page as before; `lighthouse.mjs`: 100 phone and desktop; Asqatasun scenario on the five
pages: 0 failed. `inventory.mjs` on the two new pages, reviewed by hand: one h1 then h2 sections, two data tables each
with a caption and scoped headers, French phrases in `lang="fr"`, no new kind of component. Their columns in the CSV
follow the accessibility page, which uses the same components.

`nontext.mjs` was corrected the same day: a field covered at every scroll step (the fixed header or the floating
character) was measured on the cover, 1.02:1; it now skips covered steps and measures such a field centred in the view
(4.28:1 for the product-notes field, as before the change).

| Check | Tool, settings | Result |
|---|---|---|
| WCAG 2.1 A/AA rules, valid code, script errors, browser issues | `audit.mjs`: axe-core 4.14, HTML_CodeSniffer, IBM Equal Access, W3C Nu 26.11.17, Chrome DevTools Issues; Chrome 1440 and 390, Firefox 1440 | 0 on every page, every engine |
| RGAA 4.1.2 automatic rules | Asqatasun 6.0.0-rc.6, scenario audit 4 | 0 failed on every page (9–10 passed, 45–64 "need more info" left to the manual review above) |
| Lighthouse accessibility | Lighthouse 13.6.0 | 100 on every page, phone and desktop |
| Text contrast, page at rest (3.2) | `contrast.mjs`, still mode, 1440 / 390 / 320 px | 0 below threshold (1 743 / 1 530 / 1 490 texts) |
| Text contrast, animations playing (3.2) | `contrast.mjs --still 0`, 1440 | 0 below threshold (1 708 texts) |
| Text contrast, opened states (3.2) | `contrast.mjs --states 1`: 6 header menus, phone menu, tabs, dialogs, video players, details, form errors and confirmations, Ctrl+K | 0 below threshold: 138 states / 3 513 texts at 1440, 93 states / 2 349 texts at 390 |
| Icons and field edges (3.3) | `nontext.mjs`, 1440 and 390 | 0 below 3:1 (31 and 19 items; at 1440, 6 disabled "scroll back" pads exempt) |
| Keyboard only (7.3, 10.7, 12.8, 12.9) | `keyboard.mjs`, 1440, 390, forced colours | 871 / 738 / 871 stops reached, 0 missing, 0 traps, 0 without visible focus. Home: the agent button under its own drawing and the shortcut board under its meter keep a visible ring (8.3:1); the roster art swipe has button and arrow-key equivalents |
| Keyboard scenarios (7.1, 7.3, 7.5, 11.10, 11.11, 12.7, 12.9, 12.10, 13.8) | `node --test "tools/a11y/tests/*.test.mjs"` | 12 of 12 pass |
| Display modes (10.4, 10.5, 10.7, 10.11, 10.12, 13.8) | `modes.mjs` | Reflow 320, zoom 200 %, text spacing, forced dark and light, no CSS-only text: OK on every page. Still mode: 0 px change (home 91 000 px in 2 s with motion on). 320×256, 1280×256, 844×390: no horizontal scroll, fixed bars under 30 % of the height |
| Statement page after its last edit | `audit.mjs` 1440 and 390, `contrast.mjs` 320, `modes.mjs` | 0 / 0 / 0 / OK |

## Fixed during this audit (2 December)

- 3.2: command bar hints, key legend and placeholder (3.6:1), search placeholders (4.05:1), extension sheet
  category line (4.4:1), chapter label over the WebGL scene and keyboard hint on phones (motion on).
- 3.3: search and email field edges (1.1:1, now 3.98 to 4.28:1).
- 3.3 / 10.7 in forced colours: decorative photo behind the "Read how we test" button lowered its focus ring to
  2.3:1; extension tiles at the edge of a row hidden by their scroll box.
- 6.1: arrows drawn in CSS and visible ↗ marks were part of link names ("right arrow").
- 8.9: empty `<li>` used as a sliding highlight; `<small>` used for units.
- 9.1: extension sheet heading was an h3 after the footer.
- 11.1: the command bar field had no visible label (placeholder only).
- 12.8: the keyboard demo took focus when the mouse rested on it, even during keyboard navigation.
- Chrome Issues: three fields without id or name.

## Addendum, 2 December 2026 evening: parts from /ui-sources
Platform gained a data path figure: its SVG lines are `aria-hidden` and the same information is in the tiles and the
caption. Its three measured numbers now count up; the accessible text is the final value at all times. "Request
access" on the inner pages gained an inner glow. All three stop with reduced motion or "Pause animations" (13.8) and
off screen. Re-measured on Platform, Product, Agents, Extensions, Developers and Company:
- `audit.mjs` (axe, HTML_CodeSniffer, IBM, Nu, Chrome Issues): 0 at 1440, and 0 on Platform and Product at 390.
- `contrast.mjs`: 0 failures, still and animated.
- `keyboard.mjs`: every control reached, no trap.
- Lighthouse accessibility: 100.

The grid status is unchanged.

## Grid

C conform · NC not conform · NA not applicable · AT owed (screen-reader test). Pages: Home, Product (Prod),
Platform (Plat), Agents (Agt), Extensions (Ext), Developers (Dev), Company (Co), Accessibility (A11y), Site map (Map).
Criterion texts in French are in the CSV, quoted from RGAA 4.1.2 (DINUM, Licence Ouverte Etalab 2.0).


### 1. Images

| # | Level | Home | Prod | Plat | Agt | Ext | Dev | Co | A11y | Map | Result | Evidence and notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1.1 | A | C | C | NA | NA | NA | NA | NA | NA | NA | **C** | inventory.mjs dump reviewed by hand; audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. Informative: journey stills, permission matrix (role=img), workspace screenshots. Menu cards, posters and icons are decorative on every page (1.2). |
| 1.2 | A | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand; audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. Decorative images have alt="" or sit in aria-hidden; WebGL canvases are aria-hidden. |
| 1.3 | A | C | C | NA | NA | NA | NA | NA | NA | NA | **C** | inventory.mjs dump reviewed by hand. Each alternative read against its image. Canvas fallback tests 1.3.7/1.3.8 not applicable (canvases aria-hidden). |
| 1.4 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | No CAPTCHA or test image. |
| 1.5 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | No CAPTCHA. |
| 1.6 | A | C | NA | NA | NA | NA | NA | NA | NA | NA | **C** | inventory.mjs dump reviewed by hand. The permission matrix illustration carries its full content in its alternative. No aria-describedby descriptions (1.6.5-1.6.9 not applicable). |
| 1.7 | A | C | NA | NA | NA | NA | NA | NA | NA | NA | **C** | inventory.mjs dump reviewed by hand. Matrix description lists every role and right, and the live test result. |
| 1.8 | AA | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. Only product screenshots and the ASAP word mark carry text in images: particular cases (presentation essential, logo). |
| 1.9 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. No image caption (no figcaption, no caption next to an image). |

### 2. Frames

| # | Level | Home | Prod | Plat | Agt | Ext | Dev | Co | A11y | Map | Result | Evidence and notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2.1 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. No iframe or frame. |
| 2.2 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. No iframe or frame. |

### 3. Colours

| # | Level | Home | Prod | Plat | Agt | Ext | Dev | Co | A11y | Map | Result | Evidence and notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 3.1 | A | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand; manual review. Statuses (Available, In development, Planned) are words, not only colours; current page and pressed states have text or shape. |
| 3.2 | AA | C | C | C | C | C | C | C | C | C | **C** | contrast.mjs rendered pixels 1440/390/320, still and motion, plus --states 1 (menus, dialogs, tabs, players, forms, details): 0. Fixed on 2 Dec: command bar hints and placeholder, search placeholders, extension sheet category, chapter label over WebGL, keyboard hint on phones. |
| 3.3 | AA | C | C | C | C | C | C | C | C | C | **C** | nontext.mjs icons and field edges 1440/390: 0; focus ring measured by keyboard.mjs. Fixed on 2 Dec: search and email field edges were 1.1:1, now 3.98-4.28:1. Disabled scroll buttons exempt. |

### 4. Multimedia

| # | Level | Home | Prod | Plat | Agt | Ext | Dev | Co | A11y | Map | Result | Evidence and notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 4.1 | A | C | C | C | C | NA | NA | NA | NA | NA | **C** | inventory.mjs dump reviewed by hand. Every video is silent and has a written description next to it and an audio-described version. |
| 4.2 | A | C | C | C | C | NA | NA | NA | NA | NA | **C** | Descriptions written from frame-by-frame review of each recording. Not yet reviewed by people who rely on them. |
| 4.3 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. Silent screen recordings: no speech or sound to caption. The spoken track of the described versions is itself the description, also given as text. |
| 4.4 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | See 4.3. |
| 4.5 | AA | C | C | C | C | NA | NA | NA | NA | NA | **C** | inventory.mjs dump reviewed by hand. Audio-described version for every video (button "Audio description" in the player). |
| 4.6 | AA | C | C | C | C | NA | NA | NA | NA | NA | **C** | Description script checked against the frames. Not yet reviewed by people who rely on it. |
| 4.7 | A | C | C | C | C | NA | NA | NA | NA | NA | **C** | inventory.mjs dump reviewed by hand. Each video link names the video and its duration; the player dialog title names it. |
| 4.8 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. No non-temporal media (WebGL scenes are aria-hidden decoration with image alternatives). |
| 4.9 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | See 4.8. |
| 4.10 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. No sound plays by itself (no autoplay with sound). |
| 4.11 | A | C | C | C | C | NA | NA | NA | NA | NA | **C** | keyboard.mjs Tab walk 1440/390/forced colours + 12 keyboard scenario tests. Player: play, pause, seek, audio description and close by keyboard and pointer. |
| 4.12 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | No non-temporal media. |
| 4.13 | A | AT | AT | AT | AT | NA | NA | NA | NA | NA | **AT** | audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. Player exposes names, states and time; restitution with a screen reader not yet tested (test 4.13.1). |

### 5. Tables

| # | Level | Home | Prod | Plat | Agt | Ext | Dev | Co | A11y | Map | Result | Evidence and notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 5.1 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. No complex table (one level of headers in each table). |
| 5.2 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | See 5.1. |
| 5.3 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. No layout table. |
| 5.4 | A | C | NA | C | NA | NA | NA | NA | C | NA | **C** | inventory.mjs dump reviewed by hand; audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. Each data table has a caption. The matrix table sits inside a role=img illustration with its own alternative. |
| 5.5 | A | C | NA | C | NA | NA | NA | NA | C | NA | **C** | inventory.mjs dump reviewed by hand. Captions name the content and, for results, the run date. |
| 5.6 | A | C | NA | C | NA | NA | NA | NA | C | NA | **C** | inventory.mjs dump reviewed by hand; audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. th for every column and row header. |
| 5.7 | A | C | NA | C | NA | NA | NA | NA | C | NA | **C** | inventory.mjs dump reviewed by hand; audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. scope="col" / scope="row"; no headers attribute (5.7.5 not applicable). |
| 5.8 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | No layout table. |

### 6. Links

| # | Level | Home | Prod | Plat | Agt | Ext | Dev | Co | A11y | Map | Result | Evidence and notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 6.1 | A | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand (names from the browser accessibility tree). Same-name links to different targets ("Architecture") sit under their menu group (Platform / Developers). Decorative arrows removed from link names on 2 Dec. |
| 6.2 | A | C | C | C | C | C | C | C | C | C | **C** | audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0; inventory.mjs dump reviewed by hand. No empty link. |

### 7. Scripts

| # | Level | Home | Prod | Plat | Agt | Ext | Dev | Co | A11y | Map | Result | Evidence and notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7.1 | A | AT | AT | AT | AT | AT | AT | AT | AT | AT | **AT** | audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0; keyboard.mjs Tab walk 1440/390/forced colours + 12 keyboard scenario tests. Menus, tabs, command bar (combobox/listbox), roster, extension filters and sheet, player: names, roles and states set; restitution with a screen reader not yet tested (test 7.1.2). |
| 7.2 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | No script with an alternative (no noscript content). |
| 7.3 | A/AA | C | C | C | C | C | C | C | C | C | **C** | keyboard.mjs Tab walk 1440/390/forced colours + 12 keyboard scenario tests. Every control reached and operated by keyboard and pointer; no trap. |
| 7.4 | A | C | C | C | C | C | C | C | C | C | **C** | keyboard.mjs Tab walk 1440/390/forced colours + 12 keyboard scenario tests; manual review. No change of context without user action; filters update a list, they do not move focus or load a page. |
| 7.5 | AA | AT | AT | AT | AT | AT | AT | AT | AT | AT | **AT** | audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0; code review. role="status" for result counts and command bar, role="alert" for form errors; restitution with a screen reader not yet tested. |

### 8. Mandatory elements

| # | Level | Home | Prod | Plat | Agt | Ext | Dev | Co | A11y | Map | Result | Evidence and notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8.1 | A | C | C | C | C | C | C | C | C | C | **C** | audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. HTML5 doctype. |
| 8.2 | A | C | C | C | C | C | C | C | C | C | **C** | Nu validator 26.11.17 on the generated DOM: 0 errors |
| 8.3 | A | C | C | C | C | C | C | C | C | C | **C** | audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. lang="en". |
| 8.4 | A | C | C | C | C | C | C | C | C | C | **C** | audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. Pages are in English. |
| 8.5 | A | C | C | C | C | C | C | C | C | C | **C** | audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0 |
| 8.6 | A | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand. Titles "<Page> — ASAP" name each page. |
| 8.7 | AA | NA | NA | NA | NA | NA | NA | NA | C | NA | **C** | inventory.mjs dump reviewed by hand. French terms (RGAA, Défenseur des droits, addresses) carry lang="fr". No other change of language. |
| 8.8 | AA | NA | NA | NA | NA | NA | NA | NA | C | NA | **C** | inventory.mjs dump reviewed by hand. fr is valid and right. |
| 8.9 | A | C | C | C | C | C | C | C | C | C | **C** | Asqatasun 6.0.0-rc.6 (RGAA 4.1.2 rules): 0 failed; audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. Fixed on 2 Dec: empty li used as a highlight replaced by CSS; small used for units replaced by span. |
| 8.10 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | No change of reading direction. |

### 9. Structure

| # | Level | Home | Prod | Plat | Agt | Ext | Dev | Co | A11y | Map | Result | Evidence and notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 9.1 | A/AA | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand. One h1 per page, no skipped level; extension sheet heading moved from h3 to h2 on 2 Dec. |
| 9.2 | A | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand; audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. header, nav (Main, On this page), main, footer on every page. |
| 9.3 | A | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand; audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. Lists are ul/ol/dl; no fake lists found. |
| 9.4 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. No quotation (quoted strings are interface labels, not citations). |

### 10. Presentation

| # | Level | Home | Prod | Plat | Agt | Ext | Dev | Co | A11y | Map | Result | Evidence and notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 10.1 | A | C | C | C | C | C | C | C | C | C | **C** | Asqatasun 6.0.0-rc.6 (RGAA 4.1.2 rules): 0 failed; audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. No presentational tags or attributes. |
| 10.2 | A | C | C | C | C | C | C | C | C | C | **C** | modes.mjs (reflow 320, zoom 200 %, text spacing, styles off, still mode, forced colours). No information carried only by CSS (generated content is decoration). |
| 10.3 | A | C | C | C | C | C | C | C | C | C | **C** | modes.mjs (reflow 320, zoom 200 %, text spacing, styles off, still mode, forced colours); manual review. DOM order matches reading order. |
| 10.4 | AA | C | C | C | C | C | C | C | C | C | **C** | modes.mjs (reflow 320, zoom 200 %, text spacing, styles off, still mode, forced colours). Text at 200 %: nothing cut off or overlapped. |
| 10.5 | AA | C | C | C | C | C | C | C | C | C | **C** | Asqatasun 6.0.0-rc.6 (RGAA 4.1.2 rules): 0 failed; modes.mjs (reflow 320, zoom 200 %, text spacing, styles off, still mode, forced colours). Foreground and background declared together; forced colours keep everything visible. |
| 10.6 | A | C | C | C | C | C | C | C | C | C | **C** | Script on every link inside running text: all underlined (the one exception is a pill-shaped link on its own line) |
| 10.7 | A/AA | C | C | C | C | C | C | C | C | C | **C** | keyboard.mjs Tab walk 1440/390/forced colours + 12 keyboard scenario tests. Visible focus on every focusable element, scroll regions included, in normal and forced colours. |
| 10.8 | A | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand; audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0. No focusable element inside aria-hidden; hidden content is hidden for everyone. |
| 10.9 | A | C | C | C | C | C | C | C | C | C | **C** | Manual review. Instructions do not rely on shape, size or position only. |
| 10.10 | A | C | C | C | C | C | C | C | C | C | **C** | Manual review. See 10.9. |
| 10.11 | AA | C | C | C | C | C | C | C | C | C | **C** | modes.mjs (reflow 320, zoom 200 %, text spacing, styles off, still mode, forced colours); 320x256, 1280x256 and 844x390 checks: no horizontal scroll, fixed bars under 30 % of the height |
| 10.12 | AA | C | C | C | C | C | C | C | C | C | **C** | modes.mjs (reflow 320, zoom 200 %, text spacing, styles off, still mode, forced colours). WCAG text-spacing values applied: nothing lost. |
| 10.13 | AA | C | C | C | C | C | C | C | C | C | **C** | keyboard.mjs Tab walk 1440/390/forced colours + 12 keyboard scenario tests; code review. Menus opened by hover can be reached, stay while hovered or focused, close with Escape. Native title tooltips only otherwise. |
| 10.14 | A | C | C | C | C | C | C | C | C | C | **C** | Code review of every :hover rule. No content revealed by CSS hover only. |

### 11. Forms

| # | Level | Home | Prod | Plat | Agt | Ext | Dev | Co | A11y | Map | Result | Evidence and notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 11.1 | A/AA | C | C | C | C | C | C | C | C | C | **C** | audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0; inventory.mjs dump reviewed by hand. Every field has a visible label (command bar label added on 2 Dec). |
| 11.2 | A/AA | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand. Labels: Go to, Find a robot, Search extensions, Work email, Email for product notes. |
| 11.3 | AA | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand. Same function, same label on every page. |
| 11.4 | A | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand. Label next to its field. |
| 11.5 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. Each form has one field. |
| 11.6 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | See 11.5. |
| 11.7 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | See 11.5. |
| 11.8 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. No select list. |
| 11.9 | A | C | C | C | C | C | C | C | C | C | **C** | audit.mjs (axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM ace 4.0.34, Nu 26.11.17, Chrome Issues) Chrome 1440/390 + Firefox: 0; inventory.mjs dump reviewed by hand. Button names are explicit; visible label included in each name. |
| 11.10 | A | C | NA | NA | NA | NA | NA | NA | NA | NA | **C** | Code review; contrast.mjs rendered pixels 1440/390/320, still and motion, plus --states 1 (menus, dialogs, tabs, players, forms, details). required attribute; error names the field, is announced (role=alert), linked by aria-describedby, aria-invalid set. |
| 11.11 | AA | C | NA | NA | NA | NA | NA | NA | NA | NA | **C** | Code review. Error gives the expected format (name@company.com). |
| 11.12 | AA | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | No form with legal, financial or data-changing consequence (concept forms send nothing). |
| 11.13 | AA | C | NA | NA | NA | NA | NA | NA | NA | NA | **C** | inventory.mjs dump reviewed by hand. autocomplete="email" on both email fields. |

### 12. Navigation

| # | Level | Home | Prod | Plat | Agt | Ext | Dev | Co | A11y | Map | Result | Evidence and notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 12.1 | AA | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand. Main menu, site map and command bar (search) on every page. |
| 12.2 | AA | C | C | C | C | C | C | C | C | C | **C** | Manual review. Header, menu and footer at the same place on every page. |
| 12.3 | AA | C | C | C | C | C | C | C | C | C | **C** | Manual review of sitemap.html. Lists every page and section. |
| 12.4 | AA | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand. Footer link "Site map" at the same place on every page. |
| 12.5 | AA | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand. Command bar button at the same place in the header on every page (Ctrl+K too). |
| 12.6 | A | C | C | C | C | C | C | C | C | C | **C** | inventory.mjs dump reviewed by hand. Landmarks header, nav, main, footer; skip link. |
| 12.7 | A/AA | C | C | C | C | C | C | C | C | C | **C** | keyboard.mjs Tab walk 1440/390/forced colours + 12 keyboard scenario tests. "Skip to content" is the first focusable element and works. |
| 12.8 | A | C | C | C | C | C | C | C | C | C | **C** | keyboard.mjs Tab walk 1440/390/forced colours + 12 keyboard scenario tests. Tab order follows reading order. Keyboard board no longer takes focus on hover after keyboard use (fixed on 2 Dec). |
| 12.9 | A | C | C | C | C | C | C | C | C | C | **C** | keyboard.mjs Tab walk 1440/390/forced colours + 12 keyboard scenario tests. No trap; dialogs return focus. |
| 12.10 | A | C | NA | NA | NA | NA | NA | NA | NA | NA | **C** | Code review. The keyboard demo reacts to single keys only while it has focus (WCAG 2.1.4 exception). Ctrl+K uses a modifier. |
| 12.11 | A | C | C | C | C | C | C | C | C | C | **C** | keyboard.mjs Tab walk 1440/390/forced colours + 12 keyboard scenario tests. Menu panels, sheet and player reachable by keyboard. |

### 13. Consultation

| # | Level | Home | Prod | Plat | Agt | Ext | Dev | Co | A11y | Map | Result | Evidence and notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 13.1 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | Code review. No time limit. |
| 13.2 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. No new window (no target=_blank, no window.open). |
| 13.3 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | inventory.mjs dump reviewed by hand. No downloadable office document. |
| 13.4 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | See 13.3. |
| 13.5 | A | C | NA | NA | NA | NA | NA | NA | NA | NA | **C** | inventory.mjs dump reviewed by hand. The rights notation (r, rw, rwd) is spelled out in the matrix alternative. Decorative arrows hidden. |
| 13.6 | A | C | NA | NA | NA | NA | NA | NA | NA | NA | **C** | inventory.mjs dump reviewed by hand. See 13.5. |
| 13.7 | A | C | C | C | C | C | C | C | C | C | **C** | Manual review of every scene and video. No flashing. |
| 13.8 | A | C | C | C | C | C | C | C | C | C | **C** | modes.mjs (reflow 320, zoom 200 %, text spacing, styles off, still mode, forced colours): 0 pixels change in still mode. "Pause animations" button on every page; reduced-motion preference honoured. |
| 13.9 | AA | C | C | C | C | C | C | C | C | C | **C** | Portrait 390x844 and landscape 844x390 checks. No orientation lock. |
| 13.10 | A | C | NA | NA | NA | C | NA | NA | NA | NA | **C** | keyboard.mjs Tab walk 1440/390/forced colours + 12 keyboard scenario tests. Swipe on the roster and drag-to-scroll rows have buttons and keys as simple alternatives. |
| 13.11 | A | C | C | C | C | C | C | C | C | C | **C** | Code review. Actions run on click (up event). The 3D keyboard reacts on press: keyboard emulation, an essential case. |
| 13.12 | A | NA | NA | NA | NA | NA | NA | NA | NA | NA | **NA** | Code review. No motion-based function. |
