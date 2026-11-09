// VERRE live-3D check (design/notes/3d-process.md): on the GPU (Iris Xe via ANGLE/Vulkan), scroll through the flight with wheel steps and record long tasks
// and the frame interval, desktop and phone.
import { chromium } from 'playwright';
for (const [w, h, dpr] of [[1440, 900, 1], [390, 844, 3]]) {
  const b = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=vulkan', '--enable-features=Vulkan'] });
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, isMobile: w < 768, hasTouch: w < 768 });
  const logs = [], transfers = [];
  p.on('requestfinished', async (req) => { const u = new URL(req.url()).pathname; if (/^\/(vendor|motion|data|ui)\/|flight-/.test(u)) { const z = await req.sizes(); transfers.push([u, z.responseBodySize, z.responseHeadersSize]); } });
  p.on('console', (m) => logs.push(`${m.type()}: ${m.text().slice(0, 160)}`));
  p.on('pageerror', (e) => logs.push(`pageerror: ${e.message}`));
  await p.goto('http://localhost:3001/', { waitUntil: 'load' });
  const top = await p.evaluate(() => document.querySelector('[data-seq]').getBoundingClientRect().top + scrollY);
  await p.evaluate((y) => scrollTo(0, y - 200), top);
  await p.waitForFunction(() => document.querySelector('[data-seq]').classList.contains('is-ready'), null, { timeout: 30000 });
  await p.evaluate(() => {
    window.__long = []; window.__frames = [];
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__long.push(Math.round(e.duration)); }).observe({ type: 'longtask' });
    let last = performance.now();
    const f = (t) => { window.__frames.push(t - last); last = t; if (window.__frames.length < 100000) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  });
  const sec = await p.evaluate(() => document.querySelector('[data-seq]').getBoundingClientRect().height);
  for (let y = 0; y < sec; y += 60) { await p.mouse.wheel(0, 60); await p.waitForTimeout(16); }
  await p.waitForTimeout(2500);
  const r = await p.evaluate(() => {
    const f = window.__frames.slice(2).sort((a, b) => a - b);
    const q = (k) => Math.round(f[Math.floor(k * (f.length - 1))] * 10) / 10;
    const gl = document.querySelector('[data-seq-canvas]')?.getContext('webgl2');
    const info = gl?.getExtension('WEBGL_debug_renderer_info');
    return { renderer: info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL).slice(0, 60) : '?', frames: f.length, p50: q(0.5), p95: q(0.95), max: q(1), longTasks: window.__long, readout: document.querySelector('[data-readout]').textContent, progress: getComputedStyle(document.querySelector('[data-seq]')).getPropertyValue('--seq-progress') };
  });
  console.log(`${w}x${h}@${dpr}`, JSON.stringify(r), '\n  ' + (logs.join('\n  ') || '(no console output)'));
  console.log('  transfer (encoded body bytes):', transfers.map(([u, b]) => `${u} ${b}`).join(' · '));
  const three = transfers.filter(([u]) => /vendor|flight-3d|readout|flight-scene/.test(u)).reduce((a, [, b]) => a + b, 0);
  console.log('  deferred 3D total (three.module + three.core + flight-3d + readout + scene json):', three);
  await b.close();
}
