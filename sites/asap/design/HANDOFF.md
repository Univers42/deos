# ASAP redesign: status and how to continue

No GitHub command-line tool or token was available on the machine, so this file stands in for the issue. Paste it into a new issue on Univers42/deos if you want it tracked there.

Status of the ASAP site redesign at the end of the session of 1–2 December 2026, so the work can be picked up from any machine.

## Where things are
- Design record and concept site: this repository, `sites/asap/design/`. Concept site: `concepts/site/` — home `index.html` plus six inner pages (serve `concepts/` with any static server, open `/site/`). Rebuild header, footer and inner pages with `node build.mjs` from `concepts/site/`.
- App code: `Univers42/prismatica`, branch `asap/redesign`. The concept has **not** been ported into the Astro app yet.
- Method and tools for 3D work: `docs/IMMERSIVE_3D_PLAYBOOK.md`, `tools/immersive/` (Dockerfile for Blender/ffmpeg/ImageMagick/glTF-Transform, and four measuring scripts).

## Done
- Scroll-driven opening ("the journey"): an eye opens, the camera goes through the pupil into a particle cloud, follows the through-line, passes the tools and the hosting place, reaches the measured-speed chapter and ends on the ASAP mark. React Three Fiber + three.js r170 + GLSL, mark exported from Blender (`assets/src/journey_assets.py`). Source: `concepts/journey-src/`, build with `npm install && npx vite build`.
- Fallback without WebGL, with reduced motion or with `?static`: same chapters as stacked sections with still pictures.
- Frame governor (resolution, bloom, particle density), software-renderer path, shader warm-up, debug switches (`?fps`, `?p=`, `?s=`, `?q=`, `?prof`, `?soft`).
- 3D keyboard, 3D guide character, product footage of the real app (demo data only).

## Not finished or not verified
- **Speed on machines without a graphics card.** The school machine used has no GPU driver (no `/dev/dri`, browser draws with llvmpipe). Measured in headless Firefox at 1920×1080 and half resolution: picture alone 6–13 ms in most chapters, 25 ms in the eye chapter. After the owner asked for a sharper picture, the software path draws at full resolution (floor 0.8), so it is slower than that; not re-measured. The under-20 ms target is unverified on a real graphics card: check with `?fps` on one.
- The guide character and keyboard canvases cost a lot on software rendering even when idle: page top 74.8 ms per frame with them, 16.9 ms without. They should stop drawing when off screen or idle.
- Visual tuning still open: strength of the speed streaks, the mark made of particles, copy sitting over the particle mark in the line chapter. Checked in headless Firefox at 1440×900 and 390×844 after the last change: all chapters draw, no console errors.
- The guide character now draws every second frame on machines without a graphics card; the gain was not measured.
- Brand film: 155 of 480 frames rendered, frames are not in git (230 MB, were on the school machine only). Start again from `sites/asap/design/assets`:
  `docker run --rm -v $PWD:/w asap-tools:1 nice -n 19 blender -b -t 12 -P /w/src/infra_scene.py -- --variant glass --ad --anim 0:479 --out /w/renders/film/ad --samples 48 --res 1280x800`
  then from `sites/asap/design`: `docker run --rm -v "$PWD":/d -w /d/assets asap-tools:1 sh src/ad_encode.sh 20`
- `concepts/shots` and the gallery tile text were not refreshed after the journey went in.

## Next steps
1. Check the journey on a machine with a graphics card; tune the look.
2. Design tokens into the Astro app, then the English homepage and the Access page, then Spanish and French, then the remaining pages.
3. Open choices for the owner: logo direction, which concept is the one to build.

## Housekeeping
- A password for the development account was pasted in a chat during the session. It is stored nowhere in the repositories; change it.
- In the development account: delete the test pages "Untitled (2)", "(3)", "(4)" and the shapes on the "Launch plan" whiteboard.
- Domain and contact inbox on the concept page are placeholders.

## Night canvas (2026-12-02, after the Raycast study)

- `concepts/site/night.css` is loaded last and turns the whole page into one dark canvas: token overrides, floating pill navigation, glass panes, product window with glow. Remove the `<link>` in `index.html` to get the earlier light lower page back.
- Study and measured values: `references/raycast.md`, `references/raycast/census.json`.
- Checked in Firefox at 1440×900 and 390×844 (journey mode and `?static`): no console errors.
- Not checked: Safari/Chrome, infra table legibility over the glass image, frame time on a real GPU.
- Efficiency on the software path (`html.soft`): blur and glows are off, `agent3d` is throttled to ~40 fps. Not re-measured after night.css.

### Later the same night

