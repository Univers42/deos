// Critic-review validation and the weighted 100-point scorecard.
import fs from 'node:fs';
import path from 'node:path';
import { EVAL_DIR } from './paths.ts';
import { readJson } from './fsx.ts';
import type { Finding, PerfResult, BuildResult, InteractResult } from './findings.ts';
import type { Manifest } from './capture.ts';

export type Criterion = { id: string; category: string; weight: number; source: 'critic' | 'deterministic'; floor?: number; question: string; anchors?: Record<string, string> };
export type Rubric = { version: number; criteria: Criterion[]; bands: Array<{ min: number; label: string }>; bandNote: string };
export const loadRubric = (): Rubric => readJson<Rubric>(path.join(EVAL_DIR, 'rubric.json'));

export type Evidence = { shot: string; region?: string; observation?: string };
export type Review = {
  site: string; runId: string; critic?: string; rubricVersion?: number;
  scores: Record<string, { score: number; evidence: Evidence[]; ceiling?: string }>;
  findings: Array<{ id: string; severity: 'P0' | 'P1' | 'P2' | 'P3'; criterion: string; title: string; observed: string; expected: string; evidence: Evidence[]; recommendation: string; effort?: string }>;
  preserve: string[];
  templateTells?: Array<{ id: string; verdict: 'intentional' | 'defect'; note: string }>;
  verdict: 'refine' | 'pivot' | 'ship-candidate';
  summary?: string;
};

