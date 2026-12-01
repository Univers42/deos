# asap — Project brief
> Owner: ux-architect (played by claude in the main session) · Source: discovery stages 1–2, confirmed 2026-12-01
> (`bin/deos discovery progress asap`), the source brief `notes/brief-2026-12-01.md`, the positioning notes
> `notes/positioning-2026-12-01.md`, and the audit of the prismatica repo (2026-12-01). Audience detail:
> `USER_PERSONAS.md`.
> **Status: draft, not approved.** Approval (`--by dlesieur`) waits until each "Available" capability below has been
> verified against the running product and the brief is frozen (human decision 2026-12-01).
> Tags: **[confirmed]** = the human's words (brief or interview answers, including advisor answers the human pasted
> and adopted) · **[recommendation]** · **[assumption]** · **[open]**.

## The project in one paragraph
**[confirmed]** ASAP is a technology company building one operational environment in which a business's
applications, data, people and AI agents work together. It connects the tools a company already uses (CRM, ERP,
mail, communication, databases, cloud services, internal applications, AI agents) through a workspace, connectors,
a data backend (Grobase), collaboration and AI orchestration, **without forcing a migration**: existing applications
keep doing their specialised jobs. Sovereignty, interoperability and adaptability are architectural principles, not
features. **[confirmed]** This project turns the Prismatica website into ASAP's official site. SEAP, Osionos and
Prismatica are historical identities and must not appear as current public brands.

## What visitors must understand in 5 seconds
**[confirmed]** *Do the everyday in ASAP. Go deep in the tool built for it.* Your applications keep their jobs; ASAP
is the one place where the everyday work across all of them happens, under your control.
**[recommendation]** The first screen states this in one headline plus one sentence, with the 3D ecosystem as the
picture of it, not a substitute for it.

## Business objective & primary action
- **[confirmed]** Objectives, ranked: (1) credibility with businesses, clients and partners; (2) qualified
  early-access requests (pilots, integrations); (3) product demonstration; (4) developer ecosystem; (5) access to the
  existing application for people ready to use it.
- **[confirmed]** Primary action: **Get Early Access**, a request form (name, work email, company, role, company size,
  current technologies and infrastructure, goal, interest type: pilot · partnership · technical evaluation).
- **[confirmed]** Then **Explore the Platform**; then "Existing users? Sign in" (the current auth portal stays).
  Secondary paths: documentation, business demo request, GitHub and developer ecosystem, contact and partnerships.
  Newsletter deprioritised.
- **[open]** Where early-access and demo requests are delivered. No such backend exists in prismatica today (only
  `/api/newsletter/subscribe`). Decide before the build; nothing will be faked.

## The three things this site must communicate
1. **[confirmed]** ASAP does not replace your applications; it makes your whole digital ecosystem work together, and
   the quick everyday actions happen in one place.
2. **[confirmed]** Adoption is progressive: connect a few tools, grow when needed (5 levels, from a few connected apps
   to a sovereign infrastructure), on the hardware you have.
3. **[confirmed]** You keep control of where data lives, who reaches it and which services process it.

Underneath all three **[confirmed]**: real engineering and the real people building it; what exists today is shown
apart from what is being built.

**[confirmed]** Key line for operations leaders: *companies don't necessarily want another application. They want to
reduce the complexity created by having too many applications.*

**[confirmed]** The governing principle: *ASAP should never look like a company selling an imaginary future. It should
look like a serious engineering team building a real product, with a credible vision of where that product can go.*

## Who it is for (detail in `USER_PERSONAS.md`)
- **[confirmed]** Primary audience: the technical evaluator (CTO, IT lead, platform engineer), who decides whether
  ASAP is architecturally viable. Secondary: executive and operations leadership (CEO, COO). Third: developers and
  strategic partners.
- **[confirmed]** There are two paths, and neither is buried. The business path runs from value to use cases, then a
  demo, then a pilot, and ends in adoption. The technical path runs from architecture to integrations, then docs, then
  GitHub, and ends in technical validation.
