#!/usr/bin/env node
// ASAP concept site: shared header, menu panels and footer, written into every page.
//
//   node build.mjs
//
// One source for the navigation (NAV below) and one body file per page in _src/. The script:
//   1. writes product.html, platform.html, agents.html, extensions.html, developers.html, company.html
//      from _src/<name>.html, wrapped in the shared header and footer;
//   2. rewrites the header and footer of index.html in place, between the "chrome:" comment markers;
//   3. stamps every local stylesheet and script with a fresh ?v= so browsers drop their cached copy.
// No dependencies. Edit NAV or the files in _src/, never the generated header or footer.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const read = f => readFileSync(join(here, f), 'utf8');
const now = new Date(), p2 = n => String(n).padStart(2, '0');
const V = `${p2(now.getMonth() + 1)}${p2(now.getDate())}${p2(now.getHours())}${p2(now.getMinutes())}`;

const GITHUB = 'https://github.com/Univers42';
const LINKEDIN = 'https://www.linkedin.com/groups/42835490/';

// The extension list in index.html is the single source for the marketplace and for every count below.
const home = read('index.html');
const store = home.match(/<ul class="store">[\s\S]*?<\/ul>/)?.[0];
if (!store) throw new Error('index.html: <ul class="store"> not found');
const count = re => (store.match(re) || []).length;
const N = {
  total: count(/<li /g), ok: count(/data-st="ok"/g), dev: count(/data-st="dev"/g), plan: count(/data-st="plan"/g),
  data: count(/data-cat="data"/g), built: count(/data-cat="built"/g), google: count(/data-cat="google"/g), work: count(/data-cat="work"/g),
};