- Chrome (system `google-chrome`, software GL) checked by wheel-scrolling the whole page at 1440×900. Fixed: hard cut at the journey exit, now a 34vh fade into the page ground.
- Extension tiles carry the tools' own single-colour marks (Simple Icons, inlined SVG paths) instead of two-letter chips. Marks are trademarks of their owners; the note under the grid says so. No mark found for MCP: still a letter chip. Own features (Agents, Whiteboard, Messaging, Automations, machines, video, mail) still letter chips: need ASAP-drawn icons.
- Trust columns are now three panes with a check mark. Content unchanged: still no certifications, customers or audits to show, so none are claimed.
- Not done: logos/branding inside the videos (request was unclear: ASAP mark on posters, or tool marks), ASAP wordmark redraw.
- Access chapter: the lone 3D "A" is replaced by the word ASAP (`journey-src/src/Ends.jsx`, `Mark`). Four extruded letters (helvetiker bold outlines from three.js examples, subset in `src/asap-letters.json`) stand on a glowing underline, are lit from below by a cobalt lamp, drop in on arrival and hop one after the other with squash and stretch every 3.4 s. Checked in Firefox: stills at 1440×900 and one frame caught mid-hop (first A in the air, S squashed on landing). `journey/still-mark.jpg` (no-WebGL fallback) regenerated with the word. The line ends slightly below the underline. Reduced motion: the whole journey does not run, so the hop does not either. A fan of light shafts behind the word (shader plane, additive) is cut by the letters; real cast shadows are not built.
- Own-feature extension tiles (Agents, Whiteboard, Messaging, Automations, machines, HTTP, MCP, contacts, video, mail) now have drawn line icons.
- Keyboard section: only one keyboard is ever shown (the flat one stays hidden until the 3D one starts or gives up; 12 s safety). New `concepts/site/palette.js`: Ctrl/⌘ K or `/` opens a command bar anywhere on the page; arrows, Enter, Esc. Its 12 commands all act on this page (jump to a section, focus the email field, focus the shortcut keyboard, filter extensions). Button in the nav and in the section. Tested in system Chrome at 1440×900 by keyboard only: open, filter, run, hand-over to the keyboard demo, no page errors. Not tested: Firefox, Safari, phone (nav button hidden under 900 px; no touch entry point besides the section button), screen reader. Ideas not built: recent/suggested commands, running product shortcuts from the bar, web search (not in the product yet, so not shown).
- Keyboard swap, real cause: on a machine without a graphics card `keyboard3d.js` started, then its own frame-time probe (>40 ms) handed back the flat keyboard a few seconds later. Now, on software GL, the 3D keyboard is kept (probe skipped), drawn at pixel ratio 0.85 and put to sleep when still. On a graphics card the probe still applies. Checked in system Chrome and Firefox: the same 3D keyboard from 1 s to 14 s after load. Its frame time on software GL was not measured after this change. Empty band under the keyboard inside the canvas (about 150 px) is still there.
- Mascot redrawn (`concepts/site/agent3d.js`): no longer two eyeballs on a bar. Now a small robot of our own design: rounded head (superellipsoid, reshaped per agent), dark glass visor, two lit eyes that blink and follow the pointer, a smile, antenna with a light (folds away when an agent carries something), ear pods, two floating hands (the right one lifts on click). Shells: guide pearl white, architect gunmetal and squarer, writer pale blue, analyst cobalt. Checked in Firefox, docked size, all four forms, no errors. Not checked: large hero size, Chrome, phone, the moves in motion. On software GL it is drawn at low resolution, so it looks soft at 92 px.
- Cache: every page loads its CSS and scripts with `?v=MMDDHHMM`. Browsers kept an old `agent3d.js` (module cache) even after a hard reload. The stamp is now written by `node build.mjs` (see "Header, panels and inner pages" below): run it after any change to a script or stylesheet. A real build should hash file names instead.

## Robot agents, second pass (2026-12-02)

Asked for: cute robots, professional enough to stand for the workspace agents, in the spirit of the old Prismatica mascot.

- Studied the old mascot (prismatica `src/scripts/mascot-svg.ts`, live site): a pair of round glasses with big pupils and
  shine, brows, cheeks, a mouth that changes with mood. Those traits are what made it cute.
- `concepts/site/agent3d.js` redrawn around them: rounded head, two round lenses with rim and dark glass, lit iris, big
  pupil with two shines, brows, pink cheeks, smile; small body with neck and chest badge, ear pods, antenna, floating hands.
- On click or shortcut: eyes close into arcs, mouth opens, right hand waves, cheeks brighten.
- Four agents, same body: Guide white, Architect graphite and squarer, Writer lilac, Analyst cobalt. Each keeps its tool.
- The robot now draws in its own small square canvas that follows it (was a full-screen canvas). Sharp at corner size
  without a graphics card, and far fewer pixels per frame. Corner size raised to 118 px (76 px on phones).
- Checked: Firefox and system Chrome at 1440 px, all four agents, idle and happy. No console errors.
- Not checked: phone width, reduced motion, frame time, real GPU. Brows are faint on the dark-rimmed forms.

