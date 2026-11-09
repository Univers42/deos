# atelier-north — Sitemap
> Owner: ux-architect (played by claude, delegated by dlesieur, 2026-11-08) · Inputs: PROJECT_BRIEF, USER_PERSONAS, ART_DIRECTION.
> Scope: **[recommendation]** six routes on four templates, a static export. Approach and Studio are home-page sections with anchors, not separate pages. Persona 1 reads the studio in one evening, and persona 2 needs one link to share.

| Page | URL | Objective | Primary action | Launch? |
|---|---|---|---|---|
| Home | `/` | Prove "light as material" in 5 seconds, then show built craft, the method and the team | Start a project conversation | yes |
| Work index | `/work/` | Let a visitor scan every project by place, year and type | Open a project | yes |
| Project: Hald Pavilion | `/work/hald-pavilion/` | Show one building at its hours, with exact facts | Start a project conversation | yes |
| Project: Lysø Library | `/work/lyso-library/` | Same template, cultural programme | Start a project conversation | yes |
| Project: Saltholm Chapel | `/work/saltholm-chapel/` | Same template, sacred and interior light | Start a project conversation | yes |
| Contact | `/contact/` | Collect a specific enquiry: site location, programme, timeline | Send the enquiry | yes |
| Approach | `/#approach` | Method in quotable words, plus the sun diagram | — | section |
| Studio | `/#studio` | A small senior team, and who answers | — | section |

## Navigation model (desktop / mobile)
- **Desktop.** Wordmark "ATELIER NORTH" on the left, linking to `/`. On the right: Work · Approach · Studio · **Start a project** (text link with a 1 px underline, the primary action).
  - The header is not sticky over the hero. After 100svh it becomes a slim sticky bar (56 px) on paper. It never covers more than 8% of the viewport.
  - `aria-current="page"` on the active item.
- **Mobile (< 768 px).** Wordmark plus a "Menu" text button (≥ 44 × 44 px, `aria-expanded`, `aria-controls`).
  - The menu opens a full-height paper sheet with the four links set at h2 size.
  - It closes on Escape, on link activation and on the close button. Focus is trapped while it is open and returns to the toggle on close.
- **Skip link** "Skip to content" is the first tab stop and becomes visible on focus.

## Footer contents
- Wordmark, plus the line "Architecture for the hours you live in."
- Studio: "Aarhus, Denmark" · `studio@atelier-north.example` (a reserved `.example` domain; demo). No street address is shown (none exists: fictional studio).
- Links: Work · Approach · Studio · Contact.
- **Disclosure (required, every page):** "Atelier North is a fictional studio. Every building on this site is a rendered study made with DEOS."
- © 2026 Atelier North (demo).
