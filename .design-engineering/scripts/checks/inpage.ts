// Runs INSIDE the page (serialized by Playwright). Must be self-contained: no imports, no closures.
// Thresholds credit: ictechgy/design-harness (Apache-2.0) for overflow/clipping/sticky/line-length/flat-hierarchy/colour-noise,
// plugin87/ux-ui-agent-skills (MIT) for computed-style template tells. Reimplemented, not copied.

export type InpageOptions = {
  mobile: boolean;
  tokenColors: string[]; // hex values from tokens.json (resolved); empty = skip adherence
  tokenRadii: number[];  // px
};

export async function inpageMeasure(opts: InpageOptions) {
  const vw = window.innerWidth, vh = window.innerHeight;
  const MAX = 12;
  const DEFAULT_FONTS = ['inter', 'roboto', 'arial', 'helvetica', 'helvetica neue', 'system-ui', '-apple-system', 'blinkmacsystemfont', 'segoe ui', 'open sans', 'poppins', 'montserrat', 'lato', 'sans-serif'];

  const sel = (el: Element): string => {
    const parts: string[] = [];
    let cur: Element | null = el;
    for (let depth = 0; cur && cur !== document.body && depth < 4; depth++) {
      let p = cur.tagName.toLowerCase();
      if (cur.id) { parts.unshift(`${p}#${cur.id}`); break; }
      const cls = [...cur.classList].filter((c) => !/^(css|sc|jsx|_)-|[0-9a-f]{6}/i.test(c)).slice(0, 2);
      if (cls.length) p += '.' + cls.join('.');
      const parent: Element | null = cur.parentElement;
      if (parent) {
        const same = [...parent.children].filter((c) => c.tagName === cur!.tagName);
        if (same.length > 1) p += `:nth-of-type(${same.indexOf(cur) + 1})`;
      }
      parts.unshift(p);
      cur = parent;
    }
    return parts.join(' > ');
  };
  const cs = (el: Element) => getComputedStyle(el);
  const ownText = (el: Element) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent ?? '').join('').trim();
  const isRendered = (el: Element) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    const s = cs(el);
    return s.display !== 'none' && s.visibility !== 'hidden';
  };
  const docRect = (el: Element) => { const r = el.getBoundingClientRect(); return { x: Math.round(r.left + scrollX), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height) }; };

  // colour normalisation through canvas handles every CSS colour syntax the browser knows
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const ctx = cv.getContext('2d', { willReadFrequently: true })!;
  const norm = (c: string): [number, number, number, number] | null => {
    if (!c || c === 'transparent' || c === 'rgba(0, 0, 0, 0)') return null;
    ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = '#010203'; ctx.fillStyle = c;
    if (ctx.fillStyle === '#010203' && c.replace(/\s/g, '') !== '#010203') return null;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return d[3] === 0 ? null : [d[0], d[1], d[2], Math.round((d[3] / 255) * 100) / 100];
  };
  const hex = (c: [number, number, number, number]) => '#' + c.slice(0, 3).map((v) => v.toString(16).padStart(2, '0')).join('') + (c[3] < 1 ? Math.round(c[3] * 255).toString(16).padStart(2, '0') : '');
  const hsl = (c: number[]) => {
    const [r, g, b] = c.map((v) => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); const l = (mx + mn) / 2;
    if (mx === mn) return { h: 0, s: 0, l };
    const d = mx - mn; const s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return { h: h * 60, s, l };
  };

  const all = [...document.body.querySelectorAll('*')].slice(0, 6000);
  const rendered = all.filter(isRendered);

  // ---------- layout ----------
  const clippedByAncestor = (el: Element) => {
    for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
      const ox = cs(p).overflowX;
      if (ox === 'hidden' || ox === 'clip' || ox === 'auto' || ox === 'scroll') return true;
    }
    return false;
  };
  const docW = document.documentElement.scrollWidth;
  const overflowOffenders: Array<{ selector: string; right: number; left: number }> = [];
  if (docW > vw + 2) {
    const offenders = rendered.filter((el) => { const r = el.getBoundingClientRect(); return (r.right > vw + 2 || r.left < -2) && !clippedByAncestor(el); });
    const set = new Set(offenders);
    for (const el of offenders) if (!el.parentElement || !set.has(el.parentElement)) {
      const r = el.getBoundingClientRect();
      overflowOffenders.push({ selector: sel(el), right: Math.round(r.right), left: Math.round(r.left) });
    }
    overflowOffenders.sort((a, b) => b.right - a.right);
  }

  const clipped: Array<{ selector: string; text: string }> = [];
  for (const el of rendered) {
    if (clipped.length >= MAX) break;
    const t = ownText(el); if (!t) continue;
    const s = cs(el);
    const hides = (v: string) => v === 'hidden' || v === 'clip';
    if (!(hides(s.overflowX) || hides(s.overflowY))) continue;
    if (s.textOverflow === 'ellipsis' || (s as any).webkitLineClamp && (s as any).webkitLineClamp !== 'none') continue;
    const he = el as HTMLElement;
    if (he.scrollWidth > he.clientWidth + 1 || he.scrollHeight > he.clientHeight + 1) clipped.push({ selector: sel(el), text: t.slice(0, 60) });
  }

  const interactive = rendered.filter((el) => el.matches('a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=link], [tabindex]:not([tabindex="-1"])'));
  const tapTargets: Array<{ selector: string; w: number; h: number; text: string }> = [];
  let tapAdvisory = 0;
  if (opts.mobile) {
    for (const el of interactive) {
      const r = el.getBoundingClientRect();
      const s = cs(el);
      const inlineInText = s.display === 'inline' && !!el.parentElement && ownText(el.parentElement).length > 0;
      if (inlineInText) continue;
      if (r.width < 24 || r.height < 24) { if (tapTargets.length < MAX) tapTargets.push({ selector: sel(el), w: Math.round(r.width), h: Math.round(r.height), text: (el.textContent ?? '').trim().slice(0, 30) }); }
      else if (r.width < 44 || r.height < 44) tapAdvisory++;
    }
  }

  const stickyObstruction: Array<{ selector: string; heightPct: number }> = [];
  for (const el of rendered) {
    const s = cs(el);
    if (s.position !== 'fixed' && !(s.position === 'sticky' && el.matches('header, nav, [role=banner], [role=navigation]'))) continue;
    const r = el.getBoundingClientRect();
    const inView = r.bottom > 0 && r.top < vh;
    if (inView && r.height >= 0.22 * vh && r.width >= 0.5 * vw && r.height < 0.95 * vh) stickyObstruction.push({ selector: sel(el), heightPct: Math.round((r.height / vh) * 100) });
  }

  const longLines: Array<{ selector: string; chars: number }> = [];
  const shortLines: Array<{ selector: string; chars: number }> = [];
  for (const el of rendered.filter((e) => e.matches('p, li, dd, blockquote'))) {
    const text = (el.textContent ?? '').trim();
    if (text.length < 140) continue;
    const s = cs(el);
    const fs = parseFloat(s.fontSize);
    const lh = s.lineHeight === 'normal' ? fs * 1.2 : parseFloat(s.lineHeight);
    const lines = Math.max(1, Math.round(el.getBoundingClientRect().height / lh));
    const cpl = Math.round(text.length / lines);
    if (cpl > 95 && longLines.length < MAX) longLines.push({ selector: sel(el), chars: cpl });
    if (!opts.mobile && fs <= 20 && cpl < 28 && lines > 3 && shortLines.length < MAX) shortLines.push({ selector: sel(el), chars: cpl });
  }

  // ---------- content ----------
  const insideClosed = (el: Element) => !!el.closest('details:not([open]), dialog:not([open]), [hidden], [aria-hidden="true"], [inert], template, noscript');
  const effectiveOpacity = (el: Element) => { let o = 1; for (let p: Element | null = el; p; p = p.parentElement) o *= parseFloat(cs(p).opacity || '1'); return o; };
  const hiddenContent: Array<{ selector: string; text: string; opacity: number }> = [];
  for (const el of all) {
    if (hiddenContent.length >= MAX) break;
    const t = ownText(el); if (t.length < 3) continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 4 || r.height <= 4) continue;              // sr-only and collapsed content
    if (r.right < 0 || r.left > vw) continue;                 // off-canvas drawers
    if (insideClosed(el) || el.closest('nav, [role=dialog], [aria-modal="true"], [role=menu]')) continue;
    // focus-revealed controls (skip links) belong to the interact Tab loop, which fails them if they stay invisible on focus
    if (el.closest('a[href], button, summary, [tabindex]:not([tabindex="-1"])')) continue;
    const s = cs(el);
    if (s.display === 'none') continue;
    if ((window as unknown as { __deosSeen?: WeakSet<Element> }).__deosSeen?.has(el)) continue; // shown at some scroll position
    const op = effectiveOpacity(el);
    if (op < 0.05 || s.visibility === 'hidden') hiddenContent.push({ selector: sel(el), text: t.slice(0, 50), opacity: Math.round(op * 100) / 100 });
  }

  const bodyText = document.body.innerText || '';
  const placeholderRe = /lorem ipsum|dolor sit amet|\bTODO\b|\bTBD\b|your (company|name|logo|tagline) here|placeholder text|\[insert|xx+\.xx|John Doe|Jane Doe|example\.com/gi;
  const placeholderText = [...new Set((bodyText.match(placeholderRe) ?? []).map((m) => m.toLowerCase()))];
  const imgPlaceholderRe = /placehold|via\.placeholder|dummyimage|picsum\.photos|placekitten|loremflickr|fakeimg/i;

  const images = [...document.images];
  const imgIssues = { broken: [] as string[], missingAlt: [] as string[], upscaled: [] as Array<{ src: string; natural: number; needed: number }>, oversized: [] as Array<{ src: string; natural: number; needed: number }>, noDimensions: [] as string[], placeholder: [] as string[], neverLoaded: [] as string[], repeated: [] as string[] };
  const short = (s: string) => s.replace(location.origin, '').slice(0, 90);
  // With a w-descriptor srcset, img.naturalWidth is density-corrected (CSS px); the file's own pixels come from
  // decoding currentSrc on its own (from the cache).
  const filePx = new Map<string, number>();
  await Promise.all([...new Set(images.filter((i) => i.complete && i.naturalWidth && i.currentSrc).map((i) => i.currentSrc))].map(async (u) => {
    const probe = new Image();
    probe.src = u;
    try { await Promise.race([probe.decode(), new Promise((_, no) => setTimeout(no, 3000))]); filePx.set(u, probe.naturalWidth); } catch { /* keep naturalWidth */ }
  }));
  for (const img of images) {
    const src = img.currentSrc || img.src;
    if (imgPlaceholderRe.test(src)) imgIssues.placeholder.push(short(src));
    if (!img.hasAttribute('alt')) imgIssues.missingAlt.push(short(src) || sel(img));
    if (img.complete && img.naturalWidth === 0 && src) { imgIssues.broken.push(short(src)); continue; }
    // After a full scroll-through every lazy image has been near the viewport; one still pending is hidden from the
    // loader (a clip reveal or opacity that never ran keeps it at zero visible area), so the reader never sees it.
    // display:none (on the image or an ancestor) means not rendered on purpose, e.g. a fallback still: no client rects.
    if (!img.complete && img.loading === 'lazy' && img.getClientRects().length > 0) { imgIssues.neverLoaded.push(short(img.currentSrc || img.getAttribute('src') || '') || sel(img)); continue; }
    const r = img.getBoundingClientRect();
    if (r.width < 2) continue;
    const s = cs(img);
    const natural = filePx.get(src) ?? img.naturalWidth;
    // object-fit: cover scales the image until it fills the box, so a tall box shows it wider than the box
    const ratio = img.naturalHeight ? img.naturalWidth / img.naturalHeight : 0;
    const shown = s.objectFit === 'cover' && ratio ? Math.max(r.width, r.height * ratio) : r.width;
    const needed = Math.round(shown * devicePixelRatio);
    if (natural && r.width > 200 && natural < needed * 0.9 && s.objectFit !== 'contain') imgIssues.upscaled.push({ src: short(src), natural, needed });
    if (natural > 1200 && natural > needed * 2.5) imgIssues.oversized.push({ src: short(src), natural, needed });
    if (!img.getAttribute('width') && s.aspectRatio === 'auto' && !img.closest('picture[style], [style*="aspect-ratio"]')) imgIssues.noDimensions.push(short(src));
  }
  // The same picture shown twice on one page (any width or format of one file family: name-640.avif = name-1440.webp).
  const family = (u: string) => u.split('?')[0].replace(/^.*\//, '').replace(/[-_@]\d+(w|x)?(?=\.[a-z0-9]+$)/i, '').replace(/\.[a-z0-9]+$/i, '');
  const seenFamilies = new Map<string, number>();
  for (const img of images) {
    const r = img.getBoundingClientRect();
    if (r.width < 120 || r.height < 80 || !img.currentSrc || cs(img).display === 'none') continue;   // icons and thumbnails are fine
    const f = family(img.currentSrc);
    seenFamilies.set(f, (seenFamilies.get(f) ?? 0) + 1);
  }
  for (const [f, n] of seenFamilies) if (n > 1) imgIssues.repeated.push(`${f} ×${n}`);
  for (const k of Object.keys(imgIssues) as Array<keyof typeof imgIssues>) (imgIssues[k] as unknown[]).splice(MAX);

  // ---------- meta & semantics ----------
  const meta = (n: string) => document.querySelector(`meta[name="${n}"], meta[property="${n}"]`)?.getAttribute('content') ?? null;
  const headings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter(isRendered).map((h) => ({ level: +h.tagName[1], text: (h.textContent ?? '').trim().slice(0, 60), size: parseFloat(cs(h).fontSize) }));
  const skips: string[] = [];
  for (let i = 1; i < headings.length; i++) if (headings[i].level > headings[i - 1].level + 1) skips.push(`h${headings[i - 1].level} → h${headings[i].level} ("${headings[i].text}")`);
  const semantics = {
    title: document.title || null,
    description: meta('description'),
    lang: document.documentElement.getAttribute('lang'),
    viewportMeta: meta('viewport'),
    ogImage: meta('og:image'),
    canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href') ?? null,
    favicon: !!document.querySelector('link[rel~=icon]'),
    h1Count: headings.filter((h) => h.level === 1).length,
    headingSkips: skips.slice(0, MAX),
    landmarks: {
      main: document.querySelectorAll('main, [role=main]').length,
      header: document.querySelectorAll('body > header, [role=banner], body > * > header:first-child').length,
      nav: document.querySelectorAll('nav, [role=navigation]').length,
      footer: document.querySelectorAll('footer, [role=contentinfo]').length,
    },
    fakeButtons: [...document.querySelectorAll('div[onclick], span[onclick], a:not([href]), a[href="#"], a[href^="javascript:"]')].filter(isRendered).slice(0, MAX).map(sel),
  };

  // ---------- style census ----------
  const tally = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);
  const families = new Map<string, number>(), sizes = new Map<string, number>(), weights = new Map<string, number>(), textColors = new Map<string, number>(), bgColors = new Map<string, number>(), radii = new Map<string, number>(), shadows = new Map<string, number>(), spacing = new Map<string, number>();
  const gradients: Array<{ selector: string; hues: number[] }> = [];
  const saturatedBoxes: number[] = [];
  let textEls = 0, centered = 0, pureBlack = 0;
  const bodySizes: number[] = [];
  let maxText = 0; // largest rendered text with real letters: display statements are often <p>, not <h1>
  const eyebrowCandidates: Element[] = [];
  for (const el of rendered) {
    const s = cs(el);
    const t = ownText(el);
    if (t) {
      textEls++;
      tally(families, s.fontFamily.split(',')[0].replace(/["']/g, '').trim().toLowerCase());
      tally(sizes, `${Math.round(parseFloat(s.fontSize) * 2) / 2}px`);
      tally(weights, s.fontWeight);
      const tc = norm(s.color); if (tc) { tally(textColors, hex(tc)); if (tc[0] === 0 && tc[1] === 0 && tc[2] === 0 && tc[3] === 1) pureBlack++; }
      if (el.matches('h1, h2, h3, h4, p, li') && t.length > 2) { if (s.textAlign === 'center') centered++; }
      if (el.matches('p') && t.length > 60) bodySizes.push(parseFloat(s.fontSize));
      if ((t.match(/\p{L}/gu) ?? []).length >= 3) maxText = Math.max(maxText, parseFloat(s.fontSize));
      const caps = s.textTransform === 'uppercase' || (t.length > 2 && t === t.toUpperCase() && /[A-Z]/.test(t));
      if (caps && t.length <= 32 && parseFloat(s.fontSize) <= 14 && parseFloat(s.letterSpacing || '0') > 0.04 * parseFloat(s.fontSize)) eyebrowCandidates.push(el);
    }
    const bg = norm(s.backgroundColor);
    if (bg) {
      tally(bgColors, hex(bg));
      const r = el.getBoundingClientRect();
      const h = hsl(bg);
      if (h.s > 0.5 && h.l > 0.15 && h.l < 0.85 && r.width * r.height > 2500) saturatedBoxes.push(h.h);
    }
    const rad = parseFloat(s.borderTopLeftRadius);
    if (rad > 0 && (bg || s.borderTopWidth !== '0px' || el.tagName === 'IMG')) tally(radii, `${Math.round(rad)}px`);
    if (s.boxShadow && s.boxShadow !== 'none') tally(shadows, s.boxShadow.replace(/rgba?\([^)]*\)/g, (m) => { const c = norm(m); return c ? hex(c) : m; }));
    for (const v of [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft, s.marginTop, s.marginBottom, s.rowGap, s.columnGap]) {
      const n = parseFloat(v); if (n > 0 && isFinite(n)) tally(spacing, `${Math.round(n)}px`);
    }
    if (s.backgroundImage && s.backgroundImage.includes('gradient(')) {
      const stops = s.backgroundImage.match(/rgba?\([^)]*\)|#[0-9a-f]{3,8}/gi) ?? [];
      const hues = stops.map((x) => norm(x)).filter(Boolean).map((c) => hsl(c as number[])).filter((h) => h.s > 0.35).map((h) => Math.round(h.h));
      if (gradients.length < MAX) gradients.push({ selector: sel(el), hues });
    }
  }
  const top = (m: Map<string, number>, n = 12) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([value, count]) => ({ value, count }));

  // token adherence (colours & radii)
  const tokenRgb = opts.tokenColors.map((h) => norm(h)).filter(Boolean) as Array<[number, number, number, number]>;
  const near = (c: [number, number, number, number]) => tokenRgb.some((t) => Math.abs(t[0] - c[0]) + Math.abs(t[1] - c[1]) + Math.abs(t[2] - c[2]) <= 9);
  let colorUses = 0, offTokenUses = 0;
  const offTokenColors = new Map<string, number>();
  if (tokenRgb.length) {
    for (const [hx, n] of [...textColors, ...bgColors]) {
      const c = norm(hx)!; colorUses += n;
      if (c[3] < 1) continue; // translucent overlays are compositional, judged by the critic
      if (!near(c)) { offTokenUses += n; offTokenColors.set(hx, (offTokenColors.get(hx) ?? 0) + n); }
    }
  }
  let radiusUses = 0, offRadiusUses = 0;
  if (opts.tokenRadii.length) for (const [r, n] of radii) { radiusUses += n; if (!opts.tokenRadii.some((t) => Math.abs(t - parseFloat(r)) <= 1)) offRadiusUses += n; }

  // ---------- template tells (heuristics — signals for the critic, never verdicts) ----------
  const tells: Array<{ id: string; detail: string }> = [];
  const famList = [...families.keys()];
  const headingFamilies = new Set(headings.length ? [...document.querySelectorAll('h1, h2')].filter(isRendered).map((h) => cs(h).fontFamily.split(',')[0].replace(/["']/g, '').trim().toLowerCase()) : []);
  if (famList.length && famList.every((f) => DEFAULT_FONTS.includes(f))) tells.push({ id: 'default-typography', detail: `only default families in use: ${famList.join(', ')}` });
  else if ([...headingFamilies].some((f) => DEFAULT_FONTS.includes(f))) tells.push({ id: 'default-display-font', detail: `headings set in a default family: ${[...headingFamilies].join(', ')}` });
  const radTotal = [...radii.values()].reduce((a, b) => a + b, 0);
  const radTop = top(radii, 1)[0];
  if (radTop && radTotal >= 8 && radTop.count / radTotal >= 0.8 && parseFloat(radTop.value) >= 8 && parseFloat(radTop.value) <= 28) tells.push({ id: 'uniform-radius', detail: `${Math.round((radTop.count / radTotal) * 100)}% of rounded elements use ${radTop.value}` });
  const aiGrad = gradients.filter((g) => g.hues.length >= 2 && g.hues.every((h) => h >= 220 && h <= 300));
  if (aiGrad.length) tells.push({ id: 'indigo-violet-gradient', detail: `${aiGrad.length} gradient(s) entirely in the 220°–300° band, e.g. ${aiGrad[0].selector}` });
  if (textEls && pureBlack / textEls > 0.5) tells.push({ id: 'pure-black-text', detail: `${Math.round((pureBlack / textEls) * 100)}% of text is #000000` });
  const bodySize = bodySizes.length ? bodySizes.sort((a, b) => a - b)[Math.floor(bodySizes.length / 2)] : 16;
  const maxHeading = Math.max(0, ...headings.map((h) => h.size));
  const maxDisplay = Math.max(maxHeading, maxText);
  if (!opts.mobile && maxDisplay && maxDisplay / bodySize < 2.5) tells.push({ id: 'weak-scale-contrast', detail: `largest text ${maxDisplay}px is only ${(maxDisplay / bodySize).toFixed(1)}× body ${bodySize}px` });
  const centeredShare = textEls ? centered / Math.max(1, rendered.filter((e) => e.matches('h1, h2, h3, h4, p, li') && ownText(e).length > 2).length) : 0;
  if (!opts.mobile && centeredShare >= 0.7) tells.push({ id: 'centered-everything', detail: `${Math.round(centeredShare * 100)}% of headings/paragraphs are centre-aligned` });
  const eyebrows = eyebrowCandidates.filter((el) => { const n = el.nextElementSibling; return !!n && /^H[1-4]$/.test(n.tagName); });
  if (eyebrows.length >= 4) tells.push({ id: 'eyebrow-labels', detail: `${eyebrows.length} small tracked uppercase labels sit directly above headings` });
  const emojiEls = rendered.filter((e) => e.matches('h1, h2, h3, h4, button, li, a') && /\p{Extended_Pictographic}/u.test(ownText(e)));
  if (emojiEls.length >= 2) tells.push({ id: 'emoji-icons', detail: `${emojiEls.length} headings/buttons/list items use emoji as icons` });
  const buckets = new Set(saturatedBoxes.map((h) => Math.floor(h / 60)));
  if (saturatedBoxes.length >= 8 && buckets.size >= 4) tells.push({ id: 'color-noise', detail: `${saturatedBoxes.length} saturated boxes across ${buckets.size} hue families` });
  for (const parent of rendered) {
    const kids = [...parent.children].filter(isRendered);
    if (kids.length < 6) continue;
    const tag = kids[0].tagName;
    if (!kids.every((k) => k.tagName === tag)) continue;
    const areas = kids.map((k) => { const r = k.getBoundingClientRect(); return r.width * r.height; });
    const mean = areas.reduce((a, b) => a + b, 0) / areas.length;
    if (mean < 4000) continue;
    const sd = Math.sqrt(areas.reduce((a, b) => a + (b - mean) ** 2, 0) / areas.length);
    if (sd / mean <= 0.18) { tells.push({ id: 'repetitive-grid', detail: `${kids.length} identical-size <${tag.toLowerCase()}> items in ${sel(parent)}` }); break; }
  }

  return {
    viewport: { width: vw, height: vh },
    document: { width: docW, height: document.documentElement.scrollHeight },
    layout: { horizontalOverflow: docW > vw + 2, overflowPx: Math.max(0, docW - vw), overflowOffenders: overflowOffenders.slice(0, MAX), clipped, tapTargets, tapAdvisory, stickyObstruction, longLines, shortLines },
    content: { hiddenContent, placeholderText, images: imgIssues, imageCount: images.length },
    semantics,
    census: {
      fontFamilies: top(families), fontSizes: top(sizes, 20), fontWeights: top(weights), textColors: top(textColors), bgColors: top(bgColors), radii: top(radii), shadows: top(shadows, 6), spacing: top(spacing, 20),
      unique: { fontFamilies: families.size, fontSizes: sizes.size, textColors: textColors.size, bgColors: bgColors.size, radii: radii.size, shadows: shadows.size, spacing: spacing.size },
      bodySize, maxHeading, maxDisplay,
      tokenAdherence: { colorUses, offTokenUses, offTokenRatio: colorUses ? Math.round((offTokenUses / colorUses) * 1000) / 1000 : null, offTokenColors: [...offTokenColors.entries()].sort((a, b) => b[1] - a[1]).slice(0, MAX).map(([value, count]) => ({ value, count })), radiusUses, offRadiusUses },
    },
    tells,
    perf: (window as any).__deos ?? null,
  };
}

/** Installed with addInitScript before any page script: collects LCP and CLS. */
export function inpageInit() {
  const w = window as any;
  w.__deos = { lcp: null as number | null, cls: 0, lcpElement: null as string | null };
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as any[]) { w.__deos.lcp = Math.round(e.startTime); w.__deos.lcpElement = e.element ? e.element.tagName.toLowerCase() + (e.element.id ? '#' + e.element.id : '') : null; }
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as any[]) if (!e.hadRecentInput) w.__deos.cls = Math.round((w.__deos.cls + e.value) * 1000) / 1000;
    }).observe({ type: 'layout-shift', buffered: true });
  } catch { /* unsupported: metrics stay null */ }
}