- **[confirmed]** Most visitors meet ASAP for the first time. They arrive from LinkedIn, GitHub, Web Summit and other
  events, the 42 network, direct outreach and referrals.
- **[confirmed]** Markets: Spain and France first, then Europe more widely, then international. MENA only when a
  concrete opportunity appears.
- **[confirmed]** Traction today is 100+ conversations with people in the sector. There are no structured pilots yet.
  People who discussed the problem or expressed interest are never presented as customers or pilots.

## The product, by evidence
Status labels the site will use: **Available** (documented in the product docs with real screenshots), **In
development** (code or docs exist, maturity unknown), **Planned / vision** (no evidence yet).

| Capability | Evidence (prismatica `vault/`, audit 2026-12-01) | Label |
|---|---|---|
| Workspace: block editor, page tree, tabbed and splittable grid, command palette | `vault/editor`, `vault/workspace`, `vault/tour.xmd` with screenshots of the running app | Available **[assumption: docs reflect the shipped app]** |
| Databases: grid, board, charts, map views over 6 engines (Postgres, MySQL, SQLite, SQL Server, MongoDB, DynamoDB) | `vault/databases/supported-engines.xmd` | Available **[assumption]** |
| Grobase: Go control plane, Rust data plane, 8 adapters, permission engine (ABAC/RBAC), row-level security, editions from `lean` to `full` | `vault/backend/*`, `src/data/grobase-services.ts` (compose snapshot 2026-10-20) | Available **[assumption]** |
| Collaboration: channels, direct messages, threads, video rooms, realtime | `vault/messenger/*`, `vault/collab/*` | Available **[assumption]** |
| Deployment shapes: native desktop with no Docker (data on the user's disk), Electron + Docker, Tauri, server stack | `vault/desktop/*` | Available **[assumption]** |
| Connectors to external apps | Gmail and Calendar bridges only (`vault/architecture/application-plane.xmd`) | Gmail/Calendar: In development; everything else: Planned |
| AI: agents in the workspace, `ai-service` in Grobase | `vault/tour.xmd`, `grobase-services.ts` | In development |
| Analyzer → Orchestrator → Renderer (understand intent and resources, coordinate, render the workspace) | no component found; Grobase's Go `orchestrator` provisions infrastructure, a different thing | Planned / vision |
| Enterprise packages (`sso`, `scim`, `audit`, `compliance`, `cmek`) | package names in `vault/backend/go-control-plane.xmd` only | No claim until verified |

**[open]** The product code is not in this checkout. Each "Available" row needs a confirmation from the human (or a
look at the running app) before it ships as copy.

## Differentiation (vs. named competitors)
**[confirmed]** Each competitor owns one layer; ASAP connects the layers.

| Competitor | Owns | ASAP instead |
|---|---|---|
| Microsoft 365 / Teams | productivity, communication | connects ecosystems without centralising inside Microsoft |
| Google Workspace | documents, cloud collaboration | one environment across Google, Microsoft and independent services |
| Notion | workspace, knowledge, databases | the workspace sits over real operations, infrastructure and data |
| Odoo | integrated ERP/CRM | no predefined ERP to move into; integrates existing tools |
| Zapier / Make | automation pipelines | a persistent operational environment, not only pipelines |
| Supabase | backend, auth, APIs | abstracts heterogeneous infrastructure and data sources (Grobase) |

**[confirmed]** Positioning: *the sovereign interoperability and orchestration layer for organisations of any size.*
**[confirmed]** Brand idea: *Instead of businesses adapting themselves to their software, their software environment
should progressively adapt to their business.* **[confirmed]** Never sold as six products combined.

## Success looks like / failure looks like
- **[confirmed]** Success: 3–5 companies actively testing ASAP in real business environments within six months; a CTO
  leaving thinking "this could change how we manage our digital infrastructure". Six-month targets: 60–100 qualified
  access requests, 20–30 demo requests, 3–5 pilots, 5–10 active early-access organisations, 30–50 developer or
  partner registrations, 5–10 partnership discussions.
- **[confirmed]** Failure: a template look; hard to follow; slow on ordinary devices; claims the product cannot
  demonstrate; futuristic but not usable.
- **[open]** No analytics exist for these KPIs. The audit (2026-12-01) found an analytics consent toggle in
  `ConsentBanner.astro` but no analytics tool wired into the code. **[confirmed]** A baseline must exist before the
  new site replaces the current one: monthly visitors, sources, countries, devices, pages, engagement, conversions
  and returning visitors. Check the Vercel dashboard first; otherwise pick a tool.

## Must never look or feel like
**[confirmed]** Generic AI-made SaaS: purple/indigo gradients everywhere, excessive glassmorphism, a generic dashboard
as the hero, particles without meaning, overloaded animation, stock photography, futuristic clichés, complicated
navigation. Never an inaccessible cybersecurity company; never an overly technical developer tool. *"Technologically
advanced without requiring technologically advanced hardware to navigate it."*

## Constraints (deadline, budget, stack, content readiness, languages, legal)
- **Stack [confirmed by audit]:** the existing prismatica app, Astro 7 + TypeScript + SCSS, deployed on Vercel, strict
  CSP (hashed inline scripts), Docker-only scripts. **[recommendation]** vanilla three.js loaded on demand in one
  island; no React, no extra animation library unless a recipe proves the need.
- **Preserve [confirmed]:** auth portal (sign-in, OAuth, login approval, password reset, Turnstile), legal pages, GDPR
  consent, the `/docs` vault, i18n with RTL, the audit scripts (a11y, CSP, Lighthouse).
- **Rendering tiers [confirmed]:** high (full 3D), medium (simplified 3D), low (CSS/SVG and stills), unsupported (a
  complete conventional page); reduced motion respected; nothing depends on a GPU.
- **Honesty [confirmed]:** pricing (€0/€39), the unverified testimonial, and "Audited GDPR runbooks" / "OWASP ASVS L2
  mapping" are dropped until the human confirms them; illustrative data is labelled.
- **Languages [confirmed]:** English (default), Spanish and French at launch. Arabic comes later, so RTL support
  stays in the architecture. French is a new locale; the existing Arabic locale stays in the code but is left out of
  the launch language switcher **[recommendation]**. i18n is built in from the start.
- **Performance [confirmed]:** most evaluation happens on work laptops of ordinary power, and first contact often on
  a phone. Performance on ordinary hardware is non-negotiable.
- **Legal [open]:** the access form collects company data; the privacy policy and consent text need an update.
- **Content readiness [open]:**
  - There is no logo or identity yet; a new identity is wanted.
  - There is no team content and no roadmap.
  - The production domain is `[PLACEHOLDER: ASAP domain]`.
  - The live app (audit 2026-12-01): production sets `PUBLIC_OSIONOS_APP_URL` in `vercel.json` to
    `https://baas.tail10f2ea.ts.net:8443`, a Tailscale Funnel host. It answers 200 with the title *"osionos —
    Notion-style workspace & block editor"*. Vercel rewrites `/api/auth` and `/api/newsletter` to that host, where
    prismatica's own gateway (`scripts/auth-gateway.mjs`, Grobase plus a mail API) runs. `app.osionos.com` is only a
    stale allowlist entry in `src/lib/osionos-redirect.ts`, and it does not resolve. Both the "osionos" name and the
    "Notion-style" label conflict with the brand rules. **[open]** Is this host the launch app, and is the app's
    visible branding in scope?
  - **[confirmed by audit]** These repositories respond publicly: `Univers42/grobase`, `Univers42/osionos`,
    `Univers42/prismatica` and `Univers42/deos`.
- **Deadline and budget [open].**

## Open questions
1. Delivery of early-access and demo requests: a backend, an inbox, or a service the human chooses.
2. Verify each "Available" capability against the running product: the workspace; each of the six database engines,
   one by one; Grobase; messaging; the desktop editions. This blocks approval.
3. Team page content (names, roles, photos with consent) and a roadmap.
4. The domain, and whether a live demo environment exists.
5. Deadline and budget.
6. The analytics tool, and the baseline taken before launch.
7. Whether the site cites any number of conversations, and what the browser-company engineering leader consents to.
