# verre — Sitemap
> Owner: ux-architect (played by claude, delegated by dlesieur, 2026-11-09) · Inputs: PROJECT_BRIEF, USER_PERSONAS, ART_DIRECTION, discovery stage 4 (#66, #81, #97).
> **Scope [recommendation]:** four pages and a 404, as a static site (`sites/verre/site/`, vanilla HTML/CSS/JS). Kitchen and booking are anchors on the List and Visit pages, not pages of their own: persona 1 reads three or four screens on a phone, and persona 2 needs one link to share.

| Page | URL (file) | Objective | Primary action | Launch? |
|---|---|---|---|---|
| Home | `/` (`site/index.html`) | Show the room and tonight's hours in 5 seconds; then the signature, the list, the kitchen, the shop | Book a table | yes |
| The list | `/list/` (`site/list/index.html`) | Let anyone read every wine and dish with prices before coming | Book a table (secondary: walk in) | yes |
| The kitchen | `/list/#kitchen` | The food, as part of the list | — | anchor |
| Visit | `/visit/` (`site/visit/index.html`) | Hours, address, how the counter and tables work, the booking request | Request the table | yes |
| Book a table | `/visit/#book` | The form, reachable from every "Book a table" | Request the table | anchor |
| Story | `/story/` (`site/story/index.html`) | The glazier's shop, the counter, how we pour, how the images were made | Book a table | yes |
| Not found | `/404.html` | Recover a broken link | Back to the list | yes |

## Navigation model (desktop / mobile)
- **Desktop (≥ 900 px):**
  - **Left:** the wordmark "VERRE", which links to `/`.
  - **Right:** The list · Visit · Story, then the **tonight status** ("Open tonight · 18:00–00:30" / "Open now · until 00:30" / "Closed tonight · back Tuesday 18:00"), then **Book a table** (pill button, primary).
  - `aria-current="page"` on the active item.
  - **Behaviour:** the header sits over the hero render, transparent. After the hero it becomes a sticky glass bar of 64 px (ART_DIRECTION, "one glass layer"). It never covers more than 8% of the viewport.
- **Mobile (< 900 px):**
  - **Bar:** the wordmark, the status reduced to a dot plus "Open" / "Closed", and a **Menu** text button (≥ 44 × 44 px, `aria-expanded`, `aria-controls`).
  - **The menu** opens a full-height sheet on `room-raised`: the three links at h2 size, the full status line, and Book a table as a full-width button.
  - **Closing:** on Escape, on a link and on Close. Focus is trapped while open and returns to the toggle.
  - **Persistent Book a table:** on Home and List only, a bottom bar appears after the hero (56 px, room-raised, one button). It is hidden while the menu is open and on Visit, where the form is the page.
- **Skip link:** "Skip to content" is the first tab stop, visible on focus.
- **The status is computed** in the browser from the sample hours in `Europe/Paris` time. Without JS, the header shows the static line "Tuesday to Saturday, 18:00–00:30".

## Footer contents
- The wordmark, with the line "Wine by the glass, from pale to dark."
- **Hours (sample):** Tuesday to Saturday, 18:00–00:30 · Kitchen 18:30–23:00 · Closed Sunday and Monday.
- **Address:** `[PLACEHOLDER: street address, Marseille; owner: client]` · `[PLACEHOLDER: phone number; owner: client]` · `bonsoir@verre.example` (a reserved `.example` domain; demo).
- **Links:** The list · Kitchen · Visit · Book a table · Story.
- **Disclosure (required, every page):** "VERRE is a fictional wine bar, made to demonstrate DEOS. The list, prices and hours are a sample, nothing can be booked, and every image is a Blender render or a computed graphic."
- © 2026 VERRE (demo).

## Assumptions & open questions
- **[assumption]** Sample hours: Tuesday to Saturday 18:00–00:30, kitchen 18:30–23:00. They drive the status line.
- **[open]** Street address, phone, nearest transport, group bookings over six: visible `[PLACEHOLDER: …]` until supplied.
- **[open]** A real booking platform. The demo form validates and then states that nothing was sent.
