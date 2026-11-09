// VERRE live-3D check (design/notes/3d-process.md): A/B the desktop cost on the GPU by serving edited copies of flight-3d.js through request interception.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../../site/motion/flight-3d.js', import.meta.url), 'utf8');
const variants = {
  baseline: (s) => s,
  'trans0.5': (s) => s.replace("renderer.transmissionResolutionScale = phone ? 0.5 : 1;", 'renderer.transmissionResolutionScale = 0.5;'),
  noAA: (s) => s.replace('antialias: true', 'antialias: false'),
  'noAA+trans0.5': (s) => s.replace('antialias: true', 'antialias: false').replace("renderer.transmissionResolutionScale = phone ? 0.5 : 1;", 'renderer.transmissionResolutionScale = 0.5;'),
  noPointLights: (s) => s.replace('scene.add(wax, tumbler, flame, halo, mirror, light);', 'scene.add(wax, tumbler, flame, halo, mirror);'),
};
const dpr = Number(process.argv[2] ?? 1);
for (const [name, edit] of Object.entries(variants)) {
  const b = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=vulkan', '--enable-features=Vulkan'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: dpr });
  await p.route('**/motion/flight-3d.js', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: edit(src) }));
  await p.goto('http://localhost:3001/', { waitUntil: 'load' });
  const top = await p.evaluate(() => document.querySelector('[data-seq]').getBoundingClientRect().top + scrollY);
  await p.evaluate((y) => scrollTo(0, y - 200), top);
  await p.waitForFunction(() => document.querySelector('[data-seq]').classList.contains('is-ready'), null, { timeout: 30000 });
  await p.waitForTimeout(1500);
  await p.evaluate(() => {
    window.__long = []; window.__frames = [];
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__long.push(Math.round(e.duration)); }).observe({ type: 'longtask' });
    let last = performance.now();
    const f = (t) => { window.__frames.push(t - last); last = t; requestAnimationFrame(f); };
    requestAnimationFrame(f);
  });
  const sec = await p.evaluate(() => document.querySelector('[data-seq]').getBoundingClientRect().height);
  for (let y = 0; y < sec; y += 60) { await p.mouse.wheel(0, 60); await p.waitForTimeout(16); }
  await p.waitForTimeout(2000);
  const r = await p.evaluate(() => {
    const f = window.__frames.slice(2).sort((a, b) => a - b);
    const q = (k) => Math.round(f[Math.floor(k * (f.length - 1))] * 10) / 10;
    return { p50: q(0.5), p95: q(0.95), max: q(1), long: window.__long.length, longMax: Math.max(0, ...window.__long), canvas: document.querySelector('[data-seq-canvas]').width + 'x' + document.querySelector('[data-seq-canvas]').height };
  });
  console.log(`dpr ${dpr} ${name.padEnd(14)}`, JSON.stringify(r));
  await b.close();
}
