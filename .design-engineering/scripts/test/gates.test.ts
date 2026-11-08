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
