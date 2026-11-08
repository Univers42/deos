---
name: new-site
description: Start a new website project in the DEOS workspace — scaffold sites/<name>/design with the 12 source-of-truth documents, choose interview depth, and begin discovery. Use when the user wants to create a site, landing page, portfolio, shop, app shell, or redesign.
argument-hint: <site-name> [stack]
---

# /new-site $ARGUMENTS

1. Turn the name into kebab-case and run `bin/deos new <site> --stack <next|astro|vite|static>`. The default stack is `next`; record a different one in TECHNICAL_SPEC.md later.
2. If this is a redesign of an existing repo, note its path. The interview's section M questions get answered by inspecting that repo (`--source inferred`), and the human confirms them.
3. Ask the human which interview depth they want:
   - **express**: about 32 core questions; the rest become labelled assumptions.
   - **standard**: about 130 questions (recommended).
   - **deep**: all 256 questions.
4. Continue with `/discovery <site>`. Do not design or code anything yet.
