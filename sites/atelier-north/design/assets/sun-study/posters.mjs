// Renders the sun study's stills from the live scene itself (ASSET_PLAN.md § Live 3D): u = 0, 0.5 and 1, wide
// (a 1600×1000 canvas), into design/assets/raw/sunstudy/. Then:
//   bin/deos images optimize sites/atelier-north/design/assets/raw/sunstudy --out sites/atelier-north/public/img --widths 640,1080,1600
// Usage: node design/assets/sun-study/posters.mjs <url of a page with the sun study, e.g. http://localhost:3000/>
import { chromium } from '../../../../../node_modules/playwright/index.mjs';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const url = process.argv[2] ?? 'http://localhost:3000/';
const out = join(dirname(fileURLToPath(import.meta.url)), '../raw/sunstudy');
mkdirSync(out, { recursive: true });
const NAMES = { 0: 'morning', 0.5: 'noon', 1: 'dusk' };
// The header is 56 px: these viewports give a 1600×1000 and a 720×1080 canvas.
// Wide only: the triptych stacks the same three wide stills on phones (a tall frame of the phone framing is half empty
// without its caption plate).
const SETS = [{ set: 'wide', width: 1600, height: 1056 }];

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const { set, width, height } of SETS) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: 'networkidle' });
  // Only the model in the picture: no caption plate, no progress line, no dev overlay.
  await page.addStyleTag({ content: '.seq__plate, .seq__progress, nextjs-portal { display: none !important; }' });
  await page.locator('section.seq').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('section.seq')?.classList.contains('is-ready'), null, { timeout: 60_000 });
  for (const [u, name] of Object.entries(NAMES)) {
    await page.evaluate((u) => {
      const s = document.querySelector('section.seq');
      const st = s.querySelector('[data-seq-stage]');
      scrollTo(0, s.getBoundingClientRect().top + scrollY + (s.offsetHeight - st.offsetHeight) * u);
    }, Number(u));
    await page.waitForTimeout(3000); // the damped camera and sun settle well inside 3 s
    // A page clip of the canvas box: an element screenshot waits for the sticky canvas to be "stable" and can time out.
    const box = await page.locator('section.seq canvas').boundingBox();
    await page.screenshot({ path: join(out, `sunstudy-${name}-${set}.png`), clip: box });
    console.log(`sunstudy-${name}-${set}.png`);
  }
  await page.close();
}
await browser.close();
