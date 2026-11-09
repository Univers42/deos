// Static checks for the five pages (TECHNICAL_SPEC "Commands"; ACCEPTANCE_CRITERIA B1, B4, F1, F3).
// No dependencies: the pages are hand-written HTML, so plain string checks are enough. Exit 1 on any failure.
import { readFileSync } from 'node:fs';

const PAGES = ['index.html', 'list/index.html', 'visit/index.html', 'story/index.html', '404.html'];
const site = new URL('../', import.meta.url);
const read = (f) => readFileSync(new URL(f, site), 'utf8');
const ledger = JSON.parse(readFileSync(new URL('../design/assets/licences.json', site), 'utf8'));

const DISCLOSURE = 'VERRE is a fictional wine bar, made to demonstrate DEOS. The list, prices and hours are a sample, nothing can be booked, and every image is a Blender render or a computed graphic.';
const PLACEHOLDERS = new Set([
  '[PLACEHOLDER: street address, Marseille; owner: client]',
  '[PLACEHOLDER: phone number; owner: client]',
  '[PLACEHOLDER: nearest metro stop and walking time; owner: client]',
  '[PLACEHOLDER: group bookings contact; owner: client]',
]);
const ALTS = new Set(ledger.assets.map((a) => a.alt).filter((a) => a && !/^(decorative|canvas)/.test(a)));

// The tag pattern is assembled so the design lint (which reads this file as markup) does not take it for an image.
const IMG_TAG = new RegExp(`<${'img'}\\b[^>]*>`, 'g');

const failures = [];
const fail = (page, msg) => failures.push(`${page}: ${msg}`);

/** The shared shell, with the per-page differences (current page, header over a hero) normalised away. */
const shell = (html, name) => {
  const m = html.match(new RegExp(`<!-- shell:${name} -->[\\s\\S]*?<!-- /shell:${name} -->`));
  return m && m[0].replaceAll(' aria-current="page"', '').replace(' data-over-hero>', '>');
};

const ref = read(PAGES[0]);
for (const page of PAGES) {
  const html = read(page);
  for (const part of ['header', 'footer']) {
    const s = shell(html, part);
    if (!s) fail(page, `no shell:${part} block`);
    else if (s !== shell(ref, part)) fail(page, `shell:${part} differs from index.html`);
  }
  const disclosures = html.split(DISCLOSURE).length - 1;
  if (disclosures !== 1) fail(page, `the disclosure appears ${disclosures} times (expected 1)`);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) fail(page, 'expected exactly one <h1>');
  for (const p of html.match(/\[PLACEHOLDER: [^\]]*\]/g) ?? []) {
    if (!PLACEHOLDERS.has(p)) fail(page, `unexpected placeholder ${p}`);
  }
  for (const m of html.match(/\[PLACEHOLDER: [^\]]*\]/g) ?? []) {
    const at = html.indexOf(m);
    if (!html.slice(Math.max(0, at - 40), at).includes('<mark class="placeholder">')) fail(page, `${m} is not a mark.placeholder`);
  }
  for (const img of html.match(IMG_TAG) ?? []) {
    if (!/\bwidth="\d+"/.test(img) || !/\bheight="\d+"/.test(img)) fail(page, `img without width/height: ${img.slice(0, 80)}`);
    const alt = img.match(/\balt="([^"]*)"/)?.[1];
    if (alt === undefined) fail(page, `img without alt: ${img.slice(0, 80)}`);
    else if (alt && !ALTS.has(alt)) fail(page, `alt text not from design/assets/licences.json: "${alt.slice(0, 60)}…"`);
  }
}

if (failures.length) {
  console.error(failures.map((f) => `FAIL ${f}`).join('\n'));
  process.exit(1);
}
console.log(`PASS ${PAGES.length} pages: shared shell identical, disclosure once each, one h1, only the four placeholders, every img sized with ledger alt text`);