/** Collect named top-level sections for per-section screenshots. */
export function inpageSections() {
  const vw = window.innerWidth;
  let candidates = [...document.querySelectorAll('[data-section], body > header, main > *, body > section, body > footer, body > main + footer')];
  const main = document.querySelector('main');
  if (main && main.children.length === 1) candidates = [...candidates, ...main.children[0].children];
  const seen = new Set<Element>();
  const out: Array<{ name: string; y: number; h: number }> = [];
  for (const el of candidates) {
    if (seen.has(el)) continue; seen.add(el);
    const r = el.getBoundingClientRect();
    if (r.height < 80 || r.width < vw * 0.5) continue;
    const label = el.getAttribute('data-section') || el.id || el.getAttribute('aria-label') || [...el.classList][0] || el.tagName.toLowerCase();
    out.push({ name: label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'section', y: Math.round(r.top + scrollY), h: Math.round(r.height) });
  }
  out.sort((a, b) => a.y - b.y);
  const names = new Map<string, number>();
  return out.slice(0, 24).map((s, i) => { const n = names.get(s.name) ?? 0; names.set(s.name, n + 1); return { ...s, name: `${String(i + 1).padStart(2, '0')}-${s.name}${n ? '-' + (n + 1) : ''}` }; });
}

/** Scroll through the page to trigger lazy-loading and scroll-linked reveals, then return to top. */
/**
 * Wait (≤ capMs) until no finite CSS transition or animation has run for quietMs: audits read steady states, not
 * mid-fade blends. The quiet window matters: scroll-driven JS (an eased sequence) flips classes a few frames after
 * the scroll, so "nothing running right now" is not yet "settled".
 */