Third pass, same night (asked: a little smaller, more detail, still minimal):
- Corner size 118 → 98 px (68 px on phones).
- Added: glint on each lens, lighter lower crescent and dark edge in the iris, visible brows, status light on the forehead,
  seam and hover base with a lit ring under the torso, cuffs on the hands.
- Architect and Analyst no longer spin on click, so their happy face is seen.
- Checked in Firefox and system Chrome at 1440 px, no console errors. Phone width and reduced motion still not checked.

## Agent team, moves and manners (2026-12-02)

Asked for: more special moves, friendlier and more professional robots that visibly want to help, and the whole team shown.

- New section `#agents` ("A small team, built in.") between the card carousel and Extensions: four cards (Architect,
  Writer, Analyst as Available; Guide marked "On this page only / Illustration"). Copy only repeats claims already on the page.
- Card portraits are drawn at load by `agent3d.js` into `img[data-portrait]`; without WebGL the cards show text only.
- Hover, focus or click a card: the corner robot becomes that agent. Command bar has "Go to Agents".
- Three moves per agent, played in turn on click (wave, cheer turn, look around and point; tables come apart and restack;
  lines rewritten; chart regrown and ring spun; and so on).
- Manners: waves on arrival, head leads and torso stays level, glances / tilts / small hops while waiting, eyes widen and
  hands come forward when the pointer is close, points at its speech chip when it speaks, one tip after 18 s idle
  ("Press Ctrl K"), speaks when the command bar opens, dozes after 40 s and wakes with a start, cheers on form submit.
- Checked: Firefox and system Chrome at 1440 px, Chrome at 390 px; no console errors.
- Not checked: reduced motion, sleep and idle tip (timed states), form-submit cheer, screen reader, frame time, real GPU.

## Agent roster, eight robots (2026-12-02)

The `#agents` section now shows eight robots, each with a speciality, a temper and a status.

- Built-in agents, **Available**: Assistant (general), Architect (database), Writer (docs), Analyst (analysis), Guide. Source: `notes/product-tour-2026-12-01.md`.
- Features drawn as robots, **Available**: Apprentice (imported `SKILL.md` skills), Keeper (memory kept only after approval). The note under the grid says these are features, not separate agents.
- **Planned**: Courier (acting across external systems such as Slack and Teams). Drawn asleep; its line says "Not built yet".
- `agent3d.js`: four new `FORMS`, four new accessories, moves per form, and a `MOOD` table that poses each portrait (eyes, brows, mouth, head roll, hands, cheeks).
- Phones show the roster in two columns.

Checked: Firefox 1440 px and 390 px (two columns), Chrome 1440 px; eight portraits render, no page errors, no horizontal overflow; hover turns the corner robot into the four new forms.
Not checked: reduced motion, screen reader, real GPU, click moves of the new forms.

## Agent roster as a stage and a rail (2026-12-02)

The grid of cards is replaced, when scripts run, by a pattern that holds any number of robots. New file `concepts/site/roster.js`; styles at the end of `night.css`.

- **Stage**: one large robot with role, name, temper, status, what it does, "Show a move", previous / next, and a position counter. Changing robot slides the portrait, staggers the text and eases the stage tint to the robot's colour.
- **Rail**: a horizontally scrolling row of small avatars with a sliding selection frame, edge fades, paddle buttons, neighbour magnification on hover. Arrow keys, Home and End walk it; swiping the stage also steps.
- **Filters and search**: chips with live counts (All, Agents, Skills and memory, Planned) and a search field over name, role and description; an empty state offers "Show all".
- **Data**: the `<ul class="bots">` in `index.html` stays the single source. Add an `<li>` with `data-form`, `data-group`, `data-tint` and the roster picks it up. Without scripts the list is still the earlier grid of cards.
- **Scale test**: `?robots=100` repeats the real cards up to that number, for layout testing only. It is never on by default and the copies are not real agents.
- Add `roster.js` to the cache-stamp `sed` list.

Checked: Firefox 1440 px and 390 px, Chrome 1440 px with `?robots=100`; click, arrow key, filter, search, empty state; no page errors, no horizontal overflow.
Not checked: reduced motion, screen reader, touch swipe on a real phone, Safari, hover magnification by eye, frame rate with 100 on a real GPU (100 portraits are rendered at load, which is slow on software rendering; a real roster of that size should render portraits lazily).

## Live robot on the roster stage (2026-12-02)

While the roster stage is in view the 3D robot leaves the corner, stands on the stage as the chosen agent and plays its moves in turn (about every 3.6 s), with a caption naming each move ("Restacking the tables"). Scroll away and it flies back to the corner. Tap the stage or "Show a move" for the next move. The still portrait remains for reduced motion and when WebGL is missing.

