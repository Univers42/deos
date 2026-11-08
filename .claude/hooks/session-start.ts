// SessionStart: inject a compact DEOS status (≤ 10k chars) so every session starts from facts.
import fs from 'node:fs';
import path from 'node:path';
import { guarded } from './_io.ts';
import { SITES_DIR, reportsDir } from '../../.design-engineering/scripts/lib/paths.ts';
import { listSites, loadState } from '../../.design-engineering/scripts/lib/state.ts';
import { evaluateGate, GATES, newestSourceEdit } from '../../.design-engineering/scripts/lib/gates.ts';
import { expectedExecutable } from '../../.design-engineering/scripts/lib/browser.ts';

await guarded(async () => {
  const L: string[] = ['## DEOS status (auto-injected by SessionStart hook)'];
  const exe = expectedExecutable();
  if (!exe || !fs.existsSync(exe)) L.push('⚠ Playwright Chromium build missing — run `npx playwright install chromium` (bin/deos doctor).');
  const sites = listSites(SITES_DIR);
  if (!sites.length) L.push('No sites yet. Start one with `/new-site <name>` (or `bin/deos new <name>`).');
  for (const site of sites) {
    const s = loadState(site);
    const open = GATES.filter((g) => evaluateGate(site, g).ok);
    const fresh = s.lastVerify && Date.parse(s.lastVerify.at) >= newestSourceEdit(site, s);
    const cards = fs.existsSync(reportsDir(site)) ? fs.readdirSync(reportsDir(site)).filter((f) => /^scorecard-.*\.json$/.test(f)).sort() : [];
    const card = cards.length ? JSON.parse(fs.readFileSync(path.join(reportsDir(site), cards.at(-1)!), 'utf8')) : null;
    L.push(`- **${site}** · gates open: ${open.join(', ') || 'none'} · verification: ${s.lastVerify ? (fresh ? 'fresh' : 'STALE') : 'never'} · score: ${card ? `${card.total}/100 (${card.band})` : '—'}`);
  }
  L.push('Commands: `bin/deos help`. Workflows: /discovery → /design-research → /creative-direction → /ux-architecture → /design-system → /build-website → /design-review → /visual-refinement → /ship.');
  process.stdout.write(L.join('\n').slice(0, 9500) + '\n');
});
