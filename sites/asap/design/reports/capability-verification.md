# ASAP — Capability verification record
> Owner: ux-architect · Started 2026-12-01 · Rule (human, 2026-12-01): a capability becomes **Available** only after
> it passes the checks that apply to it. Code existing is not proof that it works. Public repositories show
> engineering transparency, not production readiness.
>
> **Method.** A = code read of the public repos at a pinned commit. B = runtime test on this machine (Docker under
> `/goinfre/dlesieur`), with the command, result and evidence file recorded.
> **Sources.**
> - `Univers42/osionos` @ `01798ca` (2026-11-28), with all 8 submodules at their pinned SHAs.
> - `Univers42/grobase` @ `5cfcae0` (2026-11-23).
> - Clones live in `/goinfre/dlesieur/asap-verify/` (read-only use).
> - Logs live in the session scratchpad `verify/`. Results worth keeping are copied into `reports/evidence/`.

## Verdict table (updated as checks complete)

| # | Capability | A — code | B — runtime | Site label | Limitations |
|---|---|---|---|---|---|
| 1 | Workspace: block pages, page tree, tabs/split panes, command bar | present | **PASS (live)**: pages, tree, tabs, command bar, page canvas used read-only | **Available** | marketing shots must come from a clean demo workspace |
| 2 | Database views | present (10 view types in code) | **PASS (live)**: table and chart views, filter, sort, automations, pagination | **Available** | other view types seen in code only |
| 3a | Engine: PostgreSQL | adapter present | **PASS**: m27 14 passed, 1 skipped, 0 failed; the live app also reads from PostgreSQL 16 | **Available** | — |
| 3b | Engine: MySQL | adapter present | **PASS**: m27 14 passed, 4 skipped, 0 failed | **Available** (data plane) | not offered as a source in the live app UI |
| 3c | Engine: SQLite | adapter present | **PASS**: m27 conformance 12 passed, 9 skipped, 0 failed | **Available** | skips are type checks SQLite cannot express (type affinity) |
| 3d | Engine: SQL Server | adapter present | **PASS**: m27 10 passed, 4 skipped, 0 failed (TLS escape mode, the script's default) | **Available** (data plane) | not offered as a source in the live app UI; the verified-TLS leg was not run |
| 3e | Engine: MongoDB | adapter present | **PASS**: m27 11 passed, 7 skipped, 0 failed; the live app also reads from MongoDB 7 | **Available** | the first run failed 9/14 because the replica set had not been initiated (a test-setup error on my side: `mongo-init` was skipped); green after `mongo-init` |
| 3f | Engine: DynamoDB | adapter present | **PASS**: m27 conformance 9 passed, 5 skipped, 0 failed (dynamodb-local) | **Available** (data plane) | no aggregate (declared); tested against dynamodb-local, not AWS; not exposed as a source in the live app UI |
| 3g | HTTP/REST as a source | adapter present | **PASS**: m27 conformance 6 passed, 6 skipped, 0 failed | Available (data plane) | CRUD and filtering only (declared) |
| 4 | Grobase: Go control plane, Rust data plane, ABAC, RLS, editions | present | **PASS (live)**: permissions matrix with field masks and live decision testing in Settings → Permissions; data plane proven by m27 | **Available**: data plane and permissions; editions and tier RAM figures: **In development** until re-measured | BaaS Console in the live app is not connected |
| 5 | Messaging: channels, DMs, realtime | present | **PASS (live)**: channel "Connected", history, images, reactions, attachments, DMs, notifications | **Available** | sending was not exercised (read-only rule on the human's workspace) |
| 5v | Video rooms | present (LiveKit client) | video-room channels listed live; a call was not started | **In development** | needs a LiveKit server; not tested |
| 6 | Desktop editions (native, Electron, Tauri) | **not in public repos** | Settings → Machines pairs the user's own computers (linux-x64 ×2 online, darwin-arm64) for files and terminal | Desktop apps: **No claim**. Machines (your own computers in the workspace): **Available** | desktop build code is not visible |
| 7 | Connectors | in code: Claude/Anthropic functional; others placeholder | live Settings → Connections: Google Calendar, Gmail, Drive, Contacts labelled LIVE with real OAuth; Slack and Teams "activate once credentials are configured"; none connected | Google: **In development** (not tested end-to-end); Slack/Teams/others: **Planned** | connecting the human's Google account was not attempted |
| 7m | Mail and Calendar apps | not in public repos | Mail: preview with sample data, no mailbox; Calendar: local, browser-only | **In development** | — |
| 7w | Whiteboard (Hydrawn, Rust + WASM) | — | **PASS (live)**: boards with real content (up to 7,106 elements) | **Available** | — |
| 8 | AI: agents, tool calls, approval before writes, memory with approval, skills, MCP server | present (osionos-ai, 229 tests) | **PASS (live)**: assistant answered with a reasoning model (`nemotron-3-ultra-550b`); built-in agents; "every write still waits for your approval"; AI memory and skills panels; osionos MCP toggle | **Available** at assistant scope; agents acting across external systems: **Planned** | free-tier model upstream ($0.20/day); write-approval flow read in UI and code, not exercised |
| 9 | Analyzer → Orchestrator → Renderer | absent | — | **Planned / vision** | — |
| 10 | Enterprise: SSO, SCIM, audit, compliance, CMEK | present in Go, flag-gated **off** | Admin → Audit panel exists | **No claim** | — |

## A — code read (2026-12-01)

### osionos (workspace app, Vite + React)
- **Block editor:** `src/features/block-editor` (143 files). The behaviour spec is `tests/FUNCTIONALITIES.md`
  (slash menu, markdown shortcuts, nesting and more). There are 326 Playwright spec files under `tests/`.
- **Page tree / management:** `src/features/page-management`.
- **Workspace grid:** `src/widgets/workspace-grid`.
- **Command palette:** `src/widgets/top-bar/ui/CommandSearch.tsx`, `model/paletteModes.ts`.
- **Database views:** come from submodule `src/shared/notion-database-sys` plus `src/widgets/database-view`
  (114 files). View types declared in code: table, board, chart, calendar, timeline, gallery, list, map, dashboard,
  feed.
- **Messaging:**
  - `src/features/chat` (62 files) and `group-chat`;
  - `src/widgets/channel-list`, `dm-list`, `messages-view`;
  - `src/services/realtime-messages`.
- **Video:** `src/widgets/video-room`, using `livekit-client`.
- **Collaboration:** `src/features/collab` (51 files) and `comments`.
- **AI:**
  - `src/features/ai` (43 files) and `src/widgets/agent-conversation`.
  - `services/osionos-ai` (301 source files, 229 tests): conversations, streamed runs, tool calls, and a
    **permission/approval step before any write** (`permission.asked` → `POST /api/ai/approvals/:id`). This is
    real evidence for "agents act within permissions", at assistant scope.
- **Connectors:**
  - `src/features/connectors/model/connectorRegistry.ts`. Functional: Claude (OAuth) and Anthropic (API key).
  - Placeholders with no adapter: Slack, Gmail, Google Drive, GitHub, Linear.
- **Absent from the public code:** Electron, Tauri, desktop build scripts, and the mail and calendar bridges.

### grobase (BaaS)
- **Data plane, Rust** (`src/data-plane-router`, 201 `.rs` files). `crates/data-plane-pool` has adapters for
  postgres, mysql, mongo, mssql, sqlite, redis, http and dynamodb: **8 adapters, confirmed**.
- **Conformance:** `crates/engine-conformance` drives each adapter against a real engine. It checks CRUD,
  upsert, batch atomicity, aggregate, filtering, transactions and introspection, plus **honesty**: an operation the
  adapter disavows must fail.
- **ABAC:** `crates/data-plane-server/src/abac.rs`.
- **Control plane, Go** (`src/control-plane`, 541 files, 140 test files). Modules include:
  - tenants, provisioning, metering, backup, orgs, teams;
  - authz, `orchestrator` (infrastructure provisioning, *not* the AI orchestrator);
  - sso, scim, audit, compliance, cmek.
- **Application plane, TypeScript/NestJS** (`src/apps`): permission-engine, query-router, schema, session, storage,
  email, gdpr, newsletter, analytics, log, and **ai-service** (an LLM proxy with conversations and admin prompts).
- **Editions and tiers:**
  - The README publishes measured RAM per tier: basic ~460 MiB, essential ~660 MiB, pro ~1.4 GiB, max ~3.5 GiB.
  - Single-binary `binocle-nano` is 5.16 MB, `binocle-one` 6.41 MB.
  - These are the README's figures; B re-measures what it can.
- **README self-description:** "a live product mid-migration (TypeScript → Rust data plane)". Managed cloud and
  enterprise features are "flag-gated OFF by default".

## B — runtime
Each entry records the command, the result, the evidence file and the limitations.

### B1. Engine conformance (grobase m27), stack-free engines — 2026-12-01
- Command: `bash scripts/verify/m27-conformance.sh <engine>` in the grobase clone. Cargo runs in Docker; DynamoDB runs
  against a throwaway `amazon/dynamodb-local`.
- Results:
  - sqlite: 12 passed, 9 skipped, 0 failed;
  - http: 6 passed, 6 skipped, 0 failed;
  - dynamodb: 9 passed, 5 skipped, 0 failed.
- Evidence: `reports/evidence/m27-stackfree.log`.

### B1b. Engine conformance with engine containers — 2026-12-01
- Setup: `docker compose -f docker-compose.yml -f orchestrators/compose/.no-cpu-limits.yml --profile data-plane
  --profile engines-extra up -d --no-deps postgres mongo mysql mssql`, then `mongo-keyfile` and `mongo-init` for
  MongoDB. This kernel refuses CPU quotas, so the repo's own no-cpu-limits override was used.
- Results:
  - postgresql: 14 passed, 1 skipped, 0 failed;
  - mysql: 14 passed, 4 skipped, 0 failed;
  - mssql: 10 passed, 4 skipped, 0 failed;
  - mongodb: 11 passed, 7 skipped, 0 failed, after the replica-set init. The first run failed for that setup reason.
- Evidence: `reports/evidence/m27-engines.log`, `reports/evidence/m27-mongo.log`.
- **All six engines named on the current site pass the adapter-honesty battery.** Skips are the operations each
  adapter declares it does not support. The battery proves those operations error instead of silently succeeding.

### B2. The live app, read-only tour — 2026-12-01
- Route: signed in through the current site's portal. The portal redirected to the live app at
  `baas.tail10f2ea.ts.net:8443`.
- Scope: every activity-rail entry and every settings panel was opened; nothing was created, sent or connected.
- Findings: `notes/product-tour-2026-12-01.md`.
- Evidence: 55 screenshots in `reports/evidence/live/`. They are gitignored because the workspace contains personal
  and test data.