// st: 'dev' = In development, 'plan' = Planned. No mark means Available or simply a page.
const NAV = [
  { id: 'product', label: 'Product', href: 'product.html',
    big: [['Product overview', 'product.html'], ['Workspace', 'product.html#workspace'], ['Pages', 'product.html#pages'], ['Databases', 'product.html#databases'],
      ['Knowledge graph', 'product.html#graph'], ['Whiteboard', 'product.html#whiteboard'], ['Messaging', 'product.html#messaging']],
    cols: [
      { h: 'Everyday', links: [['Command bar and shortcuts', 'index.html#speed'], ['Tasks', 'product.html#more'], ['Import', 'product.html#more'], ['Themes', 'product.html#more'], ['On a phone', 'product.html#more', 'dev']] },
      { h: 'Coming', links: [['Mail and Calendar', 'product.html#coming', 'dev'], ['Video rooms', 'product.html#coming', 'dev']] },
    ],
    card: { href: 'index.html#videos', img: 'img/tour-poster.jpg', k: 'Video · 2:22', t: 'Product tour', d: 'Databases, graph, whiteboard, permissions, agents and calendar, recorded in the running product.' } },
  { id: 'platform', label: 'Platform', href: 'platform.html',
    big: [['Platform overview', 'platform.html'], ['Data engines', 'platform.html#engines'], ['Permissions', 'platform.html#permissions'], ['Your machines', 'platform.html#machines'], ['Architecture', 'platform.html#architecture']],
    cols: [
      { h: 'Proof', links: [['Conformance results', 'platform.html#engines'], ['Measured speed', 'platform.html#numbers'], ['How we test', 'developers.html#tests']] },
      { h: 'For builders', links: [['Tokens and keys', 'platform.html#access'], ['MCP server', 'agents.html#mcp'], ['Documentation', 'developers.html#docs']] },
    ],
    card: { href: 'platform.html#engines', stat: '76 / 0', k: 'Checked 1 December 2026', t: 'Engine checks passed / failed', d: 'The same battery, run against seven data sources before we call any of them available.' } },
  { id: 'agents', label: 'Agents', href: 'agents.html',
    big: [['Agents overview', 'agents.html'], ['The built-in team', 'agents.html#team'], ['Approval before every write', 'agents.html#approval'], ['Memory you approve', 'agents.html#memory'], ['Skills you write', 'agents.html#skills']],
    cols: [
      { h: 'Connect', links: [['MCP server', 'agents.html#mcp'], ['Your own model key', 'agents.html#models']] },
      { h: 'Coming', links: [['Agents across other systems', 'agents.html#planned', 'plan']] },
    ],
    card: { href: 'agents.html#team', img: 'img/ui-assistant.jpg', k: 'In the workspace today', t: 'They propose. You decide.', d: 'Nothing an agent changes is saved until a person approves it.' } },
  { id: 'extensions', label: 'Extensions', href: 'extensions.html',
    big: [['All extensions', 'extensions.html'], ['Databases and APIs', 'extensions.html?cat=data#market'], ['Built in', 'extensions.html?cat=built#market'], ['Google', 'extensions.html?cat=google#market'], ['Work tools', 'extensions.html?cat=work#market']],
    cols: [
      { h: 'By status', links: [['Available', 'extensions.html?st=ok#market'], ['In development', 'extensions.html?st=dev#market', 'dev'], ['Planned', 'extensions.html?st=plan#market', 'plan']] },
      { h: 'How it works', links: [['What the labels mean', 'extensions.html#labels'], ['How an engine is checked', 'platform.html#engines']] },
    ],
    card: { href: 'extensions.html', stat: String(N.total), k: 'Extensions listed', t: `${N.ok} available today`, d: `${N.dev} in development and ${N.plan} planned. Each one carries its real status.` } },
  { id: 'developers', label: 'Developers', href: 'developers.html',
    big: [['Developers overview', 'developers.html'], ['Documentation', 'developers.html#docs'], ['Architecture', 'developers.html#architecture'], ['Testing', 'developers.html#tests'], ['Source code', 'developers.html#source']],
    cols: [
      { h: 'Start here', links: [['Getting started', 'developers.html#docs'], ['Supported engines', 'platform.html#engines'], ['Security model', 'developers.html#docs']] },
      { h: 'Access', links: [['Tokens and keys', 'platform.html#access'], ['MCP server', 'agents.html#mcp']] },
    ],
    card: { href: 'developers.html#tests', stat: '326', k: 'Counted in the public code', t: 'Browser test files', d: 'Plus 229 tests in the agent service and a conformance battery for every engine.' } },
  { id: 'company', label: 'Company', href: 'company.html',
    big: [['About ASAP', 'company.html'], ['Team', 'company.html#team'], ['How we label claims', 'company.html#claims'], ['Changelog', 'company.html#changelog'], ['Contact', 'company.html#contact']],
    cols: [
      { h: 'Legal', links: [['Privacy', 'company.html#legal'], ['Terms', 'company.html#legal'], ['Cookies', 'company.html#legal'], ['Your data rights', 'company.html#legal']] },
      { h: 'Follow', links: [['GitHub', GITHUB, 'ext'], ['LinkedIn', LINKEDIN, 'ext']] },
    ],
    card: { href: 'index.html#cta', stat: 'Early access', k: 'Opening to a few teams first', t: 'Tell us which tools you use.', d: 'We will show you what ASAP does with them.', cta: true } },
];

const LOGO = '<svg viewBox="0 0 120 120" aria-hidden="true"><path class="a" d="M21 104 L50 16 H70 L99 104 H80.5 L60 41.5 L39.5 104 Z"/><rect class="l" x="10" y="66" width="100" height="14" rx="7"/><circle class="l" cx="10" cy="73" r="9.5"/><circle class="l" cx="110" cy="73" r="9.5"/></svg>';
const ST = { dev: 'In development', plan: 'Planned' };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const out = h => /^https?:/.test(h);

function link([label, href, st]) {
  const mark = ST[st] ? ` <i class="mg-st ${st}">${ST[st]}</i>` : '';
  return `<a href="${esc(href)}"${out(href) ? ' rel="noopener"' : ''}>${esc(label)}${mark}${out(href) ? '<span class="mg-out" aria-hidden="true">↗</span>' : ''}</a>`;
}

