// Functional QA by actually using the page: links, anchors, keyboard focus, mobile nav, forms, reduced motion.
import { launch, newContext, VIEWPORTS } from './browser.ts';
import type { InteractResult } from './findings.ts';

const desktop = VIEWPORTS.find((v) => v.name === 'desktop')!;
const mobile = VIEWPORTS.find((v) => v.name === 'mobile')!;

export async function interact(url: string, opts: { maxLinks?: number; maxTabs?: number } = {}): Promise<InteractResult> {
  const browser = await launch();
  const out: InteractResult = {
    links: { checked: 0, broken: [] }, anchors: { missing: [] }, focus: { checked: 0, invisible: [], hiddenFocus: [] },
    mobileNav: { found: false, opens: null, closesOnEscape: null, note: '' }, forms: [], consoleErrors: [],
    reducedMotion: { animated: false, respects: null, note: '' },
  };
  try {
    // ---------- desktop: links, anchors, focus, forms ----------
    const ctx = await newContext(browser, desktop);
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error') out.consoleErrors.push(m.text().slice(0, 200)); });
    page.on('pageerror', (e) => out.consoleErrors.push(String(e.message).slice(0, 200)));
    await page.goto(url, { waitUntil: 'load', timeout: 60_000 });
    await page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});

    const { links, anchors } = await page.evaluate(() => {
      const origin = location.origin;
      const hrefs = [...document.querySelectorAll('a[href]')].map((a) => (a as HTMLAnchorElement).href);
      const links = [...new Set(hrefs.filter((h) => h.startsWith(origin)).map((h) => h.split('#')[0]))];
      const anchors = [...new Set([...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')!).filter((h) => h.length > 1))]
        .filter((h) => { const id = decodeURIComponent(h.slice(1)); return !document.getElementById(id) && !document.getElementsByName(id).length; });
      return { links, anchors };
    });
    out.anchors.missing = anchors;
    for (const l of links.slice(0, opts.maxLinks ?? 40)) {
      out.links.checked++;
      try { const r = await page.request.get(l, { timeout: 15_000 }); if (r.status() >= 400) out.links.broken.push({ url: l, status: r.status() }); }
      catch (e) { out.links.broken.push({ url: l, status: String((e as Error).message).slice(0, 80) }); }
    }

    // Tab through: record each focused element's styles WHILE focused, then compare with its unfocused styles.
    await page.evaluate(() => { (document.activeElement as HTMLElement | null)?.blur?.(); window.scrollTo(0, 0); });
    const stops: Array<{ key: string; selector: string; focused: string; hidden: boolean }> = [];
    for (let i = 0; i < (opts.maxTabs ?? 30); i++) {
      await page.keyboard.press('Tab');
      const info = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body) return null;
        if (!el.dataset.deosFocusKey) el.dataset.deosFocusKey = Math.random().toString(36).slice(2);
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        let op = 1; for (let p: Element | null = el; p; p = p.parentElement) op *= parseFloat(getComputedStyle(p).opacity || '1');
        const sel = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.classList.length ? '.' + [...el.classList].slice(0, 2).join('.') : '');
        return {
          key: el.dataset.deosFocusKey, selector: sel + ` "${(el.textContent ?? el.getAttribute('aria-label') ?? '').trim().slice(0, 30)}"`,
          focused: [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.backgroundColor, s.borderColor, s.textDecorationLine, s.color].join('|'),
          hidden: r.width <= 1 || r.height <= 1 || op < 0.05 || s.visibility === 'hidden' || r.bottom < -5 && r.top < -5,
          outline: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0,
        };
      });
      if (!info) continue;
      if (stops.some((s) => s.key === info.key)) break; // wrapped around
      stops.push(info);
      if (info.hidden) out.focus.hiddenFocus.push({ selector: info.selector });
    }
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur?.());
    await page.mouse.click(1, 1).catch(() => {});
    for (const st of stops) {
      const unfocused = await page.evaluate((key) => {
        const el = document.querySelector(`[data-deos-focus-key="${key}"]`) as HTMLElement | null;
        if (!el) return null;
        const s = getComputedStyle(el);
        return [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.backgroundColor, s.borderColor, s.textDecorationLine, s.color].join('|');
      }, st.key);
      const outline = st.focused.split('|');
      const hasOutline = outline[0] !== 'none' && parseFloat(outline[1]) > 0;
      if (!st.hidden && !hasOutline && unfocused === st.focused) out.focus.invisible.push({ selector: st.selector });
    }
    out.focus.checked = stops.length;

    out.forms = await page.evaluate(() => [...document.querySelectorAll('form')].slice(0, 3).map((f, i) => {
      const required = f.querySelectorAll('[required], [aria-required="true"]').length;
      const sel = `form${f.id ? '#' + f.id : `:nth-of-type(${i + 1})`}`;
      if (!required) return { selector: sel, validates: null, note: 'no required fields declared' };
      if (f.noValidate) return { selector: sel, validates: null, note: 'novalidate — custom validation not exercised' };
      return { selector: sel, validates: !(f as HTMLFormElement).checkValidity(), note: `${required} required field(s)` };
    }));
    await ctx.close();

    // ---------- mobile navigation ----------
    const mctx = await newContext(browser, mobile);
    const mp = await mctx.newPage();
    mp.on('pageerror', (e) => out.consoleErrors.push(String(e.message).slice(0, 200)));
    await mp.goto(url, { waitUntil: 'load', timeout: 60_000 });
    await mp.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});
    const toggle = mp.locator('button[aria-expanded], [role=button][aria-expanded], button[aria-controls], button[aria-label*="menu" i], button[class*="menu" i], button[class*="burger" i]').filter({ visible: true }).first();
    const visibleLinks = () => mp.evaluate(() => [...document.querySelectorAll('nav a, [role=navigation] a, [role=dialog] a')].filter((a) => { const r = a.getBoundingClientRect(); const s = getComputedStyle(a); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && r.top < innerHeight && r.left < innerWidth && r.right > 0; }).length);
    if (await toggle.count()) {
      out.mobileNav.found = true;
      const before = await visibleLinks();
      await toggle.click({ timeout: 5_000 }).catch((e) => { out.mobileNav.note = `click failed: ${String(e.message).slice(0, 80)}`; });
      await mp.waitForTimeout(600);
      const after = await visibleLinks();
      const expanded = await toggle.getAttribute('aria-expanded').catch(() => null);
      out.mobileNav.opens = after > before || expanded === 'true';
      if (!out.mobileNav.opens) out.mobileNav.note ||= `visible nav links ${before} → ${after}, aria-expanded=${expanded}`;
      if (out.mobileNav.opens) {
        await mp.keyboard.press('Escape');
        await mp.waitForTimeout(500);
        const exp2 = await toggle.getAttribute('aria-expanded').catch(() => null);
        out.mobileNav.closesOnEscape = exp2 === 'false' || (await visibleLinks()) <= before;
      }
    } else {
      const n = await visibleLinks();
      out.mobileNav.note = n > 0 ? `no toggle; ${n} nav link(s) visible inline on mobile` : 'no navigation toggle and no visible nav links on mobile';
      out.mobileNav.found = false;
    }
    await mctx.close();

    // ---------- reduced motion: compare running animations with and without the preference ----------
    const count = async (reduce: boolean) => {
      const c = await newContext(browser, desktop, { reducedMotion: reduce });
      const p = await c.newPage();
      await p.goto(url, { waitUntil: 'load', timeout: 60_000 });
      await p.waitForTimeout(800);
      const n = await p.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.8) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
        const anims = document.getAnimations().filter((a) => a.playState === 'running');
        const mediaRule = [...document.styleSheets].some((sh) => { try { return [...sh.cssRules].some((r) => r instanceof CSSMediaRule && /prefers-reduced-motion/.test(r.conditionText)); } catch { return false; } });
        return { running: anims.length, infinite: anims.filter((a) => (a.effect?.getTiming().iterations ?? 1) === Infinity).length, mediaRule };
      });
      await c.close();
      return n;
    };
    const normal = await count(false), reduced = await count(true);
    out.reducedMotion.animated = normal.running > 0 || normal.mediaRule;
    if (!out.reducedMotion.animated) out.reducedMotion.note = 'no running CSS/WAAPI animations detected (JS rAF animation is not visible to this check)';
    else {
      out.reducedMotion.respects = reduced.infinite === 0 && reduced.running <= Math.floor(normal.running / 2);
      out.reducedMotion.note = `running animations ${normal.running} → ${reduced.running} with reduce (infinite: ${normal.infinite} → ${reduced.infinite}); reduced-motion media rule ${normal.mediaRule ? 'present' : 'absent'}`;
    }
  } finally {
    await browser.close();
  }
  return out;
}
