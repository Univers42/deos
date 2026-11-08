---
name: discovery
description: Run the professional UI/UX discovery interview for a site — deterministic question bank in 6 stages, 5–8 open questions per round, vague-word follow-ups, stage playbacks the human confirms. Produces PROJECT_BRIEF.md and USER_PERSONAS.md. Required before any design work.
argument-hint: <site>
---

# /discovery $ARGUMENTS

Status:
!`bin/deos discovery progress $ARGUMENTS 2>&1 || true`

Delegate to the **ux-architect** agent; it owns this protocol. It must do the following:
1. Loop `bin/deos discovery next <site>`: ask, record (`bin/deos discovery record …`), then follow up on every vague word the tool flags.
2. At the end of each stage, play back its understanding (marking what came from the human and what is its inference), get the human's corrections, then run `bin/deos discovery confirm <site> <stage>`.
3. Write PROJECT_BRIEF.md after stage 1 and USER_PERSONAS.md after stage 2. Ask the human to approve the brief: `bin/deos approve <site> PROJECT_BRIEF.md --by <name>`.
4. Stop after stage 3 is confirmed, then hand over to `/design-research`. Stages 4–6 continue during `/ux-architecture` and `/design-system`.

**Never invent answers.** If the human delegates a question ("you decide"), record it as `--source assumed` with the assumption stated. Get the assumptions approved together with `bin/deos discovery approve-assumptions <site> --by <name>`.