/** Validate a critic review against the rubric and the run it claims to review. Returns error strings. */
export function validateReview(r: Review, runDir: string, rubric = loadRubric(), auditTells: string[] = []): string[] {
  const errs: string[] = [];
  const critic = rubric.criteria.filter((c) => c.source === 'critic');
  const shotExists = (s: string) => !!s && fs.existsSync(path.join(runDir, s));
  if (!fs.existsSync(path.join(runDir, 'manifest.json'))) errs.push(`run ${r.runId} has no manifest at ${runDir}`);
  for (const c of critic) {
    const s = r.scores?.[c.id];
    if (!s) { errs.push(`missing score for "${c.id}"`); continue; }
    if (typeof s.score !== 'number' || s.score < 0 || s.score > 10 || Math.round(s.score * 2) !== s.score * 2) errs.push(`${c.id}: score must be 0–10 in steps of 0.5`);
    if (!Array.isArray(s.evidence) || !s.evidence.length) errs.push(`${c.id}: needs at least one evidence entry`);
    for (const e of s.evidence ?? []) {
      if (!shotExists(e.shot)) errs.push(`${c.id}: evidence shot not found in run: ${e.shot}`);
      if (!e.observation || e.observation.trim().length < 15) errs.push(`${c.id}: evidence observation too thin (≥ 15 chars describing what is visible)`);
    }
    if (s.score >= 8 && !(s.ceiling && s.ceiling.trim().length >= 15)) errs.push(`${c.id}: scores ≥ 8 must state the ceiling (what keeps it from the next level)`);
    if (s.score <= 4 && !r.findings?.some((f) => f.criterion === c.id)) errs.push(`${c.id}: scores ≤ 4 must be backed by at least one finding`);
    const p0 = r.findings?.some((f) => f.criterion === c.id && f.severity === 'P0');
    if (p0 && s.score > 6) errs.push(`${c.id}: has a P0 finding but scores ${s.score} — a criterion with a P0 cannot exceed 6`);
  }
  if (!Array.isArray(r.findings) || r.findings.length < 3) errs.push('at least 3 findings are required (every site has improvements; leniency guard)');
  const ids = new Set(critic.map((c) => c.id).concat(rubric.criteria.map((c) => c.id)));
  for (const f of r.findings ?? []) {
    if (!['P0', 'P1', 'P2', 'P3'].includes(f.severity)) errs.push(`${f.id}: severity must be P0–P3`);
    if (!ids.has(f.criterion)) errs.push(`${f.id}: unknown criterion "${f.criterion}"`);
    for (const k of ['title', 'observed', 'expected', 'recommendation'] as const) if (!f[k] || String(f[k]).trim().length < 8) errs.push(`${f.id}: "${k}" is missing or too short`);
    if (!f.evidence?.length) errs.push(`${f.id}: needs evidence`);
    for (const e of f.evidence ?? []) if (!shotExists(e.shot)) errs.push(`${f.id}: evidence shot not found in run: ${e.shot}`);
  }
  if (!Array.isArray(r.preserve) || !r.preserve.length) errs.push('"preserve" must list what works and must not change');
  if (!['refine', 'pivot', 'ship-candidate'].includes(r.verdict)) errs.push('verdict must be refine | pivot | ship-candidate');
  for (const t of auditTells) if (!r.templateTells?.some((x) => x.id === t)) errs.push(`template tell "${t}" flagged by audit is not addressed in templateTells (intentional or defect?)`);
  const p0Count = r.findings?.filter((f) => f.severity === 'P0').length ?? 0;
  if (r.verdict === 'ship-candidate' && p0Count) errs.push('verdict ship-candidate is not allowed with open P0 findings');
  return errs;
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const has = (fs_: Finding[], check: string, criterion?: string) => fs_.some((f) => f.check === check || (criterion !== undefined && f.check.startsWith(check) && f.criterion === criterion));

/** Deterministic criterion score in 0..weight, or null when there is no data (SKIP). */
export function deterministicScore(id: string, weight: number, ctx: { findings: Finding[]; manifest: Manifest; interact?: InteractResult | null; perf?: PerfResult | null; build?: BuildResult | null; tokensDeclared: boolean }): { points: number | null; notes: string[] } {
  const F = ctx.findings, notes: string[] = [];
  const pen = (cond: boolean, p: number, why: string) => { if (cond) { notes.push(`−${p} ${why}`); return p; } return 0; };
  const mobile = ctx.manifest.viewports.find((v) => v.name === 'mobile')?.measure;
  switch (id) {
    case 'readability': {
      let p = weight;
      p -= pen(has(F, 'axe:color-contrast'), 2, 'text contrast failures');
      p -= pen(has(F, 'clipped-text'), 1, 'clipped text');
      p -= pen(has(F, 'long-lines'), 0.5, 'long line lengths');
      p -= pen(has(F, 'upscaled-images'), 0.5, 'blurry upscaled images');
      p -= pen(!!mobile && mobile.census.bodySize < 15.5, 1, `mobile body text ${mobile?.census.bodySize}px < 16px`);
      return { points: clamp(p, 0, weight), notes };
    }
    case 'responsive': {
      let p = weight;
      p -= pen(has(F, 'horizontal-overflow'), 3, 'horizontal overflow');
      p -= pen(has(F, 'tap-targets'), 1.5, 'small touch targets');
      p -= pen(has(F, 'sticky-obstruction'), 1, 'sticky obstruction');
      p -= pen(has(F, 'mobile-nav-broken'), 3, 'mobile navigation broken');
      return { points: clamp(p, 0, weight), notes };
    }
    case 'semantics': {
      let p = weight;
      for (const [c, v, why] of [['main-landmark', 1, 'main landmark'], ['missing-lang', 1, 'lang'], ['missing-title', 1, 'title'], ['missing-viewport-meta', 1, 'viewport meta'], ['h1-count', 0.5, 'h1 count'], ['heading-skips', 0.5, 'heading skips'], ['fake-controls', 1, 'fake controls'], ['missing-description', 0.25, 'meta description']] as Array<[string, number, string]>) p -= pen(has(F, c), v, why);
      return { points: clamp(p, 0, weight), notes };
    }
    case 'token_adherence': {
      if (!ctx.tokensDeclared) { notes.push('no tokens.json — SKIP'); return { points: null, notes }; }
      const ratios = ctx.manifest.viewports.map((v) => v.measure?.census.tokenAdherence.offTokenRatio).filter((x): x is number => typeof x === 'number');
      if (!ratios.length) { notes.push('no census data — SKIP'); return { points: null, notes }; }
      const worst = Math.max(...ratios);
      let p = weight * (1 - clamp(worst / 0.25, 0, 1));
      notes.push(`worst off-token colour ratio ${(worst * 100).toFixed(1)}%`);
      const sizes = ctx.manifest.viewports.find((v) => v.name === 'desktop')?.measure?.census.unique.fontSizes ?? 0;
      p -= pen(sizes > 14, 1, `${sizes} distinct font sizes on desktop (> 14)`);
      p -= pen(has(F, 'off-token-radii'), 0.5, 'off-token radii');
      return { points: clamp(p, 0, weight), notes };
    }
    case 'runtime_health': {
      let p = weight;
      for (const [c, v] of [['console-errors', 3], ['page-errors', 3], ['interaction-errors', 2], ['hidden-content', 2], ['images-never-loaded', 2], ['placeholder-text', 2], ['placeholder-images', 2], ['failed-requests', 1], ['http-errors', 1], ['broken-images', 1], ['broken-links', 1]] as Array<[string, number]>) p -= pen(has(F, c), v, c);
      return { points: clamp(p, 0, weight), notes };
    }
    case 'build_quality': {
      if (!ctx.build || (ctx.build.build === 'skip' && ctx.build.lint === 'skip')) { notes.push('build/lint not run — SKIP (run deos verify --build)'); return { points: null, notes }; }
      let p = 0;
      if (ctx.build.build === 'pass') p += 4; else notes.push('build failed or skipped');
      if (ctx.build.lint === 'pass') p += 2; else notes.push(`lint ${ctx.build.lint}`);
      return { points: p * (weight / 6), notes };
    }
    case 'accessibility': {
      const seen = new Map<string, number>();
      for (const f of F.filter((f) => f.check.startsWith('axe:'))) {
        const impact = /\((critical|serious|moderate|minor),/.exec(f.message)?.[1] ?? 'minor';
        seen.set(f.check, { critical: 4, serious: 2.5, moderate: 1, minor: 0.5 }[impact]!);
      }
      let p = weight - Math.min(weight, [...seen.values()].reduce((a, b) => a + b, 0));
      if (seen.size) notes.push(`axe rules violated: ${[...seen.keys()].map((k) => k.slice(4)).join(', ')}`);
      p -= pen(has(F, 'focus-invisible'), 2, 'invisible focus');
      p -= pen(has(F, 'focus-hidden-element'), 1, 'focus on hidden elements');
      p -= pen(has(F, 'reduced-motion'), 1.5, 'reduced motion ignored');
      p -= pen(has(F, 'missing-alt'), 1, 'images without alt');
      if (!ctx.interact) notes.push('keyboard/reduced-motion not tested (run deos interact) — axe only');
      return { points: clamp(p, 0, weight), notes };
    }
    case 'performance': {
      const m = ctx.perf?.mobile?.score, d = ctx.perf?.desktop?.score;
      if (m === undefined && d === undefined) { notes.push('lighthouse not run — SKIP (run deos perf)'); return { points: null, notes }; }
      const s = m !== undefined && d !== undefined ? 0.6 * m + 0.4 * d : (m ?? d)!;
      notes.push(`lighthouse perf mobile ${m ?? 'n/a'} / desktop ${d ?? 'n/a'}`);
      return { points: weight * s, notes };
    }
  }
  return { points: null, notes: [`unknown deterministic criterion ${id}`] };
}

export type Scorecard = {
  site: string; runId: string; createdAt: string; total: number; max: 100; coverage: number; projected: number | null; band: string;
  floorsFailed: string[]; rows: Array<{ id: string; category: string; weight: number; source: string; points: number | null; score10: number | null; notes: string[] }>;
  categories: Record<string, { points: number; max: number }>;
  delta: { previousRunId: string; total: number; rows: Record<string, number> } | null;
  reviewVerdict: string | null; openP0: number; openP1: number;
};

export function computeScorecard(a: { site: string; runId: string; manifest: Manifest; findings: Finding[]; review: Review | null; interact?: InteractResult | null; perf?: PerfResult | null; build?: BuildResult | null; tokensDeclared: boolean; floors?: Partial<Record<string, number>>; previous?: Scorecard | null; deterministicFloorsFailed: string[] }, rubric = loadRubric()): Scorecard {
  const rows: Scorecard['rows'] = [];
  const floorsFailed = [...a.deterministicFloorsFailed];
  for (const c of rubric.criteria) {
    if (c.source === 'critic') {
      const s = a.review?.scores[c.id];
      const points = s ? (c.weight * s.score) / 10 : null;
      const floor = a.floors?.[c.id] ?? c.floor;
      if (s && floor !== undefined && s.score < floor) floorsFailed.push(`${c.id} ${s.score} < floor ${floor}`);
      rows.push({ id: c.id, category: c.category, weight: c.weight, source: 'critic', points, score10: s?.score ?? null, notes: s ? [] : ['no critic review — SKIP (run /design-review)'] });
    } else {
      const { points, notes } = deterministicScore(c.id, c.weight, a);
      const score10 = points === null ? null : Math.round((points / c.weight) * 100) / 10;
      const floor = a.floors?.[c.id] ?? c.floor;
      if (score10 !== null && floor !== undefined && score10 < floor) floorsFailed.push(`${c.id} ${score10} < floor ${floor}`);
      rows.push({ id: c.id, category: c.category, weight: c.weight, source: 'deterministic', points: points === null ? null : Math.round(points * 10) / 10, score10, notes });
    }
  }
  const scored = rows.filter((r) => r.points !== null);
  const total = Math.round(scored.reduce((s, r) => s + (r.points as number), 0) * 10) / 10;
  const scoredWeight = scored.reduce((s, r) => s + r.weight, 0);
  const coverage = Math.round((scoredWeight / 100) * 1000) / 1000;
  const categories: Scorecard['categories'] = {};
  for (const r of rows) { const c = (categories[r.category] ??= { points: 0, max: 0 }); c.max += r.weight; c.points = Math.round((c.points + (r.points ?? 0)) * 10) / 10; }
  const band = coverage < 1 ? `Incomplete — ${Math.round(coverage * 100)}% of criteria scored` : floorsFailed.length ? 'Fails floors — not shippable' : rubric.bands.find((b) => total >= b.min)!.label;
  const delta = a.previous ? { previousRunId: a.previous.runId, total: Math.round((total - a.previous.total) * 10) / 10, rows: Object.fromEntries(rows.map((r) => [r.id, Math.round(((r.points ?? 0) - (a.previous!.rows.find((p) => p.id === r.id)?.points ?? 0)) * 10) / 10])) } : null;
  return {
    site: a.site, runId: a.runId, createdAt: new Date().toISOString(), total, max: 100, coverage, projected: scoredWeight ? Math.round((total / scoredWeight) * 1000) / 10 : null, band, floorsFailed, rows, categories, delta,
    reviewVerdict: a.review?.verdict ?? null,
    openP0: a.review?.findings.filter((f) => f.severity === 'P0').length ?? 0,
    openP1: a.review?.findings.filter((f) => f.severity === 'P1').length ?? 0,
  };
}

export function scorecardMarkdown(s: Scorecard, findings: Finding[], review: Review | null, rubric = loadRubric()): string {
  const L: string[] = [];
  const fmt = (n: number | null) => (n === null ? 'SKIP' : String(n));
  L.push(`# Scorecard — ${s.site} · run ${s.runId}`, '', `**${s.total} / 100** · ${s.band}${s.projected !== null && s.coverage < 1 ? ` · projected ${s.projected} if the rest scores alike` : ''}`, '');
  if (s.delta) L.push(`Δ vs ${s.delta.previousRunId}: **${s.delta.total >= 0 ? '+' : ''}${s.delta.total}**`, '');
  L.push(s.floorsFailed.length ? `**Floors failed:** ${s.floorsFailed.join('; ')}` : 'All hard floors met.', '', `> ${rubric.bandNote}`, '');
  L.push('| Criterion | Category | Source | Weight | Points | /10 | Δ | Notes |', '|---|---|---|---|---|---|---|---|');
  for (const r of s.rows) L.push(`| ${r.id} | ${r.category} | ${r.source} | ${r.weight} | ${fmt(r.points)} | ${fmt(r.score10)} | ${s.delta ? (s.delta.rows[r.id] >= 0 ? '+' : '') + s.delta.rows[r.id] : ''} | ${r.notes.join('; ').replace(/\|/g, '\\|')} |`);
  L.push('', '| Category | Points | Max |', '|---|---|---|');
  for (const [k, v] of Object.entries(s.categories)) L.push(`| ${k} | ${v.points} | ${v.max} |`);
  if (review) {
    L.push('', `## Visual critic — verdict: ${review.verdict}`, '', review.summary ?? '', '', '### Findings');
    for (const f of review.findings) L.push(`- **${f.severity} · ${f.criterion} · ${f.title}** — observed: ${f.observed} · expected: ${f.expected} · fix: ${f.recommendation} (${f.evidence.map((e) => e.shot + (e.region ? `#${e.region}` : '')).join(', ')})`);
    L.push('', '### Preserve (do not change)', ...review.preserve.map((p) => `- ${p}`));
  }
  L.push('', '## Deterministic findings');
  if (!findings.length) L.push('- none');
  for (const f of findings) L.push(`- **${f.severity}** \`${f.check}\` (${f.criterion}; ${f.viewports.join(', ')}): ${f.message}`);
  return L.join('\n') + '\n';
}
