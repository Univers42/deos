// Write scopes per agent role: the generator never certifies itself; reviewers never touch what they review.
// Paths are matched relative to the repo root. `null` = unrestricted (the main session / a human).
import path from 'node:path';
import { ROOT, SITES_DIR, classifyPath } from './paths.ts';

type Rule = { allow: RegExp[]; deny?: RegExp[]; why: string };
const S = 'sites/[a-z0-9-]+';
const DESIGN_DOCS = `${S}/design/[A-Z_]+\\.md$`;

export const SCOPES: Record<string, Rule> = {
  'creative-director': { allow: [new RegExp(`^${S}/design/`), /^\.design-engineering\/references\//], deny: [new RegExp(`^${S}/design/(tokens\\.json|reviews/|reports/)`)], why: 'owns direction docs, concepts and reference analyses' },
  'ux-architect': { allow: [new RegExp(`^${S}/design/`)], deny: [new RegExp(`^${S}/design/(tokens\\.json|reviews/|reports/|ART_DIRECTION\\.md|BRAND_DIRECTION\\.md|DESIGN_SYSTEM\\.md)`)], why: 'owns brief, personas, sitemap, flows, page specs' },
  'visual-designer': { allow: [new RegExp(`^${S}/design/`)], deny: [new RegExp(`^${S}/design/(reviews/|reports/)`)], why: 'owns DESIGN_SYSTEM.md, tokens.json and the specimen' },
  'motion-designer': { allow: [new RegExp(`^${S}/(?!design/)`), new RegExp(`^${S}/design/INTERACTIONS\\.md$`)], deny: [new RegExp(`^${S}/design/tokens\\.json$`)], why: 'owns INTERACTIONS.md and motion code' },
  'asset-director': { allow: [new RegExp(`^${S}/design/(assets/|ASSET_PLAN\\.md$|concepts/)`), new RegExp(`^${S}/(public|src/assets)/`)], why: 'owns the asset plan, sources, renders and licences' },
  'design-engineer': { allow: [new RegExp(`^${S}/(?!design/)`), new RegExp(`^${S}/design/(TECHNICAL_SPEC\\.md|IMPLEMENTATION_PLAN\\.md|contracts/)`)], why: 'owns app code, technical spec, plan and section contracts — never design docs, tokens or reviews' },
  'performance-engineer': { allow: [new RegExp(`^${S}/(?!design/)`), new RegExp(`^${S}/design/reports/perf-`)], why: 'owns performance fixes and perf reports' },
  'visual-critic': { allow: [new RegExp(`^${S}/design/reviews/`)], why: 'writes reviews only — never the work it judges' },
  'qa-engineer': { allow: [new RegExp(`^${S}/design/reports/qa-`)], why: 'writes QA reports only — never the work it tests' },
};

export function normalizeAgent(agentType: string | undefined | null): string | null {
  if (!agentType) return null;
  return agentType.split(':').pop()!.trim();
}

/** null = allowed; string = reason for denial. */
export function checkScope(agentType: string | undefined | null, absFile: string): string | null {
  const role = normalizeAgent(agentType);
  if (!role || !SCOPES[role]) return null;
  const abs = path.resolve(absFile);
  const inSites = path.relative(SITES_DIR, abs);
  // Scope rules are written against `sites/<site>/…`, wherever the sites folder actually lives.
  const rel = (!inSites.startsWith('..') && !path.isAbsolute(inSites) ? path.join('sites', inSites) : path.relative(ROOT, abs)).split(path.sep).join('/');
  const rule = SCOPES[role];
  const ok = rule.allow.some((r) => r.test(rel)) && !(rule.deny ?? []).some((r) => r.test(rel));
  return ok ? null : `${role} may not write ${rel} — it ${rule.why}. Hand this change to the owning agent (see AGENT_GUIDE.md).`;
}

export { classifyPath, SITES_DIR, DESIGN_DOCS };
