import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'deos-gate-'));
process.env.DEOS_SITES_DIR = tmp;
const S = await import('../lib/state.ts');
const G = await import('../lib/gates.ts');

const dd = path.join(tmp, 'g', 'design');
fs.mkdirSync(dd, { recursive: true });
S.saveState(S.defaultState('g'));

test('approval is pinned to content hash and goes stale on edit', () => {
  fs.writeFileSync(path.join(dd, 'PROJECT_BRIEF.md'), '# brief v1');
  S.approve('g', 'PROJECT_BRIEF.md', 'tester');
  assert.equal(S.approvalStatus(S.loadState('g'), 'PROJECT_BRIEF.md'), 'approved');
  fs.writeFileSync(path.join(dd, 'PROJECT_BRIEF.md'), '# brief v2');
  assert.equal(S.approvalStatus(S.loadState('g'), 'PROJECT_BRIEF.md'), 'stale');
  assert.throws(() => S.approve('g', 'NOPE.md', 'tester'), /does not exist/);
});

test('build gate lists every failing check, not just the first', () => {
  const r = G.evaluateGate('g', 'build');
  assert.equal(r.ok, false);
  const failing = r.checks.filter((c) => !c.ok).map((c) => c.name);
  for (const n of ['core questions answered', 'PROJECT_BRIEF.md approved', 'ART_DIRECTION.md approved', 'DESIGN_SYSTEM.md approved', 'tokens.json valid']) assert.ok(failing.includes(n), `expected failing: ${n}`);
  assert.match(r.checks.find((c) => c.name === 'PROJECT_BRIEF.md approved')!.detail, /stale/);
});

// Asset first (docs/superpowers/specs/2026-11-16-deos-asset-first-design.md): the build gate needs a signature asset
// chosen by the critic from ≥ 3 variants, with source and licence recorded.
const sig = (o: Record<string, unknown>) => { fs.mkdirSync(path.join(dd, 'assets'), { recursive: true }); fs.writeFileSync(path.join(dd, 'assets', 'signature.json'), JSON.stringify(o)); };
const variant = (id: string, extra: Record<string, unknown> = {}) => {
  const file = `assets/signature/variants/${id}.png`;
  fs.mkdirSync(path.join(dd, 'assets', 'signature', 'variants'), { recursive: true });
  fs.writeFileSync(path.join(dd, file), 'png');
  return { id, file, kind: 'image', source: 'blender', licence: 'own render (GPL tool, output ours)', ...extra };
};
const sigCheck = () => G.evaluateGate('g', 'build').checks.find((c) => c.name === 'signature asset chosen')!;

test('asset first: a new site needs a signature asset before build', () => {
  assert.equal(S.loadState('g').enforce.assetFirst, true, 'deos new enforces it');
  const c = sigCheck();
  assert.equal(c.ok, false);
  assert.match(c.detail, /signature\.json missing/);
});

test('asset first: ≥ 3 variants, a chosen one, chosen by the critic or a human, with source and licence', () => {
  sig({ version: 1, brief: 'MEDIA_BRIEF.md', variants: [variant('a'), variant('b')], chosen: 'a', chosenBy: 'visual-critic (reviews/signature.json)' });
  assert.match(sigCheck().detail, /≥ 3 variants/);
  sig({ version: 1, brief: 'MEDIA_BRIEF.md', variants: [variant('a'), variant('b'), variant('c')], chosen: 'z', chosenBy: 'visual-critic' });
  assert.match(sigCheck().detail, /chosen "z" is not a variant/);
  sig({ version: 1, brief: 'MEDIA_BRIEF.md', variants: [variant('a'), variant('b'), variant('c')], chosen: 'b', chosenBy: 'design-engineer' });
  assert.match(sigCheck().detail, /chosen by the critic or a human/);
  sig({ version: 1, brief: 'MEDIA_BRIEF.md', variants: [variant('a'), variant('b', { licence: '' }), variant('c')], chosen: 'b', chosenBy: 'visual-critic' });
  assert.match(sigCheck().detail, /licence/);
  sig({ version: 1, brief: 'MEDIA_BRIEF.md', variants: [variant('a'), { ...variant('b'), file: 'assets/signature/variants/missing.png' }, variant('c')], chosen: 'a', chosenBy: 'visual-critic' });
  assert.match(sigCheck().detail, /missing\.png/);
  sig({ version: 1, brief: 'MEDIA_BRIEF.md', variants: [variant('a'), variant('b'), variant('c')], chosen: 'b', chosenBy: 'visual-critic (reviews/signature-1.json)' });
  const c = sigCheck();
  assert.equal(c.ok, true, c.detail);
  assert.match(c.detail, /b · image · blender/);
});

test('asset first: a site that predates the gate shows it as a visible warning, never a silent pass', () => {
  const s = S.loadState('g');
  delete (s.enforce as { assetFirst?: boolean }).assetFirst;
  S.saveState(s);
  fs.rmSync(path.join(dd, 'assets', 'signature.json'));
  const c = sigCheck();
  assert.equal(c.ok, true);
  assert.equal(c.advisory, true);
  assert.match(c.detail, /NOT ENFORCED/);
});

test('spec export: one file with every design doc, its approval state, the tokens and the signature asset', async () => {
  const { exportSpec } = await import('../lib/spec.ts');
  fs.writeFileSync(path.join(dd, 'ART_DIRECTION.md'), '# g — Art direction\nRule A.');
  S.approve('g', 'ART_DIRECTION.md', 'tester');
  fs.mkdirSync(path.join(dd, 'build'), { recursive: true });
  fs.writeFileSync(path.join(dd, 'build', 'tokens.css'), ':root { --color-ink: #111; }');
  sig({ version: 1, brief: 'MEDIA_BRIEF.md', variants: [variant('a'), variant('b'), variant('c')], chosen: 'c', chosenBy: 'human: dlesieur' });
  const { file, text } = exportSpec('g');
  assert.ok(fs.existsSync(file));
  assert.match(text, /# g — Art direction/);
  assert.match(text, /ART_DIRECTION\.md — approved by tester/);
  assert.match(text, /PROJECT_BRIEF\.md — STALE/);
  assert.match(text, /--color-ink: #111/);
  assert.match(text, /Signature asset: c · image · blender/);
  assert.match(text, /window\.deosSettled/);
});
