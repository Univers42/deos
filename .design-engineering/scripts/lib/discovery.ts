// Deterministic discovery interview: parse the bank, serve batches in protocol order, record answers.
import fs from 'node:fs';
import path from 'node:path';
import { DISCOVERY_DIR, designDir, UsageError } from './paths.ts';
import { readJson, writeJson } from './fsx.ts';

export type Tier = 'core' | 'standard' | 'deep';
export type Question = { id: number; section: string; sectionTitle: string; text: string; tier: Tier; stage: number };
export type Source = 'user' | 'inferred' | 'assumed';
export type Answer = { answer: string; source: Source; at: string; followups?: Array<{ question: string; answer: string; at: string }> };
export type Discovery = {
  depth: 'express' | 'standard' | 'deep';
  answers: Record<string, Answer>;
  stages: Record<string, { confirmed: boolean; at: string; summary?: string }>;
  assumptionsApproved?: { at: string; by: string };
};
export type Protocol = {
  batch: { min: number; max: number };
  depths: Record<string, Tier[]>;
  stages: Array<{ id: number; name: string; sections: string[]; outputs: string[] }>;
  core: number[];
  standard: number[];
  inferableFromRepo: number[];
  vagueTerms: string[];
  gate: { confirmedStagesBeforeDirection: number[]; confirmedStagesBeforeBuild: number[] };
};

export const loadProtocol = (dir = DISCOVERY_DIR): Protocol => readJson<Protocol>(path.join(dir, 'protocol.json'));

export function parseBank(markdown: string, protocol: Protocol): Question[] {
  const sectionStage = new Map<string, number>();
  for (const st of protocol.stages) for (const sec of st.sections) sectionStage.set(sec, st.id);
  const core = new Set(protocol.core), standard = new Set(protocol.standard);
  const out: Question[] = [];
  let section = '', title = '';
  for (const line of markdown.split('\n')) {
    const h = line.match(/^##\s+([A-Z])\.\s+(.+?)\s*$/);
    if (h) { section = h[1]; title = h[2]; continue; }
    if (/^#\s/.test(line) && !/^#\s+[12]\./.test(line)) { section = ''; continue; } // stop at sections 3+ (protocol prose)
    const q = line.match(/^(\d+)\.\s+(.+?)\s*$/);
    if (q && section && sectionStage.has(section)) {
      const id = Number(q[1]);
      out.push({ id, section, sectionTitle: title, text: q[2], stage: sectionStage.get(section)!, tier: core.has(id) ? 'core' : standard.has(id) ? 'standard' : 'deep' });
    }
  }
  return out;
}

export function loadBank(dir = DISCOVERY_DIR): { bank: Question[]; protocol: Protocol } {
  const protocol = loadProtocol(dir);
  const bank = parseBank(fs.readFileSync(path.join(dir, 'questionnaire.md'), 'utf8'), protocol);
  return { bank, protocol };
}

export const discoveryPath = (site: string) => path.join(designDir(site), 'discovery.json');

export function loadDiscovery(site: string): Discovery {
  return readJson<Discovery>(discoveryPath(site), { depth: 'standard', answers: {}, stages: {} });
}
export const saveDiscovery = (site: string, d: Discovery) => writeJson(discoveryPath(site), d);

export function inDepth(q: Question, d: Discovery, p: Protocol): boolean {
  return (p.depths[d.depth] ?? p.depths.standard).includes(q.tier);
}

export function currentStage(d: Discovery, p: Protocol): number | null {
  for (const st of p.stages) if (!d.stages[String(st.id)]?.confirmed) return st.id;
  return null;
}

/** Next unanswered questions for a stage, in bank order, within the chosen depth. */
export function nextBatch(bank: Question[], d: Discovery, p: Protocol, stage?: number, max = p.batch.max): Question[] {
  const st = stage ?? currentStage(d, p);
  if (st === null) return [];
  return bank.filter((q) => q.stage === st && inDepth(q, d, p) && !d.answers[String(q.id)]).slice(0, max);
}

export function vagueTermsIn(text: string, p: Protocol): string[] {
  const lower = ` ${text.toLowerCase()} `;
  // A term inside a hyphenated compound ("licence-clean", "pixel-perfect") is not a vague adjective,
  // unless the listed term is itself hyphenated ("high-end").
  return p.vagueTerms.filter((t) => {
    const esc = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const edge = t.includes('-') ? '[^a-z0-9]' : '[^a-z0-9-]';
    return new RegExp(`${edge}${esc}${edge}`).test(lower);
  });
}

/** User answers that lean on a vague word ("premium", "modern"…) without a recorded follow-up. */
export function unresolvedVague(bank: Question[], d: Discovery, p: Protocol, tiers: Tier[] = ['core']): Array<{ id: number; terms: string[] }> {
  const ids = new Set(bank.filter((q) => tiers.includes(q.tier)).map((q) => String(q.id)));
  const out: Array<{ id: number; terms: string[] }> = [];
  for (const [id, a] of Object.entries(d.answers)) {
    if (!ids.has(id) || a.source !== 'user' || a.followups?.length) continue;
    const terms = vagueTermsIn(a.answer, p);
    if (terms.length) out.push({ id: Number(id), terms });
  }
  return out;
}

export function record(site: string, bank: Question[], qid: number, answer: string, source: Source, followup?: string): Answer {
  if (!bank.some((q) => q.id === qid)) throw new UsageError(`no question #${qid} in the bank`);
  if (!answer.trim()) throw new UsageError('answer is empty');
  if (!['user', 'inferred', 'assumed'].includes(source)) throw new UsageError(`source must be user|inferred|assumed, got ${source}`);
  const d = loadDiscovery(site);
  const now = new Date().toISOString();
  const key = String(qid);
  if (followup) {
    const prev = d.answers[key];
    if (!prev) throw new UsageError(`record the main answer to #${qid} before its follow-up`);
    (prev.followups ??= []).push({ question: followup, answer, at: now });
  } else {
    d.answers[key] = { ...d.answers[key], answer, source, at: now };
  }
  saveDiscovery(site, d);
  return d.answers[key];
}

export function confirmStage(site: string, bank: Question[], p: Protocol, stage: number, summary?: string): void {
  const d = loadDiscovery(site);
  const missing = bank.filter((q) => q.stage === stage && inDepth(q, d, p) && !d.answers[String(q.id)]);
  if (missing.length) throw new UsageError(`stage ${stage} still has ${missing.length} unanswered question(s): ${missing.map((q) => '#' + q.id).join(', ')}`);
  const vague = unresolvedVague(bank.filter((q) => q.stage === stage), d, p, ['core', 'standard', 'deep']);
  if (vague.length) throw new UsageError(`stage ${stage} has vague answers that need a follow-up first: ${vague.map((v) => `#${v.id} (${v.terms.join(', ')})`).join('; ')}`);
  d.stages[String(stage)] = { confirmed: true, at: new Date().toISOString(), summary };
  saveDiscovery(site, d);
}

export function progress(bank: Question[], d: Discovery, p: Protocol) {
  return p.stages.map((st) => {
    const qs = bank.filter((q) => q.stage === st.id && inDepth(q, d, p));
    const answered = qs.filter((q) => d.answers[String(q.id)]);
    const by = (s: Source) => answered.filter((q) => d.answers[String(q.id)].source === s).length;
    return { stage: st.id, name: st.name, total: qs.length, answered: answered.length, user: by('user'), inferred: by('inferred'), assumed: by('assumed'), confirmed: !!d.stages[String(st.id)]?.confirmed };
  });
}
