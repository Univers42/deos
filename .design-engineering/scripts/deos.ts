#!/usr/bin/env node
// deos — Design Engineering OS command line. Agent-agnostic: any coding agent (or human) can drive it.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { parseArgs, parseSize, str, num, list, type Args } from './lib/args.ts';
import { c, mark, table } from './lib/log.ts';
import { ROOT, SITES_DIR, TEMPLATES_DIR, REFERENCES_DIR, designDir, siteDir, runDir, runsDir, reviewsDir, reportsDir, assertSiteName, UsageError } from './lib/paths.ts';
import { readJson, writeJson, writeText, timestampId, newestMtime, exists } from './lib/fsx.ts';
import { loadState, saveState, defaultState, siteExists, approve, approvalStatus, listSites, updateState } from './lib/state.ts';
import { loadBank, loadDiscovery, saveDiscovery, nextBatch, record, confirmStage, progress, currentStage, unresolvedVague, type Source } from './lib/discovery.ts';
import { evaluateGate, GATES, newestSourceEdit, type Gate } from './lib/gates.ts';
import { buildCss, checkTokens, resolve, flatten } from './lib/tokens.ts';
import { parseColor, toHex } from './lib/color.ts';
import { pickViewports } from './lib/browser.ts';
import { reachable, serveStatic } from './lib/server.ts';
import { deriveFindings, deterministicFloors, type Finding, type InteractResult, type PerfResult, type BuildResult } from './lib/findings.ts';
import { validateReview, computeScorecard, scorecardMarkdown, loadRubric, type Review, type Scorecard } from './lib/score.ts';
import { lintSource, isLintable } from './lib/lint.ts';

const HELP = `deos — Design Engineering OS

Environment   doctor [--json]
Sites         new <site> [--stack next] [--url http://localhost:3000]   ·   status [site]   ·   runs <site>
Discovery     discovery start <site> --depth express|standard|deep
              discovery next <site> [--stage N] [--max 8]
              discovery record <site> <qid> --answer "…" [--source user|inferred|assumed] [--followup "question asked"]
              discovery record <site> --file answers.json
              discovery confirm <site> <stage> [--summary "…"]   ·   discovery progress <site>
              discovery approve-assumptions <site> --by <name>
Approvals     approve <site> <DOC.md…> --by <name>   ·   gate <site> ${GATES.join('|')}
Tokens        tokens build <site>   ·   tokens check <site>
Render        capture <site> | --url <url> [--viewports desktop,mobile] [--folds 10] [--motion] [--full] [--freeze]
                       [--reduced-motion] [--no-sections] [--no-audit] [--axe key|all|none] [--label x] [--out dir]
                       [--hide-consent]  (third-party URLs only: hide cookie dialogs, never click them)
                       [--settle-cap 6000]  (pages exposing window.deosSettled(): max wait per shot for the scene to arrive)
              interact <site>|--url <url>   ·   perf <site>|--url <url> [--modes mobile,desktop]
              verify <site> [--build] [--perf] [--motion] [--pages /work/,/contact/] [--settle-cap 6000]   (capture+audit+interact → receipt; exit 2 on floor failure; pages default to state.pages)
              diff <site> <runA> <runB> [--target <section>]
Review        critique validate <site> <review.json>   ·   score <site> [--run <id>] [--review <file>]
Serve         serve <site> [--port 3000] [--dir out]   (static export at the site's appUrl)
References    refs capture <url> --name <slug> [--site <site>]
Assets        images optimize <in> --out <dir> [--widths 640,1024,1600,2400] [--formats avif,webp]
              frames extract <video> --out <dir> [--fps 24] [--width 1920] [--mobile-width 900] [--format webp] [--quality 72]
              frames encode <pngDir> --out <dir> [--width 1920] [--mobile-width 900] [--mobile-src <portraitPngDir>] [--every 1]
              frames render <scene.html|url> --out <dir> [--frames 120] [--size 1920x1080] [--transparent]
Asset first   media sheet <site> [--dir …] [--out …]   (signature-asset variants side by side for the critic)
Spec          spec export <site>   (one-file build spec: docs + approval state + signature asset + tokens + contracts)
Hygiene       lint <file…>   ·   checkpoint <site|harness|all> "<message>"
`;

const json = (a: Args) => a.json === true;
const out = (a: Args, data: unknown, human: () => void) => (json(a) ? console.log(JSON.stringify(data, null, 2)) : human());

function siteArg(a: Args, i = 1): string {
  const s = assertSiteName(a._[i]);
  if (!siteExists(s)) throw new UsageError(`unknown site "${s}" — create it with: deos new ${s}`);
  return s;
}

function latestRun(site: string): string | null {
  const d = runsDir(site);
  if (!fs.existsSync(d)) return null;
  const runs = fs.readdirSync(d).filter((r) => fs.existsSync(path.join(d, r, 'manifest.json'))).sort();
  return runs.at(-1) ?? null;
}

function tokenHints(site: string): { colors: string[]; radii: number[]; declared: boolean } {
  const f = path.join(designDir(site), 'tokens.json');
  if (!fs.existsSync(f)) return { colors: [], radii: [], declared: false };
  try {
    const toks = resolve(flatten(readJson(f)));
    const colors = toks.filter((t) => t.type === 'color').map((t) => parseColor(t.value)).filter(Boolean).map((cc) => toHex({ ...cc!, a: 1 }));
    const radii = toks.filter((t) => t.path[0].startsWith('radi')).map((t) => { const v = typeof t.value === 'object' && t.value ? (t.value as any).value : parseFloat(String(t.value)); return Number(v); }).filter((n) => isFinite(n));
    return { colors, radii, declared: true };
  } catch { return { colors: [], radii: [], declared: true }; }
}