function panel(m) {
  const c = m.card;
  const media = c.img ? `<img src="${c.img}" alt="" width="1600" height="1000" loading="lazy">` : `<span class="mg-stat">${esc(c.stat)}</span>`;
  return `      <div class="mg" id="mg-${m.id}" data-menu="${m.id}" role="group" aria-label="${m.label}">
        <div class="mg-big"><p class="mg-h">Explore ${m.label}</p>${m.big.map(link).join('')}</div>
${m.cols.map(col => `        <div class="mg-col"><p class="mg-h">${esc(col.h)}</p>${col.links.map(link).join('')}</div>`).join('\n')}
        <a class="mg-card${c.img ? '' : ' flat'}${c.cta ? ' go' : ''}" href="${esc(c.href)}">${media}<span class="mg-k">${esc(c.k)}</span><b>${esc(c.t)}</b><span class="mg-d">${esc(c.d)}</span></a>
      </div>`;
}

function header(page) {
  const top = m => `<li><a class="nav-top" href="${m.href}" data-menu="${m.id}"${page === m.id ? ' aria-current="page"' : ''}>${m.label}</a><button type="button" class="nav-x" data-menu="${m.id}" aria-expanded="false" aria-controls="mg-${m.id}" aria-label="Show the ${m.label} menu"><svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></li>`;
  return `<header class="nav" data-over="dark">
  <div class="nav-in">
    <a class="logo" href="${page === 'home' ? '#top' : 'index.html'}" aria-label="ASAP, home">
      ${LOGO}
      <span>ASAP</span>
    </a>
    <nav class="nav-main" aria-label="Main">
      <ul>
        ${NAV.map(top).join('\n        ')}
      </ul>
    </nav>
    <div class="nav-end"><button type="button" class="nav-k" data-palette aria-label="Open the command bar"><span>Commands</span><kbd data-mod>Ctrl</kbd><kbd>K</kbd></button><a class="nav-link" href="index.html#cta">Sign in</a><a class="pill sm" href="index.html#cta">Get early access</a><a class="nav-burger" href="#sitemap" aria-label="Menu"><span aria-hidden="true"></span></a></div>
  </div>
  <div class="mega" id="mega">
    <div class="mega-in">
${NAV.map(panel).join('\n')}
    </div>
  </div>
</header>`;
}

function footer(page) {
  const col = m => `<div><h4><a href="${m.href}">${m.label}</a></h4>${m.big.slice(1).map(([l, h]) => `<a href="${esc(h)}">${esc(l)}</a>`).join('')}</div>`;
  const small = page === 'home'
    ? 'Product images and recordings were captured on 1 December 2026 in the ASAP development deployment, using the Acme demo workspace; the product’s previous name was replaced with ASAP on screen and machine names were anonymised. Timings were measured the same day (method beside each number). 3D illustrations are renders, not photographs. The guide character and its Architect, Writer and Analyst forms are illustrations of ASAP’s built-in agents, not people and not live agents on this page. Concept page — not yet approved.'
    : 'Product images and recordings were captured on 1 December 2026 in the ASAP development deployment, using the Acme demo workspace; the product’s previous name was replaced with ASAP on screen and machine names were anonymised. Check results and timings were measured the same day, with the method beside each number. Counts of files and tests were taken from the public code. Concept page — not yet approved.';
  return `<footer class="foot" id="sitemap">
  <div class="foot-in">
    <div class="foot-brand"><a class="brand" href="${page === 'home' ? '#top' : 'index.html'}" aria-label="ASAP, home">${LOGO}<span>ASAP</span></a><p>One place for everyday work.</p><a class="pill sm" href="index.html#cta">Get early access</a></div>
    ${NAV.map(col).join('\n    ')}
  </div>
  <div class="foot-base">
    <p class="foot-key"><span class="st ok">Available</span><span class="st dev">In development</span><span class="st plan">Planned</span><a href="company.html#claims">What the labels mean</a></p>
    <p class="foot-legal"><a href="company.html#legal">Privacy</a><a href="company.html#legal">Terms</a><a href="company.html#legal">Cookies</a><a href="company.html#legal">Your data rights</a><a href="${GITHUB}" rel="noopener">GitHub</a><a href="${LINKEDIN}" rel="noopener">LinkedIn</a></p>
  </div>
  <p class="small">${small}</p>
</footer>`;
}

