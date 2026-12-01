# Positioning notes — from discovery stage 1 (2026-12-01)

> Source: the human's own words plus an advisor answer the human pasted as their answer (adopted). Recorded per
> question in `../discovery.json` (#5–#25); this file keeps the material that spans questions. Owner: ux-architect.

## The human's own framing (verbatim, #5)

> "It's a place of integrations but the main idea, is that we give insid we motorize the analyzer to render what
> people want to do in one place. This is a whole place for docuemtnation, agents, database management, project
> management, views, crms, managin the business and integrate their tools inside the app so they can use them
> directly and grow the app as they need. the purpose is facitlitatng the process. What can be done in two clicks or
> really fast should be done within this ecosystem, any specific things should be done in their app. the model of
> business of those apps are here to control most of the datas so people can quikcly update their needs."

**[open]** the phrase "we give insid we motorize the analyzer to render what people want to do" — meaning to confirm.

**[recommendation]** The "two-click rule" is the sharpest product principle in the record: everyday, fast actions
across tools happen in ASAP; deep, specialised work stays in the specialist app. It also reconciles the list of
product areas above with the advisor's warning not to sell "six products combined".

## Central proposition (advisor, adopted)

- "ASAP is the sovereign interoperability and orchestration layer for organisations of any size." (*"modern enterprises"* replaced by the
  human, #6 follow-up: the common denominator is digital fragmentation, not size.)
- "Businesses shouldn't have to redesign their entire digital infrastructure every time they adopt a new application,
  AI technology or service provider."
- "Instead of businesses adapting themselves to their software, their software environment should progressively
  adapt to their business." ← candidate brand idea.
- "ASAP is not another application trying to replace the applications businesses already use. It is an environment
  designed to make their entire digital ecosystem work together."

## One platform, complementary capabilities (not six products)

| Component | Purpose |
|---|---|
| Workspace | Where people interact with their business environment |
| Connectors | Where existing applications become interoperable |
| AI orchestration | Where agents operate across systems, within permissions |
| Workflow engine | Where business processes are coordinated |
| Grobase | Where infrastructure and data sources are abstracted |
| Security and governance | Where sovereignty, access and control are enforced |

**[open]** "Workflow engine" and agent actions across systems: evidence in the product is not yet established
(audit 2026-12-01: an `ai-service` exists in the Grobase snapshot; agents are mentioned in the vault). Label
In development / Planned until shown.

## Architecture picture (advisor diagram, summarised)

Existing ecosystem (Microsoft 365, Google Workspace, Notion, Odoo/ERP/CRM, custom apps, databases and storage, cloud
and on-premise) ⇄ **ASAP interoperability layer** ⇄ unified workspace, AI orchestration, workflow engine,
infrastructure abstraction; identity and permissions govern workspace, AI and workflows; people (employees, teams,
management) and AI agents work through the workspace and AI layer.

## Story order for the site (advisor flow, adopted)

Discover ASAP → understand the problem → explore the ecosystem → see the technology in action → (integrations · AI
orchestration · sovereignty) → build confidence → **Get Early Access** · Request a Business Demo · Join the Developer
Ecosystem.

## Conversion facts and open items

- CTA hierarchy: Get Early Access (primary) · Explore the Platform · "Existing users? Sign in" (current portal kept).
- Early-access form fields: name, work email, company, role, company size, current technologies/infrastructure,
  goal with ASAP, interest type (pilot · partnership · technical evaluation).
- **[open]** No access-request or demo-request backend exists in prismatica (audit 2026-12-01: only
  `/api/newsletter/subscribe` with Turnstile). Where submissions go must be decided by the human; nothing is invented.
- **[open]** Collecting company data needs the privacy policy and consent text updated.
- **[open]** Proof items needing real content: team (names, roles, photos with consent), roadmap, public repositories
  (audit 2026-12-01: `Univers42/prismatica`, `deos`, `grobase`, `osionos` all respond publicly), a live demo
  environment, product videos.
- Brand facts (for stage 3): keep "ASAP" as the name with no forced acronym; a new logo (standalone symbol, works on
  light and dark, no AI brain, robot or automotive imagery, reads as a connected ecosystem); production domain
  `[PLACEHOLDER: ASAP domain]`.