async function targetUrl(a: Args, site?: string): Promise<string> {
  const url = str(a.url) ?? (site ? loadState(site).appUrl : undefined);
  if (!url) throw new UsageError('give a site or --url');
  if (!/^https?:|^file:/.test(url)) throw new UsageError(`unsupported URL: ${url}`);
  if (/^https?:/.test(url) && !(await reachable(url))) throw new UsageError(`${url} is not reachable — start the dev server first (e.g. cd sites/${site ?? '<site>'} && npm run dev)`);
  return url;
}

function printFindings(findings: Finding[], floors: string[]) {
  const sev = { blocker: c.err('BLOCKER'), major: c.warn('MAJOR  '), minor: c.cyan('minor  '), advisory: c.dim('advice ') };
  for (const f of findings) console.log(`  ${sev[f.severity]} ${f.check.padEnd(28)} ${c.dim(f.viewports.join(','))}  ${f.message}`);
  if (!findings.length) console.log(`  ${mark.pass} no deterministic findings`);
  console.log(floors.length ? `\n${mark.fail} floors failed: ${floors.join('; ')}` : `\n${mark.pass} all deterministic floors met`);
}

// ---------------------------------------------------------------- commands
const commands: Record<string, (a: Args) => Promise<number> | number> = {
  async doctor(a) {
    const { doctor } = await import('./lib/doctor.ts');
    const items = await doctor();
    out(a, items, () => {
      for (const tier of ['required', 'recommended', 'optional'] as const) {
        console.log(c.bold(`\n${tier.toUpperCase()}`));
        console.log(table(items.filter((i) => i.tier === tier).map((i) => [i.ok ? mark.pass : tier === 'required' ? mark.fail : tier === 'recommended' ? mark.warn : mark.skip, i.name, c.dim(i.version), i.ok ? c.dim(i.purpose) : `${i.purpose} → ${c.cyan(i.fix)}`])));
      }
    });
    return items.some((i) => i.tier === 'required' && !i.ok) ? 1 : 0;
  },

  new(a) {
    const site = assertSiteName(a._[1]);
    if (siteExists(site)) throw new UsageError(`site ${site} already exists`);
    const dd = designDir(site);
    fs.mkdirSync(dd, { recursive: true });
    const s = defaultState(site, str(a.stack, 'next'));
    if (str(a.url)) s.appUrl = str(a.url)!;
    if (str(a['app-dir'])) s.appDir = str(a['app-dir'])!;
    saveState(s);
    const tpl = path.join(TEMPLATES_DIR, 'project');
    if (fs.existsSync(tpl)) for (const f of fs.readdirSync(tpl)) {
      const text = fs.readFileSync(path.join(tpl, f), 'utf8').replaceAll('{{SITE}}', site).replaceAll('{{DATE}}', new Date().toISOString().slice(0, 10));
      writeText(path.join(dd, f), text);
    }
    for (const d of ['references', 'contracts', 'concepts', 'assets', 'reviews', 'reports', 'build']) fs.mkdirSync(path.join(dd, d), { recursive: true });
    writeText(path.join(dd, '.gitignore'), 'runs/\nassets/raw/\n');
    saveDiscovery(site, { depth: (str(a.depth) as any) ?? 'standard', answers: {}, stages: {} });
    console.log(`${mark.pass} created ${path.relative(ROOT, dd)} — next: deos discovery start ${site} --depth standard`);
    return 0;
  },

  status(a) {
    const sites = a._[1] ? [siteArg(a)] : listSites(SITES_DIR);
    const { bank, protocol } = loadBank();
    const data = sites.map((site) => {
      const s = loadState(site);
      const d = loadDiscovery(site);
      const docs = ['PROJECT_BRIEF.md', 'USER_PERSONAS.md', 'BRAND_DIRECTION.md', 'ART_DIRECTION.md', 'SITEMAP.md', 'USER_FLOWS.md', 'PAGE_SPECIFICATIONS.md', 'DESIGN_SYSTEM.md', 'INTERACTIONS.md', 'TECHNICAL_SPEC.md', 'IMPLEMENTATION_PLAN.md', 'ACCEPTANCE_CRITERIA.md', 'ASSET_PLAN.md'].map((doc) => ({ doc, status: approvalStatus(s, doc) }));
      const gates = Object.fromEntries(GATES.map((g) => [g, evaluateGate(site, g).ok]));
      const lastEdit = newestSourceEdit(site, s);
      const cards = fs.existsSync(reportsDir(site)) ? fs.readdirSync(reportsDir(site)).filter((f) => /^scorecard-.*\.json$/.test(f)).sort() : [];
      const card = cards.length ? readJson<Scorecard>(path.join(reportsDir(site), cards.at(-1)!)) : null;
      return {
        site, stack: s.stack, appUrl: s.appUrl, stage: currentStage(d, protocol), depth: d.depth, docs, gates,
        verifyFresh: !!s.lastVerify && Date.parse(s.lastVerify.at) >= lastEdit, lastVerify: s.lastVerify ?? null,
        score: card ? { total: card.total, band: card.band, runId: card.runId, floorsFailed: card.floorsFailed } : null,
        vague: unresolvedVague(bank, d, protocol).length,
      };
    });
    out(a, data, () => {
      if (!data.length) { console.log('no sites yet — deos new <site>'); return; }
      for (const s of data) {
        console.log(c.bold(`\n${s.site}`) + c.dim(` (${s.stack}, ${s.appUrl})`));
        console.log(`  discovery: depth ${s.depth}, current stage ${s.stage ?? 'complete'}${s.vague ? c.warn(`, ${s.vague} vague answer(s) need follow-up`) : ''}`);
        console.log('  gates: ' + Object.entries(s.gates).map(([g, ok]) => `${g} ${ok ? c.ok('✓') : c.err('✗')}`).join('  '));
        console.log('  docs: ' + s.docs.map((d) => `${d.doc.replace('.md', '')}:${d.status === 'approved' ? c.ok('approved') : d.status === 'stale' ? c.warn('stale') : d.status === 'missing' ? c.dim('—') : c.cyan('draft')}`).join('  '));
        console.log(`  verification: ${s.lastVerify ? `${s.lastVerify.runId} ${s.lastVerify.ok ? c.ok('clean') : c.err('floor failures')} ${s.verifyFresh ? c.ok('fresh') : c.warn('STALE — UI changed since')}` : c.dim('never')}`);
        console.log(`  score: ${s.score ? `${s.score.total}/100 — ${s.score.band}` : c.dim('none')}`);
      }
    });
    return 0;
  },

  runs(a) {
    const site = siteArg(a);
    const d = runsDir(site);
    const runs = fs.existsSync(d) ? fs.readdirSync(d).filter((r) => fs.existsSync(path.join(d, r, 'manifest.json'))).sort() : [];
    out(a, runs, () => console.log(runs.length ? runs.join('\n') : 'no runs'));
    return 0;
  },

  discovery(a) {
    const sub = a._[1];
    const site = (() => { const s = assertSiteName(a._[2]); if (!siteExists(s)) throw new UsageError(`unknown site "${s}"`); return s; })();
    const { bank, protocol } = loadBank();
    if (sub === 'start') {
      const d = loadDiscovery(site);
      const depth = str(a.depth, 'standard')!;
      if (!protocol.depths[depth]) throw new UsageError('depth must be express | standard | deep');
      d.depth = depth as any; saveDiscovery(site, d);
      const counts = protocol.stages.map((st) => bank.filter((q) => q.stage === st.id && protocol.depths[depth].includes(q.tier)).length);
      console.log(`${mark.pass} discovery depth "${depth}": ${counts.reduce((x, y) => x + y, 0)} questions over ${protocol.stages.length} stages (${counts.join(' / ')})`);
      console.log(`next: deos discovery next ${site}`);
      return 0;
    }
    if (sub === 'next') {
      const d = loadDiscovery(site);
      const stage = a.stage ? num(a.stage, 1) : currentStage(d, protocol);
      const batch = nextBatch(bank, d, protocol, stage ?? undefined, num(a.max, protocol.batch.max));
      const st = protocol.stages.find((x) => x.id === stage);
      out(a, { stage, stageName: st?.name, outputs: st?.outputs, questions: batch, inferable: batch.filter((q) => protocol.inferableFromRepo.includes(q.id)).map((q) => q.id) }, () => {
        if (stage === null) { console.log(`${mark.pass} all stages confirmed`); return; }
        if (!batch.length) { console.log(`stage ${stage} (${st?.name}): all questions answered — play back your understanding, then: deos discovery confirm ${site} ${stage}`); return; }
        console.log(c.bold(`Stage ${stage} — ${st?.name}`) + c.dim(`  → feeds ${st?.outputs.join(', ')}`));
        for (const q of batch) console.log(`  #${q.id} ${c.dim(`[${q.section} ${q.tier}]`)} ${q.text}${protocol.inferableFromRepo.includes(q.id) ? c.cyan('  (inferable from repo — confirm)') : ''}`);
      });
      return 0;
    }
    if (sub === 'record') {
      if (str(a.file)) {
        const data = readJson<Record<string, string | { answer: string; source?: Source }>>(str(a.file)!);
        let n = 0;
        for (const [k, v] of Object.entries(data)) { const o = typeof v === 'string' ? { answer: v } : v; record(site, bank, Number(k), o.answer, (o.source ?? str(a.source, 'user')) as Source); n++; }
        console.log(`${mark.pass} recorded ${n} answers`);
        return 0;
      }
      const qid = Number(a._[3]);
      const ans = record(site, bank, qid, str(a.answer) ?? '', (str(a.source, 'user')) as Source, str(a.followup));
      const vague = unresolvedVague(bank.filter((q) => q.id === qid), loadDiscovery(site), protocol, ['core', 'standard', 'deep']);
      console.log(`${mark.pass} #${qid} recorded (${ans.source})${vague.length ? c.warn(` — vague terms: ${vague[0].terms.join(', ')}; ask what they mean here, then record with --followup`) : ''}`);
      return 0;
    }
    if (sub === 'confirm') {
      confirmStage(site, bank, protocol, Number(a._[3]), str(a.summary));
      console.log(`${mark.pass} stage ${a._[3]} confirmed`);
      return 0;
    }
    if (sub === 'approve-assumptions') {
      const by = str(a.by); if (!by) throw new UsageError('--by <name> is required');
      const d = loadDiscovery(site); d.assumptionsApproved = { at: new Date().toISOString(), by }; saveDiscovery(site, d);
      console.log(`${mark.pass} assumptions approved by ${by}`);
      return 0;
    }
    if (sub === 'progress') {
      const d = loadDiscovery(site);
      const p = progress(bank, d, protocol);
      out(a, p, () => console.log(table([['stage', 'name', 'answered', 'user', 'inferred', 'assumed', 'confirmed'], ...p.map((r) => [String(r.stage), r.name, `${r.answered}/${r.total}`, String(r.user), String(r.inferred), String(r.assumed), r.confirmed ? c.ok('yes') : c.dim('no')])])));
      return 0;
    }
    throw new UsageError('discovery subcommands: start | next | record | confirm | progress | approve-assumptions');
  },

  approve(a) {
    const site = siteArg(a);
    const by = str(a.by);
    if (!by) throw new UsageError('--by <name> is required (approvals are attributed)');
    for (const doc of a._.slice(2)) { const ap = approve(site, doc, by); console.log(`${mark.pass} ${doc} approved by ${by} (sha ${ap.sha.slice(0, 10)})`); }
    return 0;
  },

  gate(a) {
    const site = siteArg(a);
    const g = a._[2] as Gate;
    if (!GATES.includes(g)) throw new UsageError(`gate must be one of ${GATES.join(', ')}`);
    const r = evaluateGate(site, g);
    out(a, r, () => {
      console.log(c.bold(`gate ${g} — ${r.ok ? c.ok('OPEN') : c.err('BLOCKED')}`));
      for (const ch of r.checks) console.log(`  ${ch.advisory ? mark.warn : ch.ok ? mark.pass : mark.fail} ${ch.name} ${c.dim('— ' + ch.detail)}`);
    });
    return r.ok ? 0 : 1;
  },

  spec(a) {
    if (a._[1] !== 'export') throw new UsageError('deos spec export <site>');
    const site = (() => { const s = assertSiteName(a._[2]); if (!siteExists(s)) throw new UsageError(`unknown site "${s}"`); return s; })();
    return import('./lib/spec.ts').then(({ exportSpec }) => {
      const r = exportSpec(site);
      out(a, { file: r.file, bytes: r.text.length }, () => console.log(`${mark.pass} build spec → ${path.relative(ROOT, r.file)} (${Math.round(r.text.length / 1024)} KB): every design doc with its approval state, the signature asset, contracts, tokens and page contracts`));
      return 0;
    });
  },

  media(a) {
    if (a._[1] !== 'sheet') throw new UsageError('deos media sheet <site> [--dir design/assets/signature/variants] [--out …]');
    const site = (() => { const s = assertSiteName(a._[2]); if (!siteExists(s)) throw new UsageError(`unknown site "${s}"`); return s; })();
    const dir = path.resolve(str(a.dir) ?? path.join(designDir(site), 'assets', 'signature', 'variants'));
    const outFile = path.resolve(str(a.out) ?? path.join(designDir(site), 'assets', 'signature', 'variants-sheet.jpg'));
    return import('./lib/media.ts').then(async ({ variantsSheet }) => {
      const r = await variantsSheet(dir, outFile);
      out(a, r, () => {
        console.log(`${mark.pass} variants sheet → ${path.relative(ROOT, r.out)}`);
        for (const it of r.items) console.log(`  ${it.id.padEnd(18)} ${it.kind}${it.alpha ? ' · alpha' : ''} · ${it.width}×${it.height}`);
        if (r.items.length < 3) console.log(c.warn(`  only ${r.items.length} variant(s): the signature gate needs ≥ 3 to choose from`));
        console.log(c.dim('  next: the visual-critic chooses one and records it in design/assets/signature.json (chosenBy: "visual-critic …")'));
      });
      return 0;
    });
  },

  tokens(a) {
    const sub = a._[1];
    const site = (() => { const s = assertSiteName(a._[2]); if (!siteExists(s)) throw new UsageError(`unknown site "${s}"`); return s; })();
    const file = path.join(designDir(site), 'tokens.json');
    const tree = readJson(file);
    const res = checkTokens(tree);
    const errors = res.issues.filter((i) => i.level === 'error');
    if (sub === 'check') {
      out(a, res, () => {
        for (const i of res.issues) console.log(`  ${i.level === 'error' ? mark.fail : mark.warn} ${i.message}`);
        for (const p of res.contrast) console.log(`  ${p.pass ? mark.pass : mark.fail} contrast ${p.fg} on ${p.bg}: ${p.ratio}:1 (min ${p.min})${p.use ? c.dim(' — ' + p.use) : ''}`);
        console.log(`${res.tokens.length} tokens, ${errors.length} error(s), ${res.issues.length - errors.length} warning(s)`);
      });
      return errors.length ? 1 : 0;
    }
    if (sub === 'build') {
      if (errors.length) { for (const e of errors) console.log(`  ${mark.fail} ${e.message}`); throw new UsageError('fix token errors before building'); }
      const { rootCss, themeCss, tokens } = buildCss(tree);
      const s = loadState(site);
      // tokensOut is relative to the app dir (siteDir/appDir). A destination whose parent does not exist yet (no app
      // scaffolded) is skipped, but said out loud: a silent skip once left a site styling itself from stale tokens.
      const outs = s.tokensOut.map((d) => path.join(siteDir(site), s.appDir, d));
      const skipped = outs.filter((d) => !fs.existsSync(path.dirname(d)));
      const dests = [path.join(designDir(site), 'build'), ...outs.filter((d) => !skipped.includes(d))];
      for (const d of dests) { writeText(path.join(d, 'tokens.css'), rootCss); writeText(path.join(d, 'theme.css'), themeCss); }
      console.log(`${mark.pass} ${tokens.length} tokens → ${dests.map((d) => path.relative(ROOT, d)).join(', ')} (tokens.css :root, theme.css Tailwind @theme)`);
      for (const d of skipped) console.log(`  ${mark.warn} skipped ${path.relative(ROOT, d)}: ${path.relative(ROOT, path.dirname(d))} does not exist (tokensOut is relative to the app dir)`);
      for (const w of res.issues.filter((i) => i.level === 'warn')) console.log(`  ${mark.warn} ${w.message}`);
      return 0;
    }
    throw new UsageError('tokens subcommands: build | check');
  },

  async capture(a) {
    const site = a._[1] ? siteArg(a) : undefined;
    const url = await targetUrl(a, site);
    const runId = timestampId() + (str(a.label) ? `-${str(a.label)!.replace(/[^a-z0-9-]/gi, '')}` : '');
    const outDir = str(a.out) ?? (site ? runDir(site, runId) : path.join(ROOT, '.design-engineering', 'reports', 'captures', runId));
    const hints = site ? tokenHints(site) : { colors: [], radii: [], declared: false };
    const { capture } = await import('./lib/capture.ts');
    const m = await capture({
      url, outDir, runId, site, label: str(a.label), viewports: pickViewports(list(a.viewports)), screenshots: a.screenshots !== false,
      maxFolds: num(a.folds, 10), sections: a.sections !== false, full: a.full === true, motion: a.motion === true, audit: a.audit !== false,
      axe: (str(a.axe, 'key') as any), freeze: a.freeze === true, reducedMotion: a['reduced-motion'] === true, tokenColors: hints.colors, tokenRadii: hints.radii,
      hideConsent: a['hide-consent'] === true, settleCapMs: num(a['settle-cap'], 6_000),
    });
    const findings = deriveFindings(m);
    const floors = deterministicFloors(findings);
    writeJson(path.join(outDir, 'findings.json'), { findings, floorsFailed: floors });
    out(a, { runId, outDir, findings, floorsFailed: floors, contactSheet: m.contactSheet }, () => {
      console.log(`${floors.length ? mark.warn : mark.pass} run ${runId} → ${path.relative(ROOT, outDir)}`);
      for (const v of m.viewports) console.log(`  ${v.name.padEnd(9)} ${v.width}×${v.height}  ${v.shots.folds.length} folds, ${v.shots.sections.length} sections${v.shots.motion.length ? `, ${v.shots.motion.length} motion frames` : ''}  ${c.dim(v.ms + 'ms')}`);
      if (m.contactSheet) console.log(`  contact sheet: ${path.relative(ROOT, path.join(outDir, m.contactSheet))}`);
      for (const [k, f] of Object.entries(m.motionSheets)) console.log(`  motion sheet (${k}): ${path.relative(ROOT, path.join(outDir, f))}`);
      for (const [k, f] of Object.entries(m.holdsSheets)) console.log(`  holds sheet (${k}): ${path.relative(ROOT, path.join(outDir, f))}  (window.deosHolds(): one settled shot per chapter hold)`);
      for (const v of m.viewports) if (v.scene.hooked) console.log(`  ${v.name}: settle contract — ${v.scene.waits} wait(s), max ${v.scene.maxMs} ms${v.scene.timeouts ? c.warn(`, ${v.scene.timeouts} timeout(s)`) : ''}`);
      const audited = m.viewports.some((v) => v.measure);
      // runtime errors are recorded even with --no-audit: never let them pass silently
      if (audited || findings.length) { console.log(''); printFindings(findings, floors); }
      if (!audited) console.log(`  ${mark.skip} audit skipped (--no-audit): layout, accessibility and semantics were not checked`);
    });
    return 0;
  },

  async interact(a) {
    const site = a._[1] ? siteArg(a) : undefined;
    const url = await targetUrl(a, site);
    const { interact } = await import('./lib/interact.ts');
    const r = await interact(url);
    if (site) writeJson(path.join(reportsDir(site), `interact-${timestampId()}.json`), r);
    out(a, r, () => {
      console.log(`links: ${r.links.checked} checked, ${r.links.broken.length} broken · anchors missing: ${r.anchors.missing.length}`);
      console.log(`focus: ${r.focus.checked} tab stops, ${r.focus.invisible.length} without visible focus, ${r.focus.hiddenFocus.length} on hidden elements`);
      console.log(`mobile nav: ${r.mobileNav.found ? `opens ${r.mobileNav.opens}, Escape closes ${r.mobileNav.closesOnEscape}` : 'no toggle'} ${c.dim(r.mobileNav.note)}`);
      console.log(`forms: ${r.forms.map((f) => `${f.selector} validates=${f.validates}`).join(', ') || 'none'} · reduced motion: ${r.reducedMotion.note}`);
      if (r.consoleErrors.length) console.log(c.err(`console errors during interaction: ${r.consoleErrors.length}`));
    });
    return 0;
  },

  async perf(a) {
    const site = a._[1] ? siteArg(a) : undefined;
    const url = await targetUrl(a, site);
    const { perf } = await import('./lib/perf.ts');
    const r = await perf(url, list(a.modes, ['mobile', 'desktop']) as Array<'mobile' | 'desktop'>);
    if (site) writeJson(path.join(reportsDir(site), `perf-${timestampId()}.json`), r);
    out(a, r, () => {
      for (const [m, d] of Object.entries(r.details)) console.log(`${m.padEnd(8)} perf ${Math.round(d.score * 100)}  LCP ${Math.round(d.lcp)}ms  CLS ${d.cls}  TBT ${Math.round(d.tbt)}ms  bytes ${Math.round(d.bytes / 1024)}KB  ${c.dim(Object.entries(d.categories).map(([k, v]) => `${k} ${v === null ? '—' : Math.round(v * 100)}`).join(' · '))}`);
    });
    return 0;
  },

  async verify(a) {
    const site = siteArg(a);
    const s = loadState(site);
    const url = await targetUrl(a, site);
    const runId = timestampId() + '-verify';
    const outDir = runDir(site, runId);
    const hints = tokenHints(site);
    const { capture } = await import('./lib/capture.ts');
    const { interact } = await import('./lib/interact.ts');
    let build: BuildResult | null = null;
    if (a.build === true) {
      const appDir = path.join(siteDir(site), s.appDir);
      const pkg = exists(path.join(appDir, 'package.json')) ? readJson<any>(path.join(appDir, 'package.json')) : null;
      const runScript = (name: string): 'pass' | 'fail' | 'skip' => {
        if (!pkg?.scripts?.[name]) return 'skip';
        console.log(c.dim(`npm run ${name} …`));
        const r = spawnSync('npm', ['run', name, '--silent'], { cwd: appDir, encoding: 'utf8', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' }, timeout: 600_000 });
        if (r.status !== 0) console.log(c.err((r.stdout + r.stderr).split('\n').slice(-15).join('\n')));
        return r.status === 0 ? 'pass' : 'fail';
      };
      build = { build: runScript('build'), lint: runScript('lint'), notes: [] };
      // Build first: capturing before it would grade the previous export. A failed build is not captured.
      if (build.build === 'fail') {
        console.log(`${mark.fail} build failed — nothing captured (the old export is not evidence)`);
        return 2;
      }
    }
    console.log(c.dim(`capturing 5 viewports of ${url} …`));
    const m = await capture({ url, outDir, runId, site, viewports: pickViewports(list(a.viewports)), screenshots: true, maxFolds: num(a.folds, 10), sections: true, full: false, motion: a.motion === true, audit: true, axe: 'key', freeze: false, reducedMotion: false, tokenColors: hints.colors, tokenRadii: hints.radii, settleCapMs: num(a['settle-cap'], 6_000) });
    // Inner pages (--pages /work/,/contact/ or state.pages): desktop + mobile folds and the same audit, in
    // pages/<slug>/, so the critic and the floors see more than the home page.
    const pages = list(a.pages, s.pages ?? []).filter((p) => p && p !== '/');
    const pageFindings: Finding[] = [];
    for (const pg of pages) {
      const slug = pg.replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase() || 'home';
      console.log(c.dim(`capturing ${pg} (desktop, mobile) …`));
      const pm = await capture({ url: new URL(pg, url).href, outDir: path.join(outDir, 'pages', slug), runId: `${runId}-${slug}`, site, viewports: pickViewports(['desktop', 'mobile']), screenshots: true, maxFolds: num(a['page-folds'], 5), sections: false, full: false, motion: false, audit: true, axe: 'key', freeze: false, reducedMotion: false, tokenColors: hints.colors, tokenRadii: hints.radii, settleCapMs: num(a['settle-cap'], 6_000) });
      for (const f of deriveFindings(pm)) pageFindings.push({ ...f, viewports: f.viewports.map((v) => `${pg} ${v}`), message: `${pg} — ${f.message}` });
    }
    console.log(c.dim('interacting (links, focus, mobile nav, forms, reduced motion) …'));
    const inter: InteractResult = await interact(url);
    let perfRes: PerfResult | null = null;
    if (a.perf === true) { console.log(c.dim('lighthouse (mobile + desktop) …')); const { perf } = await import('./lib/perf.ts'); perfRes = await perf(url); }
    const findings = [...deriveFindings(m, inter), ...pageFindings];
    const floors = deterministicFloors(findings);
    const receipt = path.join(reportsDir(site), `verify-${runId}.json`);
    writeJson(path.join(outDir, 'findings.json'), { findings, floorsFailed: floors });
    writeJson(receipt, { site, runId, url, pages: ['/', ...pages], at: new Date().toISOString(), floorsFailed: floors, findings, interact: inter, perf: perfRes, build, tells: m.viewports.flatMap((v) => v.measure?.tells.map((t) => t.id) ?? []).filter((x, i, arr) => arr.indexOf(x) === i) });
    updateState(site, (st) => { st.lastVerify = { runId, at: new Date().toISOString(), ok: floors.length === 0, receipt: path.relative(designDir(site), receipt) }; });
    out(a, { runId, floorsFailed: floors, findings }, () => {
      console.log(`${mark.info} run ${runId} · contact sheet ${path.relative(ROOT, path.join(outDir, m.contactSheet ?? ''))}`);
      for (const [k, f] of Object.entries(m.holdsSheets)) console.log(`${mark.info} holds sheet (${k}): ${path.relative(ROOT, path.join(outDir, f))}`);
      printFindings(findings, floors);
      console.log(c.dim(`\nreceipt: ${path.relative(ROOT, receipt)} — next: /design-review (critic) then deos score ${site}`));
    });
    return floors.length ? 2 : 0;
  },

  async diff(a) {
    const site = siteArg(a);
    const [ra, rb] = [a._[2], a._[3]];
    if (!ra || !rb) throw new UsageError('deos diff <site> <runA> <runB>');
    const { diffRuns } = await import('./lib/diff.ts');
    const outDir = path.join(runDir(site, rb), `diff-vs-${ra}`);
    const r = diffRuns(runDir(site, ra), runDir(site, rb), outDir, { target: str(a.target) });
    writeJson(path.join(outDir, 'diff.json'), r);
    out(a, r, () => {
      console.log(table([['file', 'changed %', 'note'], ...r.rows.filter((x) => x.changedPct !== 0).map((x) => [x.file, x.changedPct === null ? '—' : String(x.changedPct), x.note])]));
      console.log(r.collateral.length ? c.warn(`\n${r.collateral.length} section(s) outside "${str(a.target)}" changed > 0.5% — check for collateral damage`) : `\n${mark.pass} no collateral section changes${str(a.target) ? '' : ' (no --target given)'}`);
    });
    return 0;
  },

  critique(a) {
    if (a._[1] !== 'validate') throw new UsageError('deos critique validate <site> <review.json>');
    const site = (() => { const s = assertSiteName(a._[2]); if (!siteExists(s)) throw new UsageError(`unknown site "${s}"`); return s; })();
    const file = path.resolve(a._[3] ?? '');
    const r = readJson<Review>(file);
    const receipt = path.join(reportsDir(site), `verify-${r.runId}.json`);
    const tells = exists(receipt) ? readJson<any>(receipt).tells ?? [] : [];
    const errs = validateReview(r, runDir(site, r.runId), loadRubric(), tells);
    out(a, { ok: !errs.length, errors: errs }, () => {
      if (!errs.length) console.log(`${mark.pass} review valid (${Object.keys(r.scores).length} scores, ${r.findings.length} findings, verdict ${r.verdict})`);
      for (const e of errs) console.log(`  ${mark.fail} ${e}`);
    });
    if (!errs.length) updateState(site, (s) => { s.lastReview = { runId: r.runId, at: new Date().toISOString(), file: path.relative(designDir(site), file) }; });
    return errs.length ? 1 : 0;
  },

  score(a) {
    const site = siteArg(a);
    const s = loadState(site);
    const runId = str(a.run) ?? s.lastVerify?.runId ?? latestRun(site);
    if (!runId) throw new UsageError('no run to score — run: deos verify ' + site);
    const manifest = readJson<any>(path.join(runDir(site, runId), 'manifest.json'));
    const receiptFile = path.join(reportsDir(site), `verify-${runId}.json`);
    const receipt = exists(receiptFile) ? readJson<any>(receiptFile) : null;
    const reviewFile = str(a.review) ?? path.join(reviewsDir(site), `review-${runId}.json`);
    const review = exists(reviewFile) ? readJson<Review>(reviewFile) : null;
    if (review) {
      const errs = validateReview(review, runDir(site, runId), loadRubric(), receipt?.tells ?? []);
      if (errs.length) { for (const e of errs) console.log(`  ${mark.fail} ${e}`); throw new UsageError(`review ${path.relative(ROOT, reviewFile)} is invalid — fix it before scoring`); }
    }
    const findings: Finding[] = receipt?.findings ?? deriveFindings(manifest);
    const perfFiles = fs.existsSync(reportsDir(site)) ? fs.readdirSync(reportsDir(site)).filter((f) => /^perf-.*\.json$/.test(f)).sort() : [];
    const perfRes: PerfResult | null = receipt?.perf ?? (perfFiles.length && fs.statSync(path.join(reportsDir(site), perfFiles.at(-1)!)).mtimeMs >= Date.parse(manifest.createdAt) - 3_600_000 ? readJson(path.join(reportsDir(site), perfFiles.at(-1)!)) : null);
    const prevCards = fs.existsSync(reportsDir(site)) ? fs.readdirSync(reportsDir(site)).filter((f) => /^scorecard-.*\.json$/.test(f) && f !== `scorecard-${runId}.json`).sort() : [];
    const previous = prevCards.length ? readJson<Scorecard>(path.join(reportsDir(site), prevCards.at(-1)!)) : null;
    const card = computeScorecard({ site, runId, manifest, findings, review, interact: receipt?.interact ?? null, perf: perfRes, build: receipt?.build ?? null, tokensDeclared: tokenHints(site).declared, floors: s.floors, previous, deterministicFloorsFailed: receipt?.floorsFailed ?? deterministicFloors(findings) });
    writeJson(path.join(reportsDir(site), `scorecard-${runId}.json`), card);
    const md = scorecardMarkdown(card, findings, review);
    writeText(path.join(reportsDir(site), `scorecard-${runId}.md`), md);
    out(a, card, () => { console.log(md); console.log(c.dim(`written: ${path.relative(ROOT, path.join(reportsDir(site), `scorecard-${runId}.md`))}`)); });
    return card.floorsFailed.length ? 2 : 0;
  },

  async serve(a) {
    // Serve a site's static export at its appUrl (or --port) so capture/verify/interact can reach it.
    const site = siteArg(a);
    const st = loadState(site);
    const dir = path.join(siteDir(site), st.appDir, str(a.dir) ?? 'out');
    if (!fs.existsSync(dir)) throw new UsageError(`${path.relative(ROOT, dir)} does not exist — build the static export first (cd sites/${site} && npm run build)`);
    const port = num(a.port, Number(new URL(st.appUrl).port) || 3000);
    const { serveStatic } = await import('./lib/server.ts');
    const srv = await serveStatic(dir, port);
    console.log(`${mark.pass} serving ${path.relative(ROOT, dir)} at ${srv.url} — stop with Ctrl+C`);
    await new Promise(() => {});
    return 0;
  },

  async refs(a) {
    if (a._[1] !== 'capture') throw new UsageError('deos refs capture <url> --name <slug> [--site <site>]');
    const url = a._[2];
    const name = assertSiteName(str(a.name));
    if (!url || !/^https?:\/\//.test(url)) throw new UsageError('reference URL must be http(s)');
    const site = str(a.site);
    const outDir = site ? path.join(designDir(assertSiteName(site)), 'references', name) : path.join(REFERENCES_DIR, name);
    const { capture } = await import('./lib/capture.ts');
    const m = await capture({ url, outDir, runId: name, label: 'reference', viewports: pickViewports(list(a.viewports, ['desktop', 'mobile'])), screenshots: true, maxFolds: num(a.folds, 8), sections: true, full: false, motion: a.motion === true, audit: true, axe: 'none', freeze: false, reducedMotion: false, tokenColors: [], tokenRadii: [], hideConsent: true });
    const blocked = m.viewports.filter((v) => v.blocked).map((v) => `${v.name}: ${v.blocked}`);
    if (blocked.length) {
      fs.renameSync(outDir, `${outDir}.BLOCKED-${Date.now()}`);
      console.log(`${mark.fail} reference "${name}" NOT captured — ${blocked.join('; ')}. The folds show a challenge page, not the site; moved aside. Try another reference or capture it manually from a normal browser.`);
      return 1;
    }
    const census = m.viewports.find((v) => v.name === 'desktop')?.measure?.census;
    writeJson(path.join(outDir, 'census.json'), { url, capturedAt: m.createdAt, census, tells: m.viewports.flatMap((v) => v.measure?.tells ?? []) });
    console.log(`${mark.pass} reference "${name}" → ${path.relative(ROOT, outDir)} (folds + sections + style census). Analyse it on the 10 dimensions in .design-engineering/templates/reference-analysis.md`);
    for (const v of m.viewports) if (v.consentHidden.length) console.log(`  ${mark.info} ${v.name}: consent overlay hidden (not clicked): ${v.consentHidden.join(', ')}`);
    return 0;
  },

  async images(a) {
    if (a._[1] !== 'optimize') throw new UsageError('deos images optimize <in> --out <dir>');
    const { optimizeImages } = await import('./lib/media.ts');
    const m = await optimizeImages(path.resolve(a._[2]), path.resolve(str(a.out) ?? 'optimized'), list(a.widths, ['640', '1024', '1600', '2400']).map(Number), list(a.formats, ['avif', 'webp']) as any, num(a.quality, 72));
    console.log(`${mark.pass} ${Object.keys(m).length} image(s) → ${Object.values(m).reduce((n, x) => n + x.variants.length, 0)} variants (images.json written)`);
    return 0;
  },

  async frames(a) {
    const sub = a._[1];
    const media = await import('./lib/media.ts');
    const outDir = path.resolve(str(a.out) ?? 'frames');
    const enc = { width: num(a.width, 1920), mobileWidth: a['mobile-width'] ? num(a['mobile-width'], 900) : undefined, format: (str(a.format, 'webp') as 'webp' | 'avif'), quality: num(a.quality, 72), every: num(a.every, 1), mobileSrc: str(a['mobile-src']) ? path.resolve(str(a['mobile-src'])!) : undefined };
    const report = (m: any) => { for (const [k, s] of Object.entries<any>(m.sets)) console.log(`  ${k}: ${m.count} frames @ ${s.width}px, ${(s.bytes / 1048576).toFixed(2)} MB${s.bytes > 10 * 1048576 ? c.warn(' (> 10 MB budget)') : ''}`); };
    if (sub === 'extract') { const m = await media.extractVideo(path.resolve(a._[2]), outDir, { fps: num(a.fps, 24), ...enc }); console.log(`${mark.pass} extracted`); report(m); return 0; }
    if (sub === 'encode') { const m = await media.encodeFrames(path.resolve(a._[2]), outDir, enc); console.log(`${mark.pass} encoded`); report(m); return 0; }
    if (sub === 'render') {
      const src = a._[2];
      let w: number, h: number;
      try { [w, h] = parseSize(str(a.size, '1920x1080')!); } catch (e) { throw new UsageError((e as Error).message); }
      let url = src, close: (() => Promise<void>) | null = null;
      if (!/^https?:/.test(src)) { const abs = path.resolve(src); const srv = await serveStatic(path.dirname(abs)); url = srv.url + path.basename(abs); close = srv.close; }
      const frames = num(a.frames, 120);
      const progress = (i: number, ms: number) => { if (i === 0 || (i + 1) % 10 === 0 || i + 1 === frames) console.log(c.dim(`  frame ${i + 1}/${frames}  ${ms} ms`)); };
      try { const r = await media.renderScene(url, path.join(outDir, 'png'), { frames, width: w, height: h, transparent: a.transparent === true, onFrame: progress }); console.log(`${mark.pass} rendered ${r.frames} frames (${r.msPerFrame} ms/frame) → ${r.dir} — encode with: deos frames encode ${r.dir} --out <dir>`); }
      finally { await close?.(); }
      return 0;
    }
    throw new UsageError('frames subcommands: extract | encode | render');
  },

  lint(a) {
    let issues = 0;
    for (const f of a._.slice(1)) {
      if (!isLintable(f)) continue;
      const found = lintSource(f, fs.readFileSync(f, 'utf8'));
      issues += found.filter((i) => i.severity !== 'info').length;
      for (const i of found) console.log(`${f}:${i.line}  ${i.severity === 'error' ? c.err('error') : i.severity === 'warn' ? c.warn('warn ') : c.dim('info ')} ${i.rule.padEnd(20)} ${i.message}`);
    }
    return issues ? 1 : 0;
  },

  checkpoint(a) {
    const target = a._[1];
    const msg = a._.slice(2).join(' ').trim();
    if (!target || !msg) throw new UsageError('deos checkpoint <site|harness|all> "<message>"');
    // harness = everything outside sites/ (engine, knowledge, recipes, skills, docs) while a site build is in flight
    const paths = target === 'all' ? ['.'] : target === 'harness' ? ['.', ':(exclude)sites'] : [path.relative(ROOT, siteDir(assertSiteName(target)))];
    const git = (...args: string[]) => spawnSync('git', ['-c', 'user.name=LESdylan', '-c', 'user.email=dev.pro.photo@gmail.com', ...args], { cwd: ROOT, encoding: 'utf8' });
    git('add', '--', ...paths);
    const r = git('commit', '-m', target === 'all' ? msg : `${target}: ${msg}`, '--author', 'LESdylan <dev.pro.photo@gmail.com>');
    console.log(r.status === 0 ? `${mark.pass} ${r.stdout.split('\n')[0]}` : c.warn((r.stdout + r.stderr).trim()));
    return r.status === 0 ? 0 : 1;
  },
};

async function main() {
  const a = parseArgs(process.argv.slice(2), ['json', 'motion', 'full', 'freeze', 'reduced-motion', 'build', 'perf', 'transparent']);
  const cmd = a._[0];
  if (!cmd || cmd === 'help' || a.help) { console.log(HELP); return 0; }
  const fn = commands[cmd];
  if (!fn) { console.error(`unknown command "${cmd}"\n\n${HELP}`); return 64; }
  return await fn(a);
}

main().then((code) => process.exit(code), (e) => {
  if (e instanceof UsageError) { console.error(`${c.err('error:')} ${e.message}`); process.exit(64); }
  console.error(e?.stack ?? e);
  process.exit(1);
});
