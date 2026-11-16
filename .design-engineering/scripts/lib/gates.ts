// Machine-checked phase gates. Each gate returns every check (not just the first failure),
// so an agent sees the whole path to green.
import fs from 'node:fs';
import path from 'node:path';
import { designDir, siteDir, NON_SOURCE_DIRS } from './paths.ts';
import { loadState, approvalStatus, type SiteState } from './state.ts';
import { loadBank, loadDiscovery, unresolvedVague, type Discovery } from './discovery.ts';
import { readJson, mtimeMs, newestMtime } from './fsx.ts';
import { checkTokens } from './tokens.ts';
import { checkSignature } from './signature.ts';

/** advisory: the check is reported (WARN) but not enforced for this site, e.g. a gate the site predates. */
export type Check = { name: string; ok: boolean; detail: string; advisory?: boolean };
export type GateResult = { gate: string; ok: boolean; checks: Check[] };
export const GATES = ['discovery', 'direction', 'system', 'build', 'ship'] as const;
export type Gate = (typeof GATES)[number];

const approved = (s: SiteState, doc: string): Check => {
  const st = approvalStatus(s, doc);
  const hint = st === 'stale' ? ' (edited after approval — re-approve)' : st === 'missing' ? ' (file missing)' : st === 'unapproved' ? ' (needs human approval: deos approve)' : '';
  return { name: `${doc} approved`, ok: st === 'approved', detail: st + hint };
};

function discoveryChecks(site: string, stagesNeeded: number[]): Check[] {
  const { bank, protocol } = loadBank();
  const d: Discovery = loadDiscovery(site);
  const coreMissing = bank.filter((q) => q.tier === 'core' && !d.answers[String(q.id)]);
  const coreAssumed = bank.filter((q) => q.tier === 'core' && d.answers[String(q.id)]?.source === 'assumed');
  const vague = unresolvedVague(bank, d, protocol);
  const unconfirmed = stagesNeeded.filter((n) => !d.stages[String(n)]?.confirmed);
  return [
    { name: 'core questions answered', ok: coreMissing.length === 0, detail: coreMissing.length ? `missing: ${coreMissing.map((q) => '#' + q.id).join(', ')}` : `${bank.filter((q) => q.tier === 'core').length}/${bank.filter((q) => q.tier === 'core').length}` },
    { name: 'vague answers followed up', ok: vague.length === 0, detail: vague.length ? vague.map((v) => `#${v.id}: ${v.terms.join('/')}`).join('; ') : 'none pending' },
    { name: 'assumptions approved by human', ok: coreAssumed.length === 0 || !!d.assumptionsApproved, detail: coreAssumed.length ? `${coreAssumed.length} core answers are assumptions${d.assumptionsApproved ? ' (approved)' : ' — run: deos discovery approve-assumptions'}` : 'no core assumptions' },
    { name: `stages ${stagesNeeded.join(',')} confirmed`, ok: unconfirmed.length === 0, detail: unconfirmed.length ? `unconfirmed: ${unconfirmed.join(', ')}` : 'all confirmed' },
  ];
}

export function newestSourceEdit(site: string, s: SiteState): number {
  const root = path.join(siteDir(site), s.appDir);
  return newestMtime(root, NON_SOURCE_DIRS).mtimeMs;
}

export function evaluateGate(site: string, gate: Gate): GateResult {
  const s = loadState(site);
  const { protocol } = loadBank();
  const checks: Check[] = [];
  const dd = designDir(site);
  const add = (...c: Check[]) => checks.push(...c);

  if (gate === 'discovery' || gate === 'direction' || gate === 'system' || gate === 'build' || gate === 'ship') {
    add(...discoveryChecks(site, gate === 'build' || gate === 'ship' ? protocol.gate.confirmedStagesBeforeBuild : protocol.gate.confirmedStagesBeforeDirection));
  }
  if (gate === 'direction' || gate === 'system' || gate === 'build' || gate === 'ship') {
    add(approved(s, 'PROJECT_BRIEF.md'));
    const refs = fs.existsSync(path.join(dd, 'references')) ? fs.readdirSync(path.join(dd, 'references')).filter((f) => f.endsWith('.md')) : [];
    add({ name: '≥ 3 reference analyses', ok: refs.length >= 3, detail: `${refs.length} in design/references/` });
  }
  if (gate === 'system' || gate === 'build' || gate === 'ship') {
    add(approved(s, 'BRAND_DIRECTION.md'), approved(s, 'ART_DIRECTION.md'));
  }
  if (gate === 'build' || gate === 'ship') {
    add(approved(s, 'SITEMAP.md'), approved(s, 'PAGE_SPECIFICATIONS.md'), approved(s, 'DESIGN_SYSTEM.md'));
    const tokFile = path.join(dd, 'tokens.json');
    if (!fs.existsSync(tokFile)) add({ name: 'tokens.json valid', ok: false, detail: 'design/tokens.json missing' });
    else {
      const errors = checkTokens(readJson(tokFile)).issues.filter((i) => i.level === 'error');
      add({ name: 'tokens.json valid', ok: errors.length === 0, detail: errors.length ? errors.map((e) => e.message).join('; ') : 'no errors' });
      const built = path.join(dd, 'build', 'tokens.css');
      add({ name: 'tokens built after last edit', ok: mtimeMs(built) >= mtimeMs(tokFile), detail: fs.existsSync(built) ? (mtimeMs(built) >= mtimeMs(tokFile) ? 'fresh' : 'stale — run: deos tokens build') : 'not built — run: deos tokens build' });
    }
    add(checkSignature(site, s));
    add({ name: 'INTERACTIONS.md written', ok: fs.existsSync(path.join(dd, 'INTERACTIONS.md')), detail: fs.existsSync(path.join(dd, 'INTERACTIONS.md')) ? 'present' : 'missing' });
  }
  if (gate === 'ship') {
    const lastEdit = newestSourceEdit(site, s);
    const v = s.lastVerify;
    add({ name: 'verification after last UI edit', ok: !!v && Date.parse(v.at) >= lastEdit, detail: v ? `last verify ${v.at}; last source edit ${new Date(lastEdit).toISOString()}` : 'never verified — run: deos verify ' + site });
    add({ name: 'verification clean', ok: !!v?.ok, detail: v ? (v.ok ? 'no floor violations' : `violations in ${v.receipt}`) : 'n/a' });
    const card = v ? path.join(dd, 'reports', `scorecard-${v.runId}.json`) : '';
    const sc = card && fs.existsSync(card) ? readJson<any>(card) : null;
    add({ name: 'scorecard for verified run', ok: !!sc, detail: sc ? `${sc.total}/${sc.max} (${sc.band})` : 'missing — run /design-review then deos score' });
    add({ name: 'all floors met', ok: !!sc && sc.floorsFailed?.length === 0, detail: sc ? (sc.floorsFailed?.length ? sc.floorsFailed.join('; ') : 'met') : 'n/a' });
    add({ name: 'score coverage complete', ok: !!sc && sc.coverage === 1, detail: sc ? `${Math.round(sc.coverage * 100)}% of criteria scored` : 'n/a' });
    add(approved(s, 'ACCEPTANCE_CRITERIA.md'));
  }
  return { gate, ok: checks.every((c) => c.ok), checks };
}
