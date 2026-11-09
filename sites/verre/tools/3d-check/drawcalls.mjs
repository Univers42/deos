// VERRE live-3D check (design/notes/3d-process.md): draw calls and triangles per frame of the live scene (renderer.info), via an intercepted copy of the module.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../../site/motion/flight-3d.js', import.meta.url), 'utf8')
  .replace('    renderer.render(scene, camera);\n    if (!destroyed', '    renderer.render(scene, camera);\n    window.__info = { ...renderer.info.render, programs: renderer.info.programs?.length, textures: renderer.info.memory.textures, geometries: renderer.info.memory.geometries };\n    if (!destroyed');
if (!src.includes('window.__info')) throw new Error('hook not inserted');
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const b = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=vulkan', '--enable-features=Vulkan'] });
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: w < 768 ? 3 : 1 });
  await p.route('**/motion/flight-3d.js', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: src }));
  await p.goto('http://localhost:3001/', { waitUntil: 'load' });
  const top = await p.evaluate(() => document.querySelector('[data-seq]').getBoundingClientRect().top + scrollY);
  await p.evaluate((y) => scrollTo(0, y - 200), top);
  await p.waitForFunction(() => document.querySelector('[data-seq]').classList.contains('is-ready'), null, { timeout: 30000 });
  const span = await p.evaluate(() => document.querySelector('[data-seq]').getBoundingClientRect().height - innerHeight);
  const out = [];
  for (const u of [0, 0.5, 1]) {
    await p.evaluate((y) => scrollTo(0, y), Math.round(top + u * span));
    await p.waitForTimeout(1200);
    out.push([u, await p.evaluate(() => window.__info)]);
  }
  await p.waitForTimeout(2500);
  const idle = await p.evaluate(() => new Promise((res) => { const before = JSON.stringify(window.__info); window.__info = null; setTimeout(() => res(window.__info === null ? 'no frame drawn in 2 s idle' : 'drew while idle'), 2000); }));
  console.log(`${w}x${h}`, JSON.stringify(out), idle);
  await b.close();
}
