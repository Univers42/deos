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
  for (const expected of ['console-errors', 'page-errors', 'horizontal-overflow', 'hidden-content', 'images-never-loaded', 'repeated-images', 'placeholder-text', 'broken-images', 'placeholder-images', 'missing-alt', 'missing-lang', 'missing-viewport-meta', 'h1-count', 'main-landmark', 'fake-controls', 'sticky-obstruction', 'long-lines', 'tap-targets', 'axe:color-contrast', 'tell:indigo-violet-gradient', 'tell:default-typography', 'tell:eyebrow-labels', 'tell:repetitive-grid', 'tell:emoji-icons', 'tell:centered-everything', 'tell:weak-scale-contrast', 'off-token-colors']) {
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
  assert.equal(inter.focus.hiddenFocus.length, 0, `focus-revealed skip link must become visible on focus: ${JSON.stringify(inter.focus.hiddenFocus)}`);
  assert.ok(inter.focus.checked >= 4);
  assert.equal(inter.forms[0].validates, true);
  assert.equal(inter.anchors.missing.length, 0);
  assert.equal(inter.reducedMotion.respects, true, inter.reducedMotion.note);
  assert.ok(!f.some((x) => x.check.startsWith('tell:')), 'good page should show no template tells: ' + f.filter((x) => x.check.startsWith('tell:')).map((x) => x.check).join(','));
  const sections = m.viewports.find((v) => v.name === 'desktop')!.shots.sections;
  assert.ok(sections.length >= 3, `expected ≥3 section crops, got ${sections.length}`);
});

test('bot walls are detected and fail the floors (a challenge page is never evidence)', { timeout: 60_000 }, async () => {
  const m = await run('botwall', { viewports: pickViewports(['desktop']), sections: false });
  assert.match(String(m.viewports[0].blocked), /challenge page/);
  const f = deriveFindings(m);
  assert.ok(f.some((x) => x.check === 'page-blocked' && x.severity === 'blocker'));
  assert.ok(deterministicFloors(f).some((x) => /bot protection/.test(x)));
});

test('a resource that never finishes loading does not abort the capture (slow networks, stuck third parties)', { timeout: 60_000 }, async () => {
  const http = await import('node:http');
  const stuck = http.createServer((req, res) => {
    if (req.url === '/') { res.writeHead(200, { 'content-type': 'text/html' }); res.end('<!doctype html><html lang="en"><head><title>Slow</title><meta name="viewport" content="width=device-width"></head><body><main><h1>Slow page</h1><img src="/never.jpg" alt="never arrives" width="400" height="300"></main></body></html>'); return; }
    // never respond: the browser's "load" event cannot fire while this request is pending
  });
  await new Promise<void>((r) => stuck.listen(0, '127.0.0.1', () => r()));
  const port = (stuck.address() as import('node:net').AddressInfo).port;
  try {
    const m = await run('stuck', { url: `http://127.0.0.1:${port}/`, viewports: pickViewports(['desktop']), sections: false, loadTimeoutMs: 1_500 });
    assert.equal(m.viewports[0].shots.folds.length, 1);
    assert.equal(m.viewports[0].loadTimedOut, true);
    assert.ok(deriveFindings(m).some((x) => x.check === 'load-timeout' && x.severity === 'major'));
  } finally {
    stuck.closeAllConnections();
    await new Promise<void>((r) => stuck.close(() => r()));
  }
});

test('reference captures hide cookie-consent overlays without clicking them (the page, not the dialog, is the evidence)', { timeout: 90_000 }, async () => {
  const { PNG } = await import('pngjs');
  const pixel = (file: string, x: number, y: number) => { const p = PNG.sync.read(fs.readFileSync(file)); const i = (y * p.width + x) * 4; return p.data[i] + p.data[i + 1] + p.data[i + 2]; };
  const opts = { viewports: pickViewports(['desktop']), sections: false, audit: false };
  const covered = await run('consent', { ...opts, outDir: path.join(tmp, 'consent-covered') });
  assert.ok(pixel(path.join(tmp, 'consent-covered', covered.viewports[0].shots.folds[0]), 40, 450) < 300, 'fixture must really cover the page');
  const m = await run('consent', { ...opts, hideConsent: true });
  const v = m.viewports[0];
  assert.ok(v.consentHidden.includes('#cmp-dialog') && v.consentHidden.includes('#cmp-backdrop'), JSON.stringify(v.consentHidden));
  assert.ok(pixel(path.join(tmp, 'consent', v.shots.folds[0]), 40, 450) > 600, 'page background should be visible once the overlay is hidden');
  assert.ok(v.shots.folds.length >= 2, 'the scroll lock should be released');
});

