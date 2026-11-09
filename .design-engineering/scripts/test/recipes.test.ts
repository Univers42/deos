// Every recipe is proven in a real browser: its offline demo renders with zero console errors, makes no network
// requests off the local server, and with prefers-reduced-motion leaves no content stuck hidden (rules/knowledge.md).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serveStatic } from '../lib/server.ts';
import { launch, newContext, pickViewports } from '../lib/browser.ts';
import { inpageMeasure, inpageScrollThrough } from '../checks/inpage.ts';

const RECIPES = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'recipes');
const recipes = fs.readdirSync(RECIPES, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
const hasBrowserCode = (r: string) => fs.readdirSync(path.join(RECIPES, r)).some((f) => /\.(js|mjs|css|tsx?|jsx)$/.test(f));

let srv: { url: string; close: () => Promise<void> };
let browser: Awaited<ReturnType<typeof launch>>;
before(async () => { srv = await serveStatic(RECIPES); browser = await launch(); });
after(async () => { await browser?.close(); await srv?.close(); });

test('every recipe has a README and is registered in recipes/INDEX.md', () => {
  assert.ok(recipes.length > 0, 'no recipes found');
  const index = fs.existsSync(path.join(RECIPES, 'INDEX.md')) ? fs.readFileSync(path.join(RECIPES, 'INDEX.md'), 'utf8') : '';
  for (const r of recipes) {
    assert.ok(fs.existsSync(path.join(RECIPES, r, 'README.md')), `${r}: README.md missing`);
    assert.ok(index.includes(`${r}/`) || index.includes(`(${r})`) || index.includes(`\`${r}\``), `${r}: not registered in recipes/INDEX.md`);
    if (hasBrowserCode(r)) assert.ok(fs.existsSync(path.join(RECIPES, r, 'demo.html')), `${r}: ships browser code but no demo.html`);
  }
});

for (const r of recipes.filter((x) => fs.existsSync(path.join(RECIPES, x, 'demo.html')))) {
  for (const mode of [
    { vp: 'desktop', reduced: false },
    { vp: 'mobile', reduced: false },
    { vp: 'desktop', reduced: true },
  ]) {
    test(`recipe ${r}: demo renders clean (${mode.vp}${mode.reduced ? ', reduced motion' : ''})`, { timeout: 120_000 }, async () => {
      const vp = pickViewports([mode.vp])[0];
      const ctx = await newContext(browser, vp, { reducedMotion: mode.reduced });
      const page = await ctx.newPage();
      const errors: string[] = [];
      const external: string[] = [];
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
      page.on('pageerror', (e) => errors.push(`pageerror: ${String(e.message ?? e).slice(0, 200)}`));
      page.on('request', (q) => { const u = q.url(); if (/^https?:/.test(u) && !u.startsWith(srv.url)) external.push(u.slice(0, 120)); });
      try {
        await page.goto(`${srv.url}${r}/demo.html`, { waitUntil: 'load', timeout: 30_000 });
        await page.evaluate(inpageScrollThrough, { stepRatio: 0.8, waitMs: 60 });
        await page.waitForTimeout(300);
        assert.deepEqual(errors, [], `${r}: console/page errors`);
        assert.deepEqual(external, [], `${r}: demo must be offline (no CDN, fonts or analytics)`);
        if (mode.reduced) {
          const m = await page.evaluate(inpageMeasure, { mobile: vp.mobile, tokenColors: [], tokenRadii: [] });
          assert.deepEqual(m.content.hiddenContent, [], `${r}: content stuck hidden under prefers-reduced-motion`);
        }
      } finally {
        await ctx.close();
      }
    });
  }
}

// Failure path (bug seen on a real site): when no frame can be loaded, scroll-sequence must fall back to the same
// still layout as reduced motion: unpinned, short, every caption readable. demo.html?fail makes every load reject.
test('recipe scroll-sequence: failed frames fall back to the still layout, nothing hidden', { timeout: 120_000 }, async () => {
  const vp = pickViewports(['desktop'])[0];
  const ctx = await newContext(browser, vp, { reducedMotion: false });
  const page = await ctx.newPage();
  try {
    await page.goto(`${srv.url}scroll-sequence/demo.html?fail`, { waitUntil: 'load', timeout: 30_000 });
    await page.waitForSelector('[data-seq].is-error', { timeout: 15_000 });
    await page.evaluate(inpageScrollThrough, { stepRatio: 0.8, waitMs: 60 });
    await page.waitForTimeout(800);
    const s = await page.evaluate(() => {
      const sec = document.querySelector('[data-seq]') as HTMLElement;
      const stage = sec.querySelector('[data-seq-stage]') as HTMLElement;
      const caps = [...sec.querySelectorAll('[data-seq-from]')].map((c) => getComputedStyle(c).opacity);
      return { position: getComputedStyle(stage).position, height: sec.offsetHeight, vh: innerHeight, caps };
    });
    assert.notEqual(s.position, 'sticky', 'stage is still pinned after the failure');
    assert.ok(s.height < s.vh * 2, `the scroll track is still tall after the failure (${s.height}px)`);
    assert.ok(s.caps.length > 0 && s.caps.every((o) => o === '1'), `captions hidden after the failure: ${s.caps.join(', ')}`);
    const m = await page.evaluate(inpageMeasure, { mobile: vp.mobile, tokenColors: [], tokenRadii: [] });
    assert.deepEqual(m.content.hiddenContent, [], 'content stuck hidden after a load failure');
  } finally {
    await ctx.close();
  }
});