export async function inpageSettle({ capMs, quietMs = 300 }: { capMs: number; quietMs?: number }) {
  const t0 = performance.now();
  const busy = () => document.getAnimations().some((a) => a.playState === 'running' && Number.isFinite(a.effect?.getComputedTiming().endTime ?? Infinity));
  let quietSince = t0;
  while (performance.now() - t0 < capMs) {
    await new Promise((r) => setTimeout(r, 50));
    if (busy()) quietSince = performance.now();
    else if (performance.now() - quietSince >= quietMs) break;
  }
  return Math.round(performance.now() - t0);
}

/**
 * The settle contract: a page whose scene is damped (a 3D camera easing toward its scroll target) exposes
 * `window.deosSettled()` → true once every damped value has arrived. Wait for it, bounded by capMs.
 * Pages without the hook return `hooked: false` and the caller keeps its fixed wait.
 */
export async function inpageSceneSettle({ capMs }: { capMs: number }) {
  const w = window as unknown as { deosSettled?: () => boolean | Promise<boolean> };
  if (typeof w.deosSettled !== 'function') return { hooked: false, ms: 0, timedOut: false };
  const t0 = performance.now();
  // two frames first: the scroll handler must have set the new target before "settled" means anything
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  while (performance.now() - t0 < capMs) {
    let ok = false;
    try { ok = (await w.deosSettled()) === true; } catch { ok = false; }
    if (ok) return { hooked: true, ms: Math.round(performance.now() - t0), timedOut: false };
    await new Promise((r) => setTimeout(r, 50));
  }
  return { hooked: true, ms: Math.round(performance.now() - t0), timedOut: true };
}

