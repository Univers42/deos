// Integration: render the fixtures in a real browser and prove each check fires (and stays quiet on the good page).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serveStatic } from '../lib/server.ts';
import { capture } from '../lib/capture.ts';
import { interact } from '../lib/interact.ts';
import { pickViewports } from '../lib/browser.ts';
import { deriveFindings, deterministicFloors } from '../lib/findings.ts';

const fixtures = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'fixtures');
let srv: { url: string; close: () => Promise<void> };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'deos-cap-'));
before(async () => { srv = await serveStatic(fixtures); });
after(async () => { await srv.close(); });

const run = (name: string, extra: Partial<Parameters<typeof capture>[0]> = {}) => capture({
  url: `${srv.url}${name}/`, outDir: path.join(tmp, name), runId: name, viewports: pickViewports(['desktop', 'mobile']),
  screenshots: true, maxFolds: 3, sections: true, full: false, motion: false, audit: true, axe: 'key', freeze: false, reducedMotion: false,
  tokenColors: ['#1b1a17', '#f4f1ea', '#8a3b12', '#ffffff'], tokenRadii: [], ...extra,
});

test('defects fixture: every planted defect is detected', { timeout: 120_000 }, async () => {
  const m = await run('defects');
  const f = deriveFindings(m);
  const checks = new Set(f.map((x) => x.check));
  for (const expected of ['console-errors', 'page-errors', 'horizontal-overflow', 'hidden-content', 'placeholder-text', 'broken-images', 'placeholder-images', 'missing-alt', 'missing-lang', 'missing-viewport-meta', 'h1-count', 'main-landmark', 'fake-controls', 'sticky-obstruction', 'long-lines', 'tap-targets', 'axe:color-contrast', 'tell:indigo-violet-gradient', 'tell:default-typography', 'tell:eyebrow-labels', 'tell:repetitive-grid', 'tell:emoji-icons', 'tell:centered-everything', 'off-token-colors']) {
    assert.ok(checks.has(expected), `expected check "${expected}" to fire; got: ${[...checks].join(', ')}`);
  }
  const floors = deterministicFloors(f);
  for (const fl of ['console errors present', 'uncaught page errors', 'horizontal overflow', 'content stuck hidden', 'critical/serious axe violations']) assert.ok(floors.includes(fl), `floor "${fl}" should fail`);
  assert.ok(fs.existsSync(path.join(tmp, 'defects', 'contact-sheet.png')));
  assert.ok(m.viewports[0].shots.folds.length >= 1);
});

test('good fixture: no blockers, floors met, focus + nav + forms + reduced motion verified', { timeout: 120_000 }, async () => {
  const m = await run('good');
  const inter = await interact(`${srv.url}good/`);
  const f = deriveFindings(m, inter);
  const blockers = f.filter((x) => x.severity === 'blocker');
  assert.deepEqual(blockers.map((b) => b.check), [], JSON.stringify(blockers, null, 1));
  assert.deepEqual(deterministicFloors(f), []);
  assert.equal(inter.mobileNav.found, true);
  assert.equal(inter.mobileNav.opens, true, inter.mobileNav.note);
  assert.equal(inter.mobileNav.closesOnEscape, true);
  assert.equal(inter.focus.invisible.length, 0, JSON.stringify(inter.focus.invisible));
  assert.ok(inter.focus.checked >= 4);
  assert.equal(inter.forms[0].validates, true);
  assert.equal(inter.anchors.missing.length, 0);
  assert.equal(inter.reducedMotion.respects, true, inter.reducedMotion.note);
  assert.ok(!f.some((x) => x.check.startsWith('tell:')), 'good page should show no template tells: ' + f.filter((x) => x.check.startsWith('tell:')).map((x) => x.check).join(','));
  const sections = m.viewports.find((v) => v.name === 'desktop')!.shots.sections;
  assert.ok(sections.length >= 3, `expected ≥3 section crops, got ${sections.length}`);
});