- `agent3d.js`: `stage` is now `.rs-art`; `DOING` holds the captions; `move(true)` is the automatic play; an `asap:move` event carries the caption to `roster.js`.
- Checked: Firefox and Chrome 1440 px, Firefox 390 px; captions and forms change with the selection; no page errors.
- Not checked: smoothness by eye (no GPU here), reduced motion, the flight between corner and stage on a real phone.

## Grab-and-slide rails, and a keyboard worth trying (2026-12-02)

**Rails.** "Get to know ASAP" (`#rail`) and the robot rail (`.bots`) can be grabbed with the mouse and thrown, with momentum; a drag does not fire a click. Touch keeps native scrolling. Code: top of the rail block in `site.js`; `.grab` styles in `night.css`.

**Keyboard.** The complaint was that a visitor had no reason to try it. Three changes:
- A small ASAP window above the keyboard (`.kscreen`, marked "Illustration") shows what each shortcut does: search and palette overlays, side bar hide/show, pane split and focus, new page, conversations, settings. Esc closes an overlay.
- No click needed first: with the mouse over the keyboard, real shortcuts go to it; they return to the page when the pointer leaves.
- Keys are clickable. A lit key runs its shortcut; Ctrl, Alt or Shift stay held for the next key (`keyboard3d.js` sends `asap:key`, `keys.js` handles it).
- The keyboard sits closer under the window so both fit one screen.

Checked: Firefox and Chrome 1440 px: key click, modifier hold, hover then real Ctrl+\, pointer leave releases focus, rail drag; no page errors.
Not checked: Mac modifier (Cmd), phone layout of the small window, reduced motion, screen reader, browsers that reserve a shortcut (Ctrl+N, Ctrl+P may still be taken by the browser).

## Extensions as a marketplace (2 Dec 2026)

The extension wall of 27 full cards is replaced by a marketplace, built by `concepts/site/ext.js`.

- **Data source:** the plain `<ul class="store">` in `index.html`. Each `<li>` carries `data-st` (ok, dev, plan) and `data-cat` (data, built, google, work). To add an extension, add one `<li>`; nothing else changes. Without script the list still shows as before.
- **Browse view:** one shelf per category, each a row that slides by drag, touch or arrow buttons, with "See all N".
- **Grid view:** opens when a category is chosen or text is typed. 24 tiles per page, "Show more" for the rest.
- **Tiles:** icon, name and status only. The description moved to a detail sheet (native `<dialog>`, bottom sheet on phones) with the status explained in words, related extensions, and Previous / Next (also left and right arrow keys).
- **Filters:** category chips and status chips, both with live counts, plus search over name, description, category and status. An empty result shows a "Clear filters" button.
- **Keyboard:** arrows, Home and End walk the tiles; Escape clears the search or closes the sheet; focus returns to the tile that opened it.
- **Scale check:** `?ext=300` repeats the real entries for layout testing only. Checked at 27 and 300 in Chrome (1440 and 390 px) and at 120 in Firefox, no script errors.
- **Honesty:** no ratings, install counts or "install" buttons, since none exist. Status wording is fixed in the `ST` table in `ext.js`.
- **Removed:** the old status filter bar in the HTML and the clamp-to-12 code in `site.js`.
- **Not checked:** screen reader, Safari, a real phone, reduced motion by eye.

## Header, panels and inner pages (2 Dec 2026)

Asked for: a professional header that leads to other pages, with one big panel per item, saying a lot without inventing anything; and everything usable on phones.

**What exists now**
- A header with six items: Product, Platform, Agents, Extensions, Developers, Company. On wide screens (1021 px and up) each opens a full-width panel: one large link, two columns of links, one picture card. Opens on hover, on the small disclosure button, or with Arrow Down; Arrow Left/Right move between items; Escape closes and returns focus.
- Six inner pages, one per item: `product.html`, `platform.html`, `agents.html`, `extensions.html`, `developers.html`, `company.html`. Every panel link lands on a real section of a real page.
- A footer site map (`#sitemap`) on every page, generated from the same list as the panels.
- Phones and tablets (1020 px and under): the menu button opens a full-screen sheet built by `nav.js` from the panels themselves, so the two menus cannot drift apart. One section open at a time; the current page's section starts open. Without script the button jumps to the footer site map.
- The command bar (Ctrl/⌘ K or `/`) works on every page and lists the other pages and the sections of the current one.
- Extension links in the header open the marketplace already filtered: `extensions.html?cat=data|built|google|work` and `?st=ok|dev|plan`.

