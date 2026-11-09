// VERRE live-3D check (design/notes/3d-process.md): console output of the live scene without screenshots; then the reduced-motion and no-WebGL stills.
import { chromium } from 'playwright';
const run = async (label, launch, ctx, shoot) => {
  const b = await chromium.launch(launch);
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, ...ctx });
  const logs = [];
  p.on('console', (m) => logs.push(`${m.type()}: ${m.text().slice(0, 160)}`));
  p.on('pageerror', (e) => logs.push(`pageerror: ${e.message}`));
  await p.goto('http://localhost:3001/', { waitUntil: 'load' });
  const top = await p.evaluate(() => document.querySelector('[data-seq]').getBoundingClientRect().top + scrollY);
  await p.evaluate((y) => scrollTo(0, y), top);
  await p.waitForTimeout(12000);
  await p.evaluate((y) => scrollTo(0, y + 600), top);
  await p.waitForTimeout(6000);
  const state = await p.evaluate(() => ({ cls: document.querySelector('[data-seq]').className, canvas: !!document.querySelector('[data-seq-canvas]'), h: Math.round(document.querySelector('[data-seq]').getBoundingClientRect().height), hiddenCaptions: [...document.querySelectorAll('.flight__caption')].filter((c) => getComputedStyle(c).opacity === '0').length }));
  if (shoot) { await p.evaluate((y) => scrollTo(0, y - 64), top); await p.waitForTimeout(500); await p.screenshot({ path: `/tmp/verre-build/fb-${label}.png`, fullPage: false }); }
  console.log(label, JSON.stringify(state), '\n  ' + (logs.join('\n  ') || '(no console output)'));
  await b.close();
};
await run('live-noshot', {}, {}, false);
await run('reduced', {}, { reducedMotion: 'reduce' }, true);
await run('nowebgl', { args: ['--disable-webgl', '--disable-webgl2'] }, {}, true);
