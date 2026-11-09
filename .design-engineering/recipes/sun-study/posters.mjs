// posters.mjs — DEOS recipe sun-study. Renders the fallback stills FROM THE LIVE SCENE (so the triptych, the poster
// under the canvas and the live 3D are one picture). Adapted from sites/atelier-north/design/assets/sun-study/posters.mjs.
// Usage (dev server running):
//   node posters.mjs <page url> <out dir> [section selector=section.seq] [WxH=1600x1056] [noon u=0.5]
//   bin/deos images optimize <out dir> --out <site>/public/img --widths 640,1080,1600
// The viewport height includes the site header: 1600×1056 gave Atelier North (56 px header) a 1600×1000 canvas.
// Run from the DEOS repo so the root node_modules/playwright resolves.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [url, outArg, selector = 'section.seq', size = '1600x1056', noonU = '0.5'] = process.argv.slice(2);
if (!url || !outArg) {
  console.error('usage: node posters.mjs <url> <out dir> [selector] [WxH]');
  process.exit(2);
}
const out = resolve(outArg);
mkdirSync(out, { recursive: true });
const [width, height] = size.split('x').map(Number);
// noon u: the highest-sun frame ÷ (frames − 1). 0.5 is 1.5 frames past noon on a 72-frame equinox day (33.8° vs 33.9°).
const SHOTS = [[0, 'morning'], [Number(noonU), 'noon'], [1, 'dusk']];

// SwiftShader: headless Chromium has no GPU; these flags give it a software WebGL2 (slow, but deterministic).
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle' });
// Only the model in the picture: no caption plate, no progress line, no framework dev overlay.
await page.addStyleTag({ content: `${selector} .seq__plate, ${selector} .seq__progress, nextjs-portal { display: none !important; }` });
await page.locator(selector).scrollIntoViewIfNeeded();
await page.waitForFunction((sel) => document.querySelector(sel)?.classList.contains('is-ready'), selector, { timeout: 60_000 });
for (const [u, name] of SHOTS) {
  await page.evaluate(([sel, u]) => {
    const s = document.querySelector(sel);
    const st = s.querySelector('[data-seq-stage]');
    scrollTo(0, s.getBoundingClientRect().top + scrollY + (s.offsetHeight - st.offsetHeight) * u);
  }, [selector, u]);
  await page.waitForTimeout(3000); // the damped camera and sun settle well inside 3 s (λ 5)
  await page.locator(`${selector} canvas`).screenshot({ path: join(out, `sunstudy-${name}.png`) });
  console.log(`sunstudy-${name}.png`);
}
await browser.close();
