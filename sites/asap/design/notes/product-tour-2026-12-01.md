# Product tour — the live app (2026-12-01)

> How this was done: signed in through the current site's portal (`prismatica-eta.vercel.app` → sign in), which
> redirects to the live app at `https://baas.tail10f2ea.ts.net:8443/`. Navigation was **read-only**: panels were
> opened, nothing was created, sent or connected.
>
> Screenshots are stored in `reports/evidence/live/`, which is gitignored because they show a real workspace with
> personal and test data. They are **not usable as marketing shots**. Marketing shots come from a clean demo
> workspace (see the end of this note).

## What the product is, as a visitor would meet it

An IDE-shaped workspace:
- a menu bar (File · Edit · Selection · View · Go · Terminal · Help);
- a command bar ("Search, or type ? for modes");
- "Ask an agent" at the top;
- an activity rail on the left with 23 entries;
- tabbed, splittable panes;
- a status bar ("This computer", problems count, Panel).

| Area | What is there (observed live) | Evidence |
|---|---|---|
| Home | "Workspace command center": greeting, new page, tasks. Home menu: Dashboard · Second Brain · Database · Gallery. | `live-02`, `tour-01` |
| Explorer | Page tree with folders, favourites, recents, Tree/Gallery views; a cloud workspace plus "This computer". | `tour-02` |
| Pages | Block pages with a cover, properties, suggested links, comments, and an embedded database. A page canvas with cells, templates, inspector and snap grid. | `tour2-page-crm` |
| Databases | A list of databases. Views per database: table, chart (line, by series), and more. Filter, sort, automations, pagination. Data-source switch: **JSON, CSV, MongoDB 7, PostgreSQL 16** in this deployment. | `live-04`, `live-05`, `live-06` |
| Second Brain | A knowledge graph over pages: links, relations, tags, hierarchy. Many layouts (force, circular, treemap…). | `tour2-second-brain` |
| My Tasks | Tasks across the workspace, with overdue and no-date groups. | `tour-05` |
| Conversations | AI chats, channels (text and video rooms), direct messages. The channel shows "Connected · 6 messages", images, reactions, attachments, GIF, emoji and voice input. | `live-07`, `live-08` |
| Assistant | Built-in agents: General assistant, Database architect, Doc writer, Analyst, guide. Runs show the model name (`nemotron-3-ultra-550b`), reasoning, retry, "Ask another agent", read aloud. | `live-10` |
| AI settings | AI service "Working"; model via OpenRouter on a free plan with a $0.20/day allowance. AI agents: "every write still waits for your approval". AI skills (import `SKILL.md`). AI memory (facts kept only after approval). AI connections: bring your own key, OpenRouter, opencode. | `tour2-settings-*`, `tour3-settings-ai-*` |
| osionos MCP | Exposes the workspace to external AI tools over MCP (ChatGPT, Claude, Mistral, Perplexity listed). | `tour3-settings-osionos-mcp` |
| Connections | **Google Calendar, Gmail, Google Drive and Google Contacts are marked LIVE** with real OAuth. Slack and Microsoft Teams can be added, but activate only once provider credentials are configured. None are connected in this workspace. | `tour2-settings-connections` |
| Mail app | Preview with sample data and no mailbox connected. | `tour-19` |
| Calendar app | Local calendar ("events are saved in this browser only"), week view, event details. | `tour-20` |
| Whiteboard | "Hydrawn — collaborative canvas · Rust + WASM", with boards holding real content (one has 7,106 elements). | `tour-21` |
| Marketplace | Installed: Mail, Calendar, Whiteboard (built in); drafts of new apps (an app builder). | `tour-18` |
| Machines | **The user's own computers paired to the workspace:** files and terminal reachable from the app. Two linux-x64 machines online, one darwin-arm64 offline. | `tour3-settings-machines` |
| Permissions | A role × resource access matrix with field masks and **live decision testing**. Roles carry clearance levels (e.g. `agency:analyst`, `agency:director`). This is the ABAC engine, visible in the UI. | `tour3-settings-permissions` |
| Admin | Templates (the app's own shells are editable pages), moderation, audit, insights, users. | `tour-09` |
| Developer | Personal access tokens, SSH and GPG keys. | `tour3-settings-developer` |
| IDE pieces | Source control (needs a running workspace sandbox), Run, Problems, a Terminal menu. | `tour-10`…`tour-12` |
| Issues | In-app issue reporting with statuses. | `tour-13` |
| Import | ZIP, Markdown, HTML, JSON and text into pages; media into the library. | `tour2-settings-import` |
| BaaS Console | Present, but not connected in this deployment ("set `VITE_BAAS_URL` + `VITE_BAAS_API_KEY`"). | `tour-14` |
| Billing | Free plan; "plans can't be changed here yet". | `tour3-settings-billing` |

## What this changes for the site
- **The two-click rule is visible.** Mail, calendar, whiteboard, tasks, chat and databases open as panes in one
  workspace. The site can show this with real UI, not a concept.
- **"Agents act within permissions" is real at assistant scope:**
  - built-in agents;
  - an approval gate on every write;
  - memory kept only with approval;
  - an MCP server.

  This replaces vague AI claims with concrete, labelled ones.
- **Hardware awareness is real.** Machines pairs the visitor's own computers. A strong, honest story for "runs on the
  hardware you have".
- **Sovereignty has a UI:** the permissions matrix with live decision testing, a bring-your-own model key, and keys
  that "stay on the server".
- **Branding debt is large.** "osionos" appears in the page title, the workspace name, the agent names, "Ask osionos
  AI", "Get osionos AI" and "osionos MCP". This is scope for the approved app rebrand (Option A).

## Marketing screenshots, later
Shoot them from a **clean demo workspace**: a fresh account on the local stack (or one on the live host that the
human creates), seeded with neutral example content labelled as illustrative. Never use the human's own workspace. A
short screen recording of the "everyday in one place" flow can be captured the same way with Playwright video.
