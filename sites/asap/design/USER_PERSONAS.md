# asap — User personas
> Owner: ux-architect · Source: discovery stage 2, confirmed 2026-12-01 (`bin/deos discovery progress asap`, #26–#40).
> Real observations > invented demographics: these come from the human's 100+ market conversations, not from
> imagined profiles. Tags: **[confirmed]** · **[recommendation]** · **[assumption]** · **[open]**.

## Ground truth about the audience today
- **[confirmed]** More than 100 conversations with CTOs, CEOs, CDOs, CSOs, people in banking, technology
  entrepreneurs, investors and potential partners: Web Summit and other events, the 42 network, LinkedIn and other
  business networks, direct outreach. One technical discussion with a senior engineering leader at a major browser
  company ended in positive feedback.
  **[confirmed]** That person is never named on the site without their written consent.
- **[confirmed]** Three groups stay distinct, in copy and in data:
  1. people who **discussed the problem**;
  2. organisations that **expressed interest**;
  3. organisations **testing or piloting**. This group is empty today.

  Groups 1 and 2 are never presented as customers or pilots.
  **[open]** How many people are in groups 1 and 2, if the site ever cites a number.
- **[confirmed]** Most visitors meet ASAP for the first time. The site assumes no knowledge of its history: no SEAP,
  Osionos or Prismatica references.
- **[confirmed]** Markets: Spain and France first, then Europe more widely, then international. MENA only when a
  concrete opportunity appears.
- **[confirmed]** Launch languages are English (default), Spanish and French. Arabic comes later.
- **[confirmed]** There is no visit data: the current site has an analytics consent toggle but no analytics tool
  wired in (audit 2026-12-01).

## Two audiences, two paths (neither buried)
**[confirmed]** *"A CEO shouldn't need to understand database abstraction to see why ASAP matters. A CTO shouldn't
have to wade through ten marketing sections to reach the architecture documentation."*

| | Business path | Technical path |
|---|---|---|
| Who | CEO, COO, operations leadership | CTO, IT lead, platform engineer |
| Wants to | understand the business value → explore use cases | understand the architecture → explore integrations |
| Then | request a demo → join a pilot | read the documentation → explore GitHub |
| Ends in | **adoption** | **technical validation** |

**[recommendation]** Both paths start from the same first screen. The first screen explains ASAP in plain language.
Two visible doors lead from it: one toward value and use cases, one toward architecture and docs. Neither door is more
than one click away.

## Persona 1 — The technical evaluator checking whether this is real (primary)
CTO, IT lead or platform engineer. **[confirmed]** This person decides whether ASAP is architecturally viable.
- **Arrives** **[confirmed]** from a LinkedIn message, a GitHub link, or a follow-up after an event. They have heard
  a pitch and are now checking it. They are comparing ASAP, in their head, with what they already run: Microsoft 365,
  Google Workspace, Notion, Odoo, Zapier/Make, Supabase.
- **Questions, in order** **[recommendation, from #26/#30/#33]**:
  1. What is it, in one sentence?
  2. How does it connect to what we already run, without a migration?
  3. Where does the data live? Can we self-host? Who processes what?
  4. What exists today, and what is still being built?
  5. Can I read the architecture docs and the code?
  6. How do I test it on a few of our tools (technical evaluation, early access)?
- **Hesitations** **[confirmed]**:
  - exaggerated AI claims;
  - unclear product maturity;
  - vague promises;
  - no visible people;
  - no real screenshots;
  - fear of lock-in and of migration cost.
- **What earns trust** **[confirmed]**:
  - the real product, visible within the first screens;
  - Available / In development / Planned labels on every capability;
  - documentation and public repositories, one click away;
  - the engineers, named and shown (with their consent);
  - real technical feedback instead of manufactured testimonials.
- **Should leave thinking** **[confirmed]**: *"This could change how we manage our digital infrastructure."* They
  should feel clarity and confidence.
- **Devices and context** **[confirmed]**: mostly a work laptop of ordinary power, sometimes a phone for the first
  click. Performance on ordinary hardware is non-negotiable.

## Persona 2 — The operations leader with too many tools and no time for architecture (secondary)
CEO, COO or operations manager. **[confirmed]**
- **Arrives** **[confirmed]** from LinkedIn, Web Summit, or a referral, usually on a phone first. They know their
  tools well and know the pain of switching between them. They do not know, or need, the architecture.
- **Questions, in order** **[recommendation]**:
  1. Which problem does this solve for us?
  2. Do we have to replace what we use? (No.)
  3. What does everyday work look like in it?
  4. How do we start small, with a pilot or a few tools?
  5. Who is behind it?
  6. How do I see a demo?
- **Hesitations** **[confirmed + assumption]**:
  - "Another application to adopt."
  - Migration effort.
  - Exaggerated AI.
  - **[assumption]** Company stability, and the price, which is not public yet.
- **What earns trust** **[confirmed]**:
  - a low-risk way in (a pilot, a few tools first);
  - real demonstrations of the product;
  - real people;
  - control over where their data lives.
- **Key message** **[confirmed]**: *companies don't necessarily want another application. They want to reduce the
  complexity created by having too many applications.*
- **Should leave with** **[confirmed]**:
  - clarity: "I understand what it does";
  - relief: "I don't have to migrate";
  - confidence;
  - possibility: "it can grow with us".
- **Devices and context**:
  - **[confirmed]** First contact is often on a phone, from a LinkedIn or message link.
  - **[assumption]** The demo request happens later, on a laptop.

## Persona 3 — The developer or partner asking "can I build on it, or with it?" (third)
**[confirmed]** Developers, technical partners, collaborators from the 42 network, and integrators.
- **Arrives** **[confirmed]** from GitHub, the 42 network, or events.
- **Questions** **[recommendation]**:
  1. What is open source?
  2. What is the stack?
  3. Where are the docs?
  4. How do I integrate a tool, or contribute?
  5. Who do I talk to about a partnership?
- **What earns trust**:
  - **[confirmed]** Public repositories. Audit 2026-12-01: `Univers42/grobase` and `Univers42/osionos` both
    respond publicly.
  - **[confirmed]** Honest maturity labels and readable documentation.
  - **[open]** A public roadmap.
- **Devices** **[assumption]**: a laptop.

## What all three must never see
**[confirmed]** *"ASAP should never look like a company selling an imaginary future. It should look like a serious
engineering team building a real product, with a credible vision of where that product can go."* That rules out:
- vision presented as shipped;
- prospects presented as customers;
- AI presented as more than it is today.
