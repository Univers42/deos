# Brand film: "One line" (2 December 2026)

> Asked for: analyse what the app is for, compare the old and new websites, and define a video that advertises the
> project: the problem ASAP solves, the brand, and what it offers that others do not.
> Sources: the live product, visited in the Acme Operations demo workspace (dev deployment, signed in through the old
> site's portal); the old site `prismatica-eta.vercel.app`; the concept site `concepts/site/`; `PROJECT_BRIEF.md`,
> `USER_PERSONAS.md`, `notes/positioning-2026-12-01.md`, `notes/product-tour-2026-12-01.md`,
> `reports/capability-verification.md`.
> Built: a draft animatic (85 s, scratch voice, placeholder score) from real product footage and the site's 3D journey.
> Source in `concepts/film/`; renders are gitignored.

## 1. The idea behind the app, after using it

A company runs on many tools: mail, calendar, documents, a CRM, finance tables in SQL Server, stock in MongoDB, chat.
Each tool is good at its job. The trouble is the small actions **between** them. You check whether an invoice is paid,
move a meeting, update a client in three places, find the latest contract. Those actions cost the most time and
produce the most copies.

The product is an IDE-shaped workspace that opens those tools as panes, side by side. It has a command bar, split
panes, tabs, pages, database views, a whiteboard, channels, an assistant with built-in agents, permissions and paired
machines. Its data plane (Grobase) reads and writes **in the engine where the data already lives**: we saw an
invoices table load live from SQL Server, next to a menu in SQLite. Nothing was imported or copied.

The sharpest principle in the record is the **two-click rule**: *what takes two clicks happens in ASAP; deep,
specialised work stays in the specialist tool.* That is why ASAP is not "another app". It removes the friction
between apps, and it does not ask anyone to migrate.

## 2. Old site vs new site

| | Old: Prismatica (`prismatica-eta.vercel.app`) | New: ASAP concept (`concepts/site/`) |
|---|---|---|
| Name on screen | Prismatica; the app calls itself osionos ("Open osionos from Prismatica") | ASAP only; history kept off the site |
| Promise | "All your business apps, connected in one space": six built-in apps (page, database, board, calendar, mail, whiteboard) | "Do the everyday in ASAP. Built to think in milliseconds.": connects the apps a company **already** has |
| Who it speaks to | Two audiences at once, mixed: small teams wanting a Notion-like workspace, and developers wanting an open-source BaaS ("A backend stack you would have built — already built") | Two explicit paths: operations leaders (value → demo → pilot) and technical evaluators (architecture → docs → GitHub) |
| Product framing | Our apps replace yours; plus run our backend | Your tools keep their jobs; ASAP is the layer for the quick actions across them |
| Proof | Screens from the running app; a toy cluster of 55 services | Real screen recordings; status on every capability (Available / In development / Planned); measured speed with its method |
| Claims dropped | Pricing (€0 / €39), "Audited GDPR runbooks", "Unlimited everything", "Ten engines" | Only verified claims. Google connectors are marked *In development*; Slack and Teams are marked *Planned* |
| Look | Starfield and planet horizon, floating chips, mascot glasses, light "Swiss" theme | Night canvas, one cobalt line, glass eye → particle mark → tools → screens → measured runs → the word ASAP; robot agents; status chips |
| Main action | "Start free" (sign-up) | "Get early access" (a qualified request) |

**What changed in substance:** the old site sold a *product for teams*. The new one presents an *infrastructure
company* with a real product, and it shows what is ready apart from what is not. The film must carry the new
positioning, and it should borrow the honesty that makes the new site credible.

## 3. The brand, as the film must carry it

- **Problem we solve.** Digital fragmentation. Everyday work is scattered across tools that don't talk to each other.
  Data gets copied and goes stale, people switch tabs, and teams fear migrations and lock-in. Nobody controls what AI
  does with company data.
- **What we propose.** One place for the everyday, connected to the tools a company already runs. No migration, no
  replacement, under the company's control.
- **What is different (each rival owns one layer; ASAP connects the layers):**
  1. Not another app: a layer over the existing ones (Microsoft 365 and Google centralise into themselves; Notion and
     Odoo ask you to move in).
  2. Data stays in its engine: read and write in place across PostgreSQL, MySQL, SQLite, SQL Server, MongoDB and
     DynamoDB (Supabase is one engine; Zapier and Make copy data between tools).
  3. Agents that ask first: every write an agent proposes waits for a person's approval.
  4. Control down to a field: a role × resource matrix with field masks, and a live test of who can do what.
  5. Your hardware: paired machines and a self-hostable stack.
  6. Honesty as a feature: every claim carries its status, and every number carries its method.
- **Brand idea:** *Instead of businesses adapting to their software, their software environment adapts to their
  business.*
- **Visual code:** the through-line. The mark is an A crossed by one line with a node at each end. The film is built
  on that line, as the site is.
- **Voice:** short, plain, calm and exact. No "revolutionise", no "AI-powered". Status words are spoken aloud: "Measured,
  not promised."

## 4. The film: "One line"

**Logline.** A company's day is a storm of small actions. One line runs through them, and the storm becomes one
calm place.

**Why this concept.**
- It is the swap test. The line *is* the ASAP mark, and the closed eye of the site's 3D opening is a line too, so the
  whole film is one match cut. It would look wrong on a competitor's reel.
- It turns the brand's hardest rule into a scene. Status chips appear in the film itself, and one of them says
  *In development*. That one chip makes every *Available* chip believable to a CTO.
- It serves both paths in one cut: the story is for the operations leader, and the proof (engines, permissions,
  measured speed) is for the technical evaluator.

**Length 85 s · 16:9 · 25 fps.** Supers are burned in, because LinkedIn and event screens play muted.

| Time | Picture | Voice (scratch) | On screen |
|---|---|---|---|
| 0:00–0:14 | **The noise.** Window after window ("Inbox", "Q4 invoices.xlsx", "CRM · Accounts", "Chat · #ops"…), each with a small action ("Is invoice #13 paid?", "Update the client's address (3 places)"). More and more restless. | "Every day, a company is thousands of small actions. A reply. A date. An invoice to check. A record to update, in three places. Spread across tools that were never made to talk to each other." | Supers repeat the voice |
| 0:14–0:17 | **The line.** Everything stops and dims. One cobalt line draws across the frame. The windows slide onto it, become beads, and the beads gather into a short line on the right. | "ASAP runs one line through them." | Super |
| 0:17–0:31 | **Match cut** to the closed 3D eye, which is the same line. It opens; the camera dives through the pupil into a cloud that gathers into the ASAP mark. | "One place to find, read and act. Connected to your tools, not a copy of them." | Super |
| 0:31–0:38 | **Your tools** hang on the line: mail, calendar, documents, contacts, databases, your own computers. | "Your tools stay where they are. No migration. No replacement." | Status strip: Databases · Available — Your own computers · Available — Gmail · Calendar · Drive · Contacts · In development |
| 0:38–0:64 | **The product**, in real recordings in one window, with copy on the left and the line running behind. ① SQL Server and SQLite tables side by side, with the connection details. ② A page written next to the numbers. ③ The assistant: "Draft a follow-up plan for the five largest open invoices", and an approval card. ④ The permissions matrix. ⑤ The whiteboard and the calendar, split. | "Read and write your data where it already lives." · "Write the plan next to the numbers." · "Ask an agent. It proposes, you decide. Nothing is saved until a person approves." · "Decide who reaches what, down to a single field." · "A whiteboard, a calendar, your team. The everyday, in one place." | One status chip per shot; the calendar shot says **In development**; the approval card is labelled **Illustration** |
| 0:64–0:72 | **Speed**: the 25 measured runs as bars of light. | "And it is fast. Twelve point four milliseconds, from keystroke to results. Measured, not promised." | "12.4 ms" plus its method: median of 25 runs, one machine, demo workspace, 1 Dec 2026 |
| 0:72–0:77 | **Statement** on black, the line under it. | "Do the everyday in ASAP. Go deep in the tool built for it." | Same words |
| 0:77–0:85 | **The word ASAP** lands on the line and hops. | "ASAP. Early access is open." | "Early access is open" · [ASAP domain] |

**Sound.** The noise is a rising crowd of soft notification blips. When the line arrives they cut to a single swell.
Under the product a 96 BPM pulse runs with key clicks on the off-beat; it goes to double time under "twelve point four
milliseconds". A bell sounds when the word lands. The animatic uses a synthesized placeholder (`score.py`); the
final needs a licensed or commissioned track.

### Cutdowns and formats (from the same timeline)

| Cut | Length | Use | Content |
|---|---|---|---|
| Hero | 85 s | site "Watch the film", YouTube, LinkedIn post, pitch opener | everything |
| Social | 45 s | LinkedIn feed (most first visits come from there) | noise (8 s) → line → engines → agents → speed → end |
| Short | 30 s | events, outreach follow-ups | noise (6 s) → line → eye (4 s) → agents → statement → end |
| Bumper | 6 s | pre-roll, email signature GIF | the line draws → the word ASAP hops → "Do the everyday in ASAP." |
| Vertical | 30 s, 9:16 | phone-first contact (LinkedIn mobile, stories) | separate layout, not a crop: supers on top, one product pane full width, the line horizontal at mid-height |
| Booth loop | 60 s, silent | Web Summit and similar | hero without voice; the supers carry it; loops on the line |

**A second film, for the technical path, "Under the hood" (60–90 s).** One engine conformance run (76 checks,
0 failures), the same query against six engines, the permissions decision test, the MCP server, paired machines,
`docker compose up`, the public repositories. It sits on the Developers page and in replies to CTOs. Write it after
the hero film is approved.

## 5. Making it for free

The animatic was made only with free, local tools, with no account and nothing uploaded:

| Step | Tool | File |
|---|---|---|
| 3D chapters | the site's own journey (three.js, React Three Fiber), rendered frame-exact by Playwright + Chrome with virtual time | `concepts/film/render-journey.mjs` |
| Product footage | screen recordings of the demo workspace (already on the site), trimmed at chosen in-points | `concepts/film/build-media.sh` |
| Composition | one HTML timeline: `film.seek(t)` draws any frame; `?play` previews it | `concepts/film/film.html` |
| Frames | Playwright steps the timeline at 25 fps | `concepts/film/render.mjs` |
| Voice (scratch) | Piper, offline neural TTS (`deos-tts:1` image) | lines in `score.py` / this file |
| Score (placeholder) | numpy/scipy synthesis, voice ducking, −16 LUFS | `concepts/film/score.py` |
| Encode | ffmpeg in `asap-tools:1` | commands below |

For the final film, swap the parts that only stand in:
1. **Voice.** A human voice in EN, ES and FR (the markets are Spain and France first). Recording it in-house with
   Audacity (free) is credible: *a serious engineering team, not an imaginary future.*
2. **Music.** A licensed track (check each track's licence page) or a commissioned one. Keep the structure: noise,
   swell, pulse, bell.
3. **A real approval capture.** Film an agent proposing changes in the demo workspace and a person approving them,
   so the card no longer needs the *Illustration* label.
4. **A clean demo workspace.** Acme Operations still shows "Untitled (2) (3) (4)" pages and an untitled page in the
   page shot. Seed it as one coherent company (see below) and give every page a title.
5. **The app's own branding.** The footage already shows "ASAP AI", but the app's page title still reads "osionos —
   Notion-style workspace", and the sign-in handoff says "Open osionos from Prismatica". Finish the approved app
   rebrand before the final capture.
6. **Higher frame quality** on a machine with a graphics card (the journey was drawn by a software renderer here).

### The demo workspace "logic" to film (Acme Operations)

One fictional company. Every shot reads from the same records, so the film tells one story:
- **Finance** (SQL Server): `Invoices`, open and paid, with due dates. The agent shot proposes `#13 → Paid`,
  `#14 → Paid` and `#17 due → 19 Dec`.
- **Stock** (MongoDB) and **Menu** (SQLite). Keep SQLite to show a second engine side by side.
- **Customers** (PostgreSQL), linked from invoices.
- A page, **"Weekly operations review"**: "Numbers come straight from the finance database. Nothing was copied."
  with three to-dos ("Chase the three largest open invoices", "Confirm stock for the new menu", "Review access for the
  new analyst"). These to-dos echo the chips from the noise scene: the storm becomes a checklist.
- **Permissions**: the role `Analyst` cannot export `Invoices` (a field mask), shown with the live decision test.
- **Whiteboard** "Launch plan", **calendar** week with the review meeting, one **channel** `#ops`.

Never film a real person's workspace, mail or contacts.

### Rebuild the animatic

```sh
# from sites/asap/design/concepts. Two servers of this folder:
#   python3 -m http.server 8765 --bind 127.0.0.1   for render-journey.mjs (the site's 3D opening)
#   node film/serve.mjs 8766                       for render.mjs: it answers Range requests, without which Chrome
#                                                  cannot seek a <video> and every clip stays on its first frame
for s in open tools speed mark; do node film/render-journey.mjs /tmp/film/j-$s $s & done; wait   # playwright resolves from the deos root's node_modules
sh film/build-media.sh /tmp/film
node film/render.mjs /tmp/film/frames           # or four parts at once: --part 1/4 … 4/4
python3 film/score.py /tmp/film/vo /tmp/film/mix.wav
ffmpeg -framerate 25 -i /tmp/film/frames/f%04d.jpg -i /tmp/film/mix.wav -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart asap-film-animatic.mp4
```

## 6. Open points
- **Domain.** The end card shows `[ASAP domain]` until one is chosen.
- **Tool names, not logos.** The film names Gmail, Drive, SQL Server and others only in words. The site shows their
  marks with a trademark note; an advert should not, unless the legal check says otherwise.
- **"Thousands of small actions"** is used as a figure of speech (as on the site), not as a statistic. Don't add a
  number.
- **No people in frame.** There are no actors, customers or staff. If the team appears later, it needs consent and
  real names.
- **One unclear word in the request.** "Install this program" did not name a program. If a specific editor was meant
  (DaVinci Resolve, CapCut, Canva…), the timeline here exports to plain MP4 and WAV for it.
