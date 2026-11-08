// Stop / SubagentStop: no "done" on UI work without a fresh render; the critic must leave a valid review.
import fs from 'node:fs';
import path from 'node:path';
import { readInput, emit, guarded } from './_io.ts';
import { SITES_DIR, designDir } from '../../.design-engineering/scripts/lib/paths.ts';
import { listSites, loadState } from '../../.design-engineering/scripts/lib/state.ts';
import { normalizeAgent } from '../../.design-engineering/scripts/lib/scopes.ts';

await guarded(async () => {
  const input = readInput();
  if (input.stop_hook_active) return; // one reminder per stop; never loop
  const role = normalizeAgent(input.agent_type);
  const block = (reason: string) => emit({ decision: 'block', reason });

  if (input.hook_event_name === 'SubagentStop' && role === 'visual-critic') {
    const recent = listSites(SITES_DIR).map((s) => loadState(s)).filter((s) => s.lastReview && Date.now() - Date.parse(s.lastReview.at) < 3 * 3600_000);
    if (!recent.length) block('visual-critic: no validated review recorded in the last 3h. Write the review JSON to sites/<site>/design/reviews/review-<runId>.json and run `bin/deos critique validate <site> <file>` until it passes.');
    return;
  }
  if (input.hook_event_name === 'SubagentStop' && role && !['design-engineer', 'motion-designer', 'performance-engineer'].includes(role)) return;

  const stale: string[] = [];
  for (const site of listSites(SITES_DIR)) {
    const s = loadState(site);
    if (!s.enforce.stopVerify || !s.lastSourceEdit) continue;
    const edited = Date.parse(s.lastSourceEdit.at);
    const lastLook = Math.max(s.lastVerify ? Date.parse(s.lastVerify.at) : 0, captureTime(site));
    if (edited > lastLook) stale.push(`${site} (last edit ${s.lastSourceEdit.file} at ${s.lastSourceEdit.at.slice(11, 19)})`);
  }
  if (stale.length) block(`UI changed since it was last rendered: ${stale.join('; ')}. Never claim visual quality without looking: run \`bin/deos capture <site>\` (quick look) or \`bin/deos verify <site>\` (full check) and inspect the contact sheet / folds. If the dev server cannot run, say explicitly that the change is UNVERIFIED.`);
});

function captureTime(site: string): number {
  const d = path.join(designDir(site), 'runs');
  if (!fs.existsSync(d)) return 0;
  return Math.max(0, ...fs.readdirSync(d).map((r) => { try { return fs.statSync(path.join(d, r, 'manifest.json')).mtimeMs; } catch { return 0; } }));
}