**How it is built**
- `concepts/site/build.mjs` is the single source. Its `NAV` structure defines the header, the panels and the footer. Run `node build.mjs` from `concepts/site/` after any change. It writes the six inner pages, rewrites the header and footer of `index.html` in place (between the `chrome:header` and `chrome:footer` comments) and stamps `?v=MMDDHHMM` on every local stylesheet and script.
- Page bodies live in `concepts/site/_src/<page>.html`. The first line is `<!-- title: … | description: … -->`. Tokens: `{{store}}` (the extension list, copied from `index.html`) and `{{n.total}}`, `{{n.ok}}`, `{{n.dev}}`, `{{n.plan}}`, `{{n.data}}`, `{{n.built}}`, `{{n.google}}`, `{{n.work}}` (counted from that list, so the numbers cannot go stale).
- **Do not edit the six generated `.html` files by hand**; edit `_src/` or `build.mjs` and rebuild. `index.html` is edited by hand except for its header and footer.
- Files: `nav.css` + `nav.js` (header, panels, phone sheet), `pages.css` + `page.js` (inner pages: reveal, section chips, video dialog), `touch.css` (loaded last everywhere).
- Class names already taken by the home page styles: `.sub`, `.tag`, `.method`, `.more`, `.rail`, `.stats`, `.log`, `.cap`, `.head`. A clash squeezed every inner page into a 590 px column once (body class `sub`); the body class is now `inner-page`. Check before naming a new class.

**Touch standard** (`touch.css`)
At 1020 px and under, or on any coarse pointer, every control is at least 44 × 44 px and text fields use 16 px type (iOS zooms the page on smaller fields). New controls must be added to that file if they fall short.

**Where the content comes from**
Only from `reports/capability-verification.md`, the public documentation and public source, and what was seen in the running product. Status labels are the same four as on the home page. Numbers on the Developers page: 145 documentation pages in 12 sections (counted 2 Dec 2026); test counts 326 / 229 / 140 are read from public code at versions of 23 and 28 Nov 2026 and were **not run by us**; the conformance battery (76 checks, 0 failures) was run by us. No pricing, customers, certifications, desktop apps or enterprise features are claimed. Legal links point to the pages published under the product's earlier name. Press address and final domain are placeholders.

**Checked** (Chrome and Firefox, same 37 interaction checks pass in both)
- All seven pages at 1440, 390 and 360 px (Chrome) and 1440 and 390 px (Firefox): no script errors, no horizontal overflow, no control under 44 px at phone width.
- Panels: hover, keyboard path, link lands on its section, current page marked. Phone sheet: opens full screen, scroll lock, one section at a time, link navigation, focus returns to the menu button. No-script fallback to the site map.
- Deep links into the marketplace; command bar on inner pages; video dialog.
- Reveal on scroll: after a jump to an anchor or to the bottom, no block stays hidden (`page.js` uses a scroll sweep, not an observer, for this reason).
- By eye: sheets of product, platform, developers and company at 1440 px; product, platform, developers and extensions at 390 px; home page top, menu sheet and footer at 390 px.

**Not checked**
Safari and iOS, a real phone (all phone checks are an emulated viewport), a screen reader, reduced motion by eye, agents and company pages at 390 px by eye after the last layout fix (metrics only).

**The app itself on phones**
The product already has a phone layout (compact top bar, bottom tabs, stacked pages, account sheet). It was looked at read-only at 390 × 844; findings and what is still rough are in `notes/app-on-phones-2026-12-02.md`. The site keeps "On a phone" as *In development*. The app code was not changed: it lives in its own repository, which was not part of this work.

**Open**
- "Sign in" in the header points to the early-access form (`#cta`); there is no sign-in address to publish yet.
- The inner pages are concept pages like the home page: not yet ported into the Astro app.

## Accessibility pass, RGAA 4.1.2 / WCAG 2.1 AA (2 Dec 2026)

Status shown on the site: **"Accessibility: not compliant (audit in progress)"** in every footer, linking to
`accessibility.html`. That is the legal label until a full 106-criterion grid with screen-reader tests is done;
switch `A11Y_STATUS` in `build.mjs` only from a computed rate (≥ 50 % = partially compliant).

Measured on 2 Dec 2026, 9 pages (index, product, platform, agents, extensions, developers, company,
accessibility, sitemap):

- axe-core 4.14, HTML_CodeSniffer 2.5.1, IBM Equal Access 4.0.34, Nu validator 26.11.17: 0 issues, Chrome 1440,
  Chrome 390, Firefox 1440 (`tools/a11y/audit.mjs`). IBM once flagged hero text mid-animation; 0 on rerun.
- Lighthouse 13.6.0 accessibility: 100 on every page, phone and desktop.
- Pixel contrast (`contrast.mjs`, still mode): 0 failures at 1440, 390 and 320 px.
- Keyboard: Tab walk reaches every control, no trap; 12 of 12 keyboard-only scenarios pass (`tools/a11y/tests/`).
- Reflow 320 px, 200 % zoom, text spacing: no page scroll, nothing newly clipped (index, product checked with `modes.mjs`).