test('scrollytelling: content shown somewhere in the scroll is not stuck; images are judged by file pixels and cover crop', { timeout: 60_000 }, async () => {
  const m = await run('scrolly', { viewports: pickViewports(['mobile']), sections: false });
  const C = m.viewports[0].measure!.content;
  const hidden = C.hiddenContent.map((h) => h.text);
  assert.ok(!hidden.some((t) => t.startsWith('Noon.')), `a crossfade caption visible mid-track is not stuck: ${JSON.stringify(C.hiddenContent)}`);
  assert.ok(hidden.some((t) => t.startsWith('This paragraph waits')), `a paragraph that never shows is stuck: ${JSON.stringify(C.hiddenContent)}`);
  const up = C.images.upscaled.map((u) => u.src);
  assert.ok(!up.some((s) => s.includes('w1600')), `a 1600w file at 342 CSS px × DPR 2 is sharp: ${JSON.stringify(C.images.upscaled)}`);
  assert.ok(up.some((s) => s.includes('w800')), `an 800w file cover-cropped into a 342×700 box is upscaled: ${JSON.stringify(C.images.upscaled)}`);
  assert.deepEqual(C.images.neverLoaded, [], `a display:none fallback image is not a lazy image that never loaded: ${JSON.stringify(C.images.neverLoaded)}`);
  const contrast = m.viewports[0].axe!.violations.find((v) => v.id === 'color-contrast');
  assert.equal(contrast, undefined, `audits run after transitions settle, not mid-fade: ${JSON.stringify(contrast)}`);
});

test('settle contract: a damped scene is shot where it arrives, not mid-move; a scene that never settles is reported', { timeout: 90_000 }, async () => {
  const { PNG } = await import('pngjs');
  const pixel = (file: string, x: number, y: number) => { const p = PNG.sync.read(fs.readFileSync(file)); const i = (y * p.width + x) * 4; return p.data[i] + p.data[i + 1] + p.data[i + 2]; };
  const opts = { viewports: pickViewports(['desktop']), sections: false, audit: false };
  const m = await run('settle', opts);
  const v = m.viewports[0];
  assert.equal(v.scene.hooked, true, 'the page exposes window.deosSettled');
  assert.equal(v.scene.timeouts, 0, JSON.stringify(v.scene));
  // fold 2 is scrolled one viewport down: the block's target is x 600–680; a fixed 380 ms wait leaves it ~140 px short
  assert.ok(pixel(path.join(tmp, 'settle', v.shots.folds[1]), 670, 340) < 300, 'the block should have arrived at its target before the shot');
  assert.ok(!deriveFindings(m).some((x) => x.check === 'scene-not-settled'));
  // holds contract: one settled shot per declared hold, and one sheet that shows them side by side
  assert.deepEqual(v.shots.holds.map((h) => h.id), ['rest', 'moved']);
  const moved = v.shots.holds.find((h) => h.id === 'moved')!;
  assert.equal(moved.y, 900);
  assert.ok(pixel(path.join(tmp, 'settle', moved.file), 670, 340) < 300, 'the hold shot shows the scene arrived');
  assert.ok(pixel(path.join(tmp, 'settle', v.shots.holds[0].file), 40, 340) < 300, 'at rest the block is at the left');
  assert.ok(m.holdsSheets.desktop && fs.existsSync(path.join(tmp, 'settle', m.holdsSheets.desktop)));

  const never = await run('settle', { ...opts, url: `${srv.url}settle/?never`, outDir: path.join(tmp, 'settle-never'), settleCapMs: 400 });
  assert.ok(never.viewports[0].scene.timeouts >= 1, JSON.stringify(never.viewports[0].scene));
  const f = deriveFindings(never).find((x) => x.check === 'scene-not-settled');
  assert.equal(f?.severity, 'major', 'frames shot before the scene arrived are evidence of nothing: report them');
});

test('scale contrast reads rendered display text, not only heading tags',{ timeout: 60_000 }, async () => {
  const m = await run('scale-display', { viewports: pickViewports(['desktop']), sections: false });
  const tells = m.viewports[0].measure!.tells.map((t) => t.id);
  assert.ok(!tells.includes('weak-scale-contrast'), `72px statement over 18px body is a 4× scale: ${JSON.stringify(m.viewports[0].measure!.tells)}`);
});