export async function inpageScrollThrough({ stepRatio, waitMs }: { stepRatio: number; waitMs: number }) {
  const step = Math.max(200, Math.floor(window.innerHeight * stepRatio));
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
  // Remember text that was visible at some scroll position: a crossfading caption in a pinned sequence is
  // hidden at the end of the scroll by design, but it is not stuck. inpageMeasure's hidden-content reads this.
  // Text shown for less than one step (0.7 viewport of scroll) is still reported: too brief to read.
  const w = window as unknown as { __deosSeen?: WeakSet<Element> };
  const seen = (w.__deosSeen ??= new WeakSet<Element>());
  const mark = () => {
    for (const el of document.body.querySelectorAll('*')) {
      if (seen.has(el) || !el.textContent?.trim()) continue;
      let o = 1;
      for (let p: Element | null = el; p && o >= 0.05; p = p.parentElement) o *= parseFloat(getComputedStyle(p).opacity || '1');
      if (o >= 0.05 && getComputedStyle(el).visibility !== 'hidden') seen.add(el);
    }
  };
  mark();
  let y = 0;
  for (let i = 0; i < 400; i++) {
    const h = document.documentElement.scrollHeight;
    if (y >= h - window.innerHeight) break;
    y += step;
    window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
    await sleep(waitMs);
    // Let finite transitions started by this scroll finish (capped), so a caption that fades in after a delay is
    // read at its settled opacity, not mid-fade. Infinite animations (spinners, marquees) never hold the loop.
    for (let t = 0; t < 800 && document.getAnimations().some((a) => a.playState === 'running' && Number.isFinite(a.effect?.getComputedTiming().endTime ?? Infinity)); t += 50) await sleep(50);
    mark();
  }
  const imgs = [...document.images].filter((i) => !i.complete);
  await Promise.race([Promise.all(imgs.map((i) => new Promise((r) => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); }))), sleep(5000)]);
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  await sleep(waitMs * 2);
  return document.documentElement.scrollHeight;
}
