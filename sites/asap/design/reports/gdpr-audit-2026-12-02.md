# GDPR, ePrivacy and legal notice audit — ASAP concept site — 2 December 2026

Audit of the concept site (`sites/asap/design/concepts/site/`, 11 pages) for the GDPR, the French cookie rules
(ePrivacy art. 5(3) as transposed by *Loi Informatique et Libertés* art. 82, CNIL deliberations 2020-091 and 2020-092)
and the French legal notice (LCEN art. 1-1). Method, tools and grid: [agent_qa_gdpr](https://github.com/Univers42/agent_qa_gdpr)
(a copy of the tools is in `tools/gdpr/`). Grid with evidence per item: `gdpr-audit-2026-12-02.csv`.

## Status

**Not conforming yet: 0 item fails, 23 wait for facts or decisions only the publisher can give.**

| | Items |
|---|---|
| Conforming (C) | 17 |
| Not conforming (NC) | 0 |
| Not applicable (NA) | 17 |
| Owed (OWED) | 23 |

The site itself does what the law asks of a site: it sets no cookie, stores nothing until the visitor presses a
button that needs it, contacts no other company, and tells people what happens to the email they type. What is left
is accountability: who the publisher is, who hosts the site and sends its emails, how long data is kept, and the
documents behind them (record of processing, contracts, DPO decision, breach and request procedures). Those are
written as visible `[To be confirmed: …]` placeholders on the pages and listed below. Nothing is invented.

The two email forms are a concept: they check the address on screen and send nothing. The notices describe what will
happen when they open; the items that only apply then (proof of consent, double opt-in, unsubscribe, request
handling, HTTPS and headers on the real host) are marked NA or OWED with what to do at go-live.

## What was measured (before → after)

Same commands before and after the changes, on a local server, with a fresh browser for each run. Raw outputs are
kept outside the repository (they hold no personal data, but the rule is the same as for every scan).

| Check | Tool | Before | After |
|---|---|---|---|
| Cookies, storage and third parties before any action | `consent.mjs` (Playwright, Chrome) on 11 pages | 0 / 0 / 0 | 0 / 0 / 0 |
| Same, independent tool | EDPS Website Evidence Collector 5.0.0, 11 pages in one session | 0 cookies, 0 storage, 0 beacons | 0 cookies, 0 storage, 0 beacons; the only host contacted is the site's own (the local test server). Its 2 "forms over HTTP" are the local server's plain HTTP: see F1 |
| Privacy notice reachable from every page | `notice.mjs` | links pointed to the other site's policy | `privacy.html` from all 11 pages |
| GDPR art. 13 topics in the notice | `notice.mjs` | 1 missing (DPO), and it was another site's notice | all present; 4 wait for facts |
| Legal notice (LCEN) | `notice.mjs` | none on any page | `legal.html`, every item labelled; values owed |
| Information at the point of collection | `forms.mjs` | 0 of 2 forms | 2 of 2 forms |
| Storage named in the notice | `notice.mjs --consent` | nothing to name, no notice | `asap-motion`, `asap-ad` listed |
| Secrets in the history | gitleaks 8.28.0 | 0 | 0 |
| Privacy code patterns | Semgrep 1.140.0, `rules/semgrep-gdpr.yml` | 21 leads, all triaged as false positives (minified `ga()` in the 3D bundle, local WebGL reads) | rule corrected; 5 leads left, same triage |
| Vulnerable dependencies | osv-scanner 2.2.2 | 4 in development tooling, none shipped | unchanged |

## Changes

- `_src/privacy.html` → `privacy.html`: who is responsible, what a visit sends to the host, each form with its
  purpose, legal basis and retention, the two local storage settings, recipients and transfers, rights with the
  one-month deadline and the CNIL complaint route, version and date.
- `_src/legal.html` → `legal.html`: publisher and host, as LCEN art. 1-1 asks.
- `build.mjs`: both pages in the Company menu, the footer of every page and the site map; no sales band on
  statements and notices.
- `index.html`: a short notice under each email form (who, why, "nothing is sent yet", link to the details).
- `_src/company.html`: the legal section points to the new pages; the terms of service still point to the current
  site, said as such.
- `site.css`: style of the short notices (inherits the measured text colours; links underlined).

Accessibility kept: the five pages touched were measured again with the full accessibility tool set (0 on every
engine, Lighthouse 100, Asqatasun 0 failed); see `rgaa-audit-2026-12-02.md`, which now covers eleven pages.

## Owed — who can close what

| Item | What is needed | Who |
|---|---|---|
| C2, C7, C8, D1 | Legal name and form, registered office, share capital, RCS/RNE and SIREN, VAT number, phone, director of publication, privacy contact address | Publisher |
| C2, H3 | DPO: name and contact, or the art. 37 assessment saying none is required | Publisher |
| A6 | Confirm or change the proposed retention: access requests 12 months after the last message, product notes 30 days after unsubscribing, access logs 6 months | Publisher |
| C6, G1, G2, G3 | Host and email provider: names, countries, art. 28 contracts, transfer safeguard if outside the EEA | Publisher |
| F1, F2, F3, F9, F12, A7 | On the real host: HTTPS with HSTS, TLS 1.2+, security headers, log retention; then `headers.mjs`, `testssl.sh`, `zap.sh` on the live URL | Host, then re-measure |
| D5, H1, H2, H4, H6 | Request procedure and log, record of processing, DPIA screening signature, breach procedure and register, confidentiality of the people who read form data (templates in `tools/gdpr/templates/`) | Publisher |
| H5 | EU representative, only if the publisher is established outside the EU | Publisher |

At go-live of the forms: double opt-in and an unsubscribe link in every product-notes email (B10, D6), proof of
consent kept (B8), and the four measurements above re-run on the live URL.