What changed: `a11y.css` (loaded last, each block names its criterion), still mode (`html.still`, header
"Pause animations" button, also stops smooth scrolling), visible form labels and announced errors, ARIA tabs and
command bar, `player.js` (video dialog named after the video, text-description track, audio-description toggle),
transcripts and audio-described MP4s for all 8 videos (`motion/media/text/`, `*-ad.mp4`, rendered with
`tools/a11y/tts`), site map page, footer headings, no `b/i/u`, no empty headings/buttons, contrast fixes,
`scroll-padding` so focus never lands under the header or the docked agent, 320 px header fix.

Final runs (2 Dec 2026, 04:30-04:40, all 9 pages):

- Keyboard walk (`keyboard.mjs`): every tabbable control reached, 0 traps, 0 missing focus ring at 1440, at 390 and in
  forced colours. Left for review: on index at 390 the shortcut board is half under its own live meter, and the
  agent button sits under its own drawing (both expected); in forced colours the "Read how we test" focus ring
  measures 2.3:1 against the glass button.
- Display modes (`modes.mjs`): no page scroll at 320 px or 200 % zoom, text spacing cuts nothing, CSS-only text 0
  (architecture layer names moved from ::before into the HTML).
- Motion: in still mode **0 pixels change** in 2 s on every page (three places each). The docked agent now stops
  drawing 2.5 s after the last scroll/pointer/key. With motion allowed, only index moves.
- Fixed in this last pass: skip link above the floating header on phones, focus ring on the statement table's
  scroll box, forced-colours borders on icon buttons, 320 px header (call to action moves into the menu sheet).

Those three open items were closed in the second pass below.

### Second pass and RGAA grid (2 Dec 2026, morning)

Grid: `reports/rgaa-audit-2026-12-02.md` and `.csv` (106 criteria × 9 pages, evidence per criterion).
**74 C, 0 NC, 29 NA, 3 owed (AT): 4.13, 7.1, 7.5**, which can only be confirmed with a screen reader.
The footer status stays "not compliant (audit in progress)": no rate until NVDA/JAWS + Firefox or VoiceOver +
Safari has been run. If those pass, the rate is 100 % and `A11Y_STATUS` can say "fully compliant"; any failure
gives "partially compliant" (≥ 50 %).

New tools (deos `tools/a11y/` and the harness, identical copies):
- `contrast.mjs --states 1` measures what a visitor opens (menus, tabs, dialogs, players, form errors and
  confirmations, details, Ctrl+K) and placeholders. It found fails that the page at rest hid.
- `nontext.mjs` (RGAA 3.3): icon-only controls and form field edges on rendered pixels.
- `inventory.mjs`: per-page dump for the manual review (alternatives, link names, headings, fields…).
- `audit.mjs` also collects Chrome DevTools Issues.

Fixed in this pass: command bar hints, key legend and placeholder (3.6:1) and a visible "Go to" label; search
placeholders (4.05:1); extension sheet category line (4.4:1); search and email field edges (1.1:1 → 4:1);
forced colours (decorative photo behind text removed, edge tiles); motion-on contrast (backing plates for the
chapter label and the phone keyboard hint); arrows in link names; empty `<li>` highlight (8.9, Asqatasun);
`<small>` units; extension sheet heading h3 → h2; the keyboard demo no longer takes focus on hover after keyboard
use; `name` on three fields (Chrome Issues).

Final runs (2 Dec 2026, 10:00-12:55, all 9 pages, Chrome 149 unless stated):
- axe / HTML_CodeSniffer / IBM / Nu / JS errors / Chrome Issues: 0 at 1440 and 390, and in Firefox 1440.
- Contrast: 0 at 1440, 390 and 320 (still), 0 at 1440 with motion, 0 in opened states at 1440 and 390
  (138 and 93 states: the six header menus, the phone menu, tabs, dialogs, players, details, form messages, Ctrl+K).
- Non-text contrast: 0 at 1440 and 390 (disabled "scroll back" buttons exempt).
- Keyboard walk: everything reached, 0 traps, 0 missing or low focus at 1440, 390 and in forced colours. Known,
  checked: the agent button under its own drawing and the shortcut board under its live meter keep a visible
  ring (8.3:1); the roster art swipe has button and arrow-key equivalents.
- Modes: reflow 320, zoom 200 %, text spacing, forced dark/light, no CSS-only text; still mode 0 px change.
  Also 320×256, 1280×256 and 844×390: no horizontal scroll, fixed bars under 30 % of the height.
- Lighthouse 13.6.0: 100 on every page, phone and desktop. Asqatasun 6.0.0-rc.6 (audit 4, after the last
  changes): 0 failed on every page.
- Keyboard scenario tests (`node --test "tools/a11y/tests/*.test.mjs"`): 12 of 12 pass.

Still open:
1. Screen-reader tests (NVDA + Firefox, JAWS, VoiceOver macOS/iOS, TalkBack): criteria 4.13, 7.1, 7.5.
2. The accessibility contact address on the statement page (placeholder today).
3. Video descriptions reviewed by people who use them.
4. Optional: a light theme (forced colours light and dark are tested; no light design exists).

