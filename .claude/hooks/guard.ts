// PreToolUse(Write|Edit|MultiEdit|NotebookEdit): per-agent write scopes + the build gate.
import { readInput, emit, guarded } from './_io.ts';
import { checkScope, classifyPath } from '../../.design-engineering/scripts/lib/scopes.ts';
import { siteExists, loadState } from '../../.design-engineering/scripts/lib/state.ts';
import { evaluateGate } from '../../.design-engineering/scripts/lib/gates.ts';

await guarded(async () => {
  const input = readInput();
  const file = input.tool_input?.file_path ?? input.tool_input?.notebook_path;
  if (!file) return;
  const deny = (reason: string) => emit({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason } });

  const scope = checkScope(input.agent_type, file);
  if (scope) deny(`[DEOS write scope] ${scope}`);

  const { site, isSource } = classifyPath(file);
  if (!site || !isSource || !siteExists(site)) return;
  const st = loadState(site);
  if (!st.enforce.buildGate || process.env.DEOS_GATES === 'off') return;
  const gate = evaluateGate(site, 'build');
  if (!gate.ok) {
    const failing = gate.checks.filter((c) => !c.ok).map((c) => `• ${c.name}: ${c.detail}`).join('\n');
    deny(`[DEOS build gate] ${site}: app code cannot be written before the design is approved (research → direction → UX → system).\n${failing}\nRun \`bin/deos gate ${site} build\` for details. Overrides (human decision only): set enforce.buildGate=false in sites/${site}/design/state.json.`);
  }
});
