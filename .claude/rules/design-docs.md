---
paths:
  - "sites/*/design/*.md"
  - "sites/*/design/references/*.md"
  - "sites/*/design/contracts/*.md"
---
# Rules for design documents (DEOS)

- **Each document has one owner** (see `AGENT_GUIDE.md`); others propose changes to the owner. A hook enforces per-agent write scopes.
- **Approved documents are pinned by sha256.** Editing one voids its approval (`bin/deos status` shows "stale"), and a human must re-approve it with `bin/deos approve <site> <DOC> --by <name>`.
- **Tag statements** as **[confirmed]**, **[recommendation]**, **[assumption]** or **[open]**. Never present an assumption as a requirement.
- **Be concrete.** Every art-direction rule must be checkable on a screenshot: say "display 96–144px, tracking −2%, max 2 lines", never "bold typography".
- **No invented facts:** business claims, testimonials, numbers, awards and client names come from the human or get `[PLACEHOLDER: …]`.