Harness: github.com/Univers42/agent_qa_accessibility (skill, agent, rules, hooks, MCP config, tools, templates).

## GDPR, cookies and legal notice (2 Dec 2026, afternoon)

Audit and fixes with the new harness github.com/Univers42/agent_qa_gdpr (copy of its tools in `tools/gdpr/`).
Report and 57-item grid: `reports/gdpr-audit-2026-12-02.md` and `.csv`.

- Status: **not conforming yet, 0 failing item, 23 owed** (17 C, 17 NA). Everything owed is a fact or a document
  only the publisher or the host can give; the pages show each one as a visible `[To be confirmed: …]`.
- Measured before and after (`consent.mjs`, `forms.mjs`, `notice.mjs`, EDPS Website Evidence Collector 5.0.0,
  gitleaks, osv-scanner, Semgrep privacy rules): no cookie, no storage before the visitor presses a button, no
  third-party request, on all 11 pages.
- New pages `privacy.html` and `legal.html` (from `_src/`), linked from the Company menu, every footer and the site
  map. A short notice under both email forms. The company legal section points to them.
- Accessibility kept: the five pages touched were measured again with the full a11y tool set (0 everywhere,
  Lighthouse 100, Asqatasun 0 failed); the RGAA grid and the statement now cover eleven pages. `nontext.mjs`
  was fixed (a covered field was measured on its cover); same fix pushed to agent_qa_accessibility.

Owed before the site goes live: legal identity of the publisher (name, form, capital, office, RCS/RNE, SIREN, VAT,
phone, director of publication), privacy contact address, DPO decision, retention periods (proposals on the page),
host and email provider with contracts and transfer safeguards, HTTPS and headers on the real host (then re-run
`headers.mjs`, `testssl.sh`, `zap.sh`), record of processing, DPIA screening, request and breach procedures.

## UI sources: data path, measured numbers, call to action (2 Dec 2026, evening)

Asked for: add the ten UI libraries (Libraries.dev, shadcn/ui, 21st.dev, Animate UI, Magic UI, Aceternity UI, React
Bits, Motion Primitives, Cult UI, affectUI) to DEOS, and use them on the site. The harness side is the `/ui-sources`
skill, the vendored `libraries-dev` skill and the `magicui`, `affectui` and `21st` MCP servers (see
`TOOLING_GUIDE.md`). On this site:

- **Platform, data engines:** a figure that draws the path a read or a write takes, from the seven engines through the
  ASAP data layer to the workspace. Lines and pulses come from `fx.js`; the tiles come from the extension list
  through `{{flow}}` in `build.mjs`, so the figure and the marketplace cannot drift. The caption says which engines
  are in the product's own source switch today (PostgreSQL and MongoDB) and which are proven only in the data layer.
- **Platform, measured speed:** the three measured numbers count up once when they come into view. Screen readers
  read the final value at all times.
- **Every inner page with the closing band:** "Request access" has a soft inner glow that breathes three times when it
  first comes on screen, then rests. Libraries.dev's own rule puts this effect on a call-to-action button.
- Sources, licences and the changes from upstream: `TECHNICAL_SPEC.md`, "Third-party code". Rule followed: at most
  two registry effects per page. Platform has two; the other pages have one.

**Checked** (system Chromium 1440×900 and 390×844, and in still mode)
- No page errors and no horizontal overflow.
- No request leaves the site, and nothing is stored: `agent_qa_gdpr` `consent.mjs` on 6 pages reports 0 stored, 0 third party, 0 trackers.
- With reduced motion or "Pause animations", the lines are drawn still, the numbers stay as written and the button has no glow.
- Accessibility: axe, HTML_CodeSniffer, IBM Equal Access, the Nu validator and Chrome Issues all report 0 on 6 pages at 1440 and on Platform and Product at 390.
- Contrast: 0 failures, measured both still and animated. The label of the glowing button measures 6.6:1 at full glow.
- Keyboard: every control reached on Platform and Product, no trap.
- Lighthouse accessibility: 100 on mobile and desktop.

**Not checked:** Safari, Firefox (this round), a real phone, a screen reader, and frame time on the software renderer while the data path runs.

## Sign-in page (2 Dec 2026, night)

Asked for: a full sign-in portal with Google, GitHub and a good email form, designed here, then the same design on the
working portal of the app (Prismatica, branch `asap/redesign`).

- **`signin.html`** (from `_src/signin.html`, `auth.css`, `auth.js`; both files load on this page only). "Sign in" in
  the header goes there. One card, five steps:
  - **Start:** "Sign in" / "Create account" switch; "Continue with Google" and "Continue with GitHub"; or email and
    password, with a show-password button, "Forgot your password?", and on create: name, a strength meter, terms
    (required) and product news (optional, unticked).
  - **Code:** the 6-digit code from the email, as one real field over six drawn boxes; checked at the sixth digit or
    with "Verify the code"; resend after 30 s; five wrong codes end the attempt, as in the gateway.
  - **Approve:** a new browser waits for the person to approve the sign-in from the email.
  - **Forgot** and **Sent** (reset link, or "Confirm your address" after creating an account).
