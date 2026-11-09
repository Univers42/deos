// VERRE live-3D check (design/notes/3d-process.md): drive the live flight in Chromium and screenshot it at a few scroll positions.
import { chromium } from 'playwright';
const [w, h, tag] = [Number(process.argv[2] ?? 1440), Number(process.argv[3] ?? 900), process.argv[4] ?? 'd'];
const b = await chromium.launch({ args: process.env.GPU === '0' ? [] : ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=vulkan', '--enable-features=Vulkan'] });
const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: w < 768 ? 2 : 1 });
const logs = [];
p.on('console', (m) => logs.push(`${m.type()}: ${m.text().slice(0, 300)}`));
p.on('pageerror', (e) => logs.push(`pageerror: ${e.message}`));
await p.goto('http://localhost:3001/', { waitUntil: 'load' });
const sec = await p.evaluate(() => { const s = document.querySelector('[data-seq]'); const r = s.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
await p.evaluate((y) => scrollTo(0, y), sec.top);
await p.waitForFunction(() => document.querySelector('[data-seq]').classList.contains('is-ready') || document.querySelector('[data-seq]').classList.contains('is-error'), null, { timeout: 60000 }).catch(() => {});
Object.assign(sec, await p.evaluate(() => { const s = document.querySelector('[data-seq]'); const r = s.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; }));
console.log('t', Date.now() % 100000, 'classes', await p.evaluate(() => document.querySelector('[data-seq]').className));
for (const u of (process.argv[5] ?? '0,0.3,0.508,0.7,1').split(',').map(Number)) {
  const span = sec.h - h;
  await p.evaluate((y) => scrollTo(0, y), Math.round(sec.top + u * span));
  await p.waitForTimeout(Number(process.env.WAIT ?? 2600));
  await p.screenshot({ path: `/tmp/verre-build/3d-${tag}-${u}.png` });
  console.log('frameRect', JSON.stringify(await p.evaluate(() => { const r = document.querySelector('[data-seq-frame]').getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; })));
  console.log(u, await p.evaluate(() => [document.querySelector('[data-readout]').textContent, getComputedStyle(document.querySelector('[data-seq]')).getPropertyValue('--seq-progress')]));
}
console.log(logs.join('\n'));
await b.close();