// On the home page a link to "index.html#x" is a jump inside the page.
const local = (html, page) => page === 'home' ? html.replace(/href="index\.html(#[^"]*)"/g, 'href="$1"') : html;
const stamp = html => html.replace(/(href|src)="((?:journey\/)?[a-z0-9]+\.(?:css|js))(?:\?v=\d+)?"/g, `$1="$2?v=${V}"`);

const CTA = `
  <section class="band">
    <div class="band-in" data-reveal>
      <h2>Get early access.</h2>
      <p>We are opening ASAP to a small number of teams first. Tell us which tools you use and we will show you what ASAP does with them.</p>
      <p class="ctas"><a class="pill" href="index.html#cta">Request access</a><a class="pill glass" href="index.html#videos">Watch the product tour</a></p>
    </div>
  </section>`;

const PAGES = ['product', 'platform', 'agents', 'extensions', 'developers', 'company'];
const fill = s => s.replace(/\{\{store\}\}/g, store).replace(/\{\{n\.(\w+)\}\}/g, (_, k) => { if (!(k in N)) throw new Error(`unknown count ${k}`); return N[k]; });

for (const id of PAGES) {
  const src = read(`_src/${id}.html`);
  const meta = src.match(/^<!--\s*title:\s*(.*?)\s*\|\s*description:\s*(.*?)\s*-->/);
  if (!meta) throw new Error(`_src/${id}.html: first line must be <!-- title: … | description: … -->`);
  const body = fill(src.slice(meta[0].length).trim());
  const html = `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${meta[1]}</title>
<meta name="description" content="${esc(meta[2])}">
<link rel="icon" href="../brand/marks/through-line-icon.svg">
<link rel="stylesheet" href="site.css">
<link rel="stylesheet" href="sections.css">
<link rel="stylesheet" href="night.css">
<link rel="stylesheet" href="nav.css">
<link rel="stylesheet" href="pages.css">
<link rel="stylesheet" href="touch.css">
<script>document.documentElement.classList.replace("no-js", "js")</script>
</head>
<body class="inner-page">
<a class="skip" href="#main">Skip to content</a>

${header(id)}

<main id="main" class="page page-${id}">
${body}
${CTA}
</main>

${footer(id)}

${id === 'extensions' ? '<script src="ext.js" defer></script>\n' : ''}<script src="nav.js" defer></script>
<script src="page.js" defer></script>
<script src="palette.js" defer></script>
</body>
</html>
`;
  writeFileSync(join(here, `${id}.html`), stamp(html));
}

// index.html keeps its own body; only the header, the footer and the two shared files are managed here.
let h = home;
const swap = (name, re, html) => {
  const block = `<!-- chrome:${name} · generated by build.mjs, edit NAV there -->\n${html}\n<!-- /chrome:${name} -->`;
  const marked = new RegExp(`<!-- chrome:${name}[\\s\\S]*?<!-- /chrome:${name} -->`);
  if (marked.test(h)) h = h.replace(marked, () => block);
  else if (re.test(h)) h = h.replace(re, () => block);
  else throw new Error(`index.html: ${name} not found`);
};
swap('header', /<header class="nav"[\s\S]*?<\/header>/, local(header('home'), 'home'));
swap('footer', /<footer class="foot"[\s\S]*?<\/footer>/, local(footer('home'), 'home'));
if (!/href="nav\.css/.test(h)) h = h.replace(/(<link rel="stylesheet" href="night\.css[^>]*>)/, '$1\n<link rel="stylesheet" href="nav.css">');
if (!/href="touch\.css/.test(h)) h = h.replace(/(<link rel="stylesheet" href="nav\.css[^>]*>)/, '$1\n<link rel="stylesheet" href="touch.css">');
if (!/src="nav\.js/.test(h)) h = h.replace(/(<script src="site\.js[^>]*><\/script>)/, '<script src="nav.js" defer></script>\n$1');
writeFileSync(join(here, 'index.html'), stamp(h));

console.log(`built ${PAGES.length} pages + index.html · v=${V} · extensions: ${N.total} (${N.ok} available, ${N.dev} in development, ${N.plan} planned)`);