- These steps match what the app's auth gateway does today: Google and GitHub OAuth (shown only when the server has
  them on), email and password, a 6-digit login code valid 10 minutes with a 30 s resend gap, approval of a new
  sign-in by email, email confirmation and password reset. Passkeys, Microsoft, Apple and company SSO are not offered:
  the account service (grobase) has none of them.
- **This page is a design preview.** It sends nothing and stores nothing; a note at the top says so, and every
  button walks to the next screen. In the preview the code `000000` shows the error state. Review links:
  `signin.html?mode=create`, `?step=code`, `?step=approve`, `?step=forgot`, `?step=sent`.
- Sources and licences: `TECHNICAL_SPEC.md`, "Third-party code" (login-04 arrangement, affectUI otp-input, the
  thinking-orbs placement rule).

**Checked** (Chrome 1440×900 and 390×844)
- axe, HTML_CodeSniffer, IBM Equal Access, the Nu validator and Chrome Issues: 0 on the start step at both widths;
  axe, HTML_CodeSniffer and IBM: 0 on create, code, approve, forgot and sent.
  Two fixes came out of this: the email fields use `autocomplete="email"` (as the app portal does; HTML_CodeSniffer
  rejects `username` on `type="email"`), and the code form gained its submit button.
- Contrast with states: 245 texts measured, 0 failures. Non-text contrast: 0 failures. The field focus ring is the
  site ring (3 px solid); the earlier soft glow measured 1.95:1.
- Keyboard: 75 of 75 controls reached, no trap, every focus visible.
- Lighthouse accessibility: 100 on mobile and desktop. No page error, no horizontal overflow, no request leaves the site.

**Not checked:** a screen reader, Firefox and Safari, a real phone, and password managers' autofill.

## Sign-in page, second design (2 Dec 2026, late night)

The first design was judged cheap. Asked for: Apple-grade interface, good transitions, and a background animation that
makes the page stand out. Same steps, same wording, same hooks; the look and the motion changed.

- **Background (`auth-sky.js`, our own code).** One silk ribbon of 56 fine lines crosses behind the card, dips under
  the story and rises to the right edge; it twists slowly, a point of light travels along it, and it bends a little
  towards the mouse. Canvas 2D, pixel ratio capped at 1.5, fewer lines if a frame takes more than 9 ms. It stops when
  the tab is hidden, when it is off screen, and under "Pause animations" or reduced motion (one still frame is drawn).
  The ribbon is erased behind the story text, so no line runs under the words.
- **Card.** Frosted glass over the ribbon, a 1 px moving light on its edge, and a halo behind it that lights up blue
  while the page waits (signing in, checking the code, waiting for approval) and green when the code is verified.
- **Motion.** The card rises on arrival and the story follows line by line. "Sign in" / "Create account" is a sliding
  switch: the fields that stay move to their new place and the new ones fade in. A step change fades the old step
  out, morphs the card to its new height and brings the new step in from the side it comes from. Code boxes pop as
  digits arrive, wave while the code is checked, shake on a wrong code and merge into "Verified". The submit button
  shows three dots while busy. All of it is off under `html.still`.
- **One screen.** The whole sign-in (both providers, email, password, the button) now fits a 1440×900 screen and a
  390×844 phone without scrolling: the card went from 935 px to 801 px. The long "Design preview" note became a short
  chip in the card ("Design preview. Nothing here is sent.") and the full sentence sits under the story. The email
  example moved beside its label.
- Fixed on the way: the code field painted a dark block over the six boxes when it had keyboard focus; the "Create an
  account. More fields are shown." message is now spoken only, not shown.
- Sources: `TECHNICAL_SPEC.md`, "Third-party code" (Magic UI shine-border for the edge light; the background is ours).

**Checked again after the redesign** (Chrome 1440×900 and 390×844)
- axe, HTML_CodeSniffer, IBM Equal Access, the Nu validator and Chrome Issues: 0 on the start step at both widths;
  axe, HTML_CodeSniffer and IBM: 0 on create, code, approve, forgot and sent.
- Contrast with states: 251 texts measured at 1440, 77 at 390, 0 failures. Non-text contrast: 0 failures.
- Keyboard: 75 of 75 controls reached, no trap, every focus visible. Lighthouse accessibility: 100 and 100.
- No page error, no horizontal overflow, no request leaves the site.

**Not checked:** contrast is measured with the animation paused, not on moving frames; frame rate on a real graphics
card (the headless test machine caps at 30 frames a second); the frosted glass in Firefox and Safari; a screen reader;
a real phone; password managers' autofill.
