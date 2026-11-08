// PostToolUse(Write|Edit|MultiEdit): design lint feedback + freshness marker (UI changed → must re-render).
import fs from 'node:fs';
import path from 'node:path';
import { readInput, emit, guarded } from './_io.ts';
import { classifyPath, ROOT } from '../../.design-engineering/scripts/lib/paths.ts';
import { siteExists, updateState, loadState, approvalStatus } from '../../.design-engineering/scripts/lib/state.ts';
import { lintSource, isLintable } from '../../.design-engineering/scripts/lib/lint.ts';

await guarded(async () => {
  const input = readInput();
  const file = input.tool_input?.file_path;
  if (!file || !fs.existsSync(file)) return;
  const notes: string[] = [];
  const { site, isSource, isDesign } = classifyPath(file);
  const rel = path.relative(ROOT, file);

  if (site && siteExists(site) && isSource) updateState(site, (s) => { s.lastSourceEdit = { at: new Date().toISOString(), file: rel }; });
  if (site && siteExists(site) && isDesign) {
    const doc = path.basename(file);
    if (/^[A-Z_]+\.md$/.test(doc) && approvalStatus(loadState(site), doc) === 'stale') notes.push(`${doc} was approved and has now changed — its approval is void until a human re-approves (bin/deos approve ${site} ${doc} --by <name>).`);
  }
  if ((site || rel.startsWith('.design-engineering/recipes')) && isLintable(file)) {
    const issues = lintSource(file, fs.readFileSync(file, 'utf8')).filter((i) => i.severity !== 'info' || /reduced-motion|fade-up|linear-ease/.test(i.rule));
    if (issues.length) notes.push(`DEOS design lint for ${rel}:\n` + issues.slice(0, 12).map((i) => `  L${i.line} [${i.severity}] ${i.rule}: ${i.message}`).join('\n') + (issues.length > 12 ? `\n  … ${issues.length - 12} more (bin/deos lint ${rel})` : ''));
  }
  if (notes.length) emit({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: notes.join('\n\n') } });
});
