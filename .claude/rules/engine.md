---
paths:
  - ".design-engineering/scripts/**"
  - ".claude/hooks/**"
---
# Rules for the DEOS engine and hooks

- **TypeScript runs through Node's native type stripping, so use erasable syntax only:** no `enum`, no `namespace`, no parameter properties. Imports carry explicit `.ts` extensions.
- **Dependencies are the pinned devDependencies in package.json.** Ask the human before adding one.
- **Every new check needs a fixture.** Plant the defect in `scripts/fixtures/defects/` and add an assertion in `test/capture.integration.test.ts` that it fires. The good fixture must stay clean.
- **Hooks must be fast (< 5 s), idempotent, and allow on internal error** (see `.claude/hooks/_io.ts`). Other plugins also hook PostToolUse and Stop.
- **The gate is `npm test`, and it must pass before claiming done.** Show the output.
