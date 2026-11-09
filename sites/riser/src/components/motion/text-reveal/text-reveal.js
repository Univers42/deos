// text-reveal.js — DEOS recipe: masked line-by-line text reveal, zero dependencies.
// Lines are measured from real layout (after fonts load), wrapped in clip masks, and revealed on view.
// Accessibility: the visual lines are aria-hidden. Headings get aria-label with the original text;
// other elements get a visually hidden copy, because aria-label is not allowed on generic/paragraph roles.
// For GSAP sites, text-reveal.gsap.js does the same with SplitText.

const INLINE = new Set(['EM', 'STRONG', 'B', 'I', 'SPAN', 'SMALL', 'MARK', 'SUP', 'SUB', 'ABBR', 'CITE', 'Q', 'S', 'U']);
const INTERACTIVE = 'a[href], button, input, select, textarea, [tabindex], [contenteditable]';
const NAMEABLE = /^(H[1-6])$/;

/**
 * @typedef {{ lines: HTMLElement[], revert: () => void }} SplitResult
 */

/**
 * Split an element's text into masked lines. Returns null (and leaves the element alone) when it holds
 * interactive content, which must never end up inside aria-hidden markup.
 * @param {HTMLElement} el
 * @returns {SplitResult | null}
 */
export function splitLines(el) {
  if (el.querySelector(INTERACTIVE)) return null;
  const html = el.innerHTML;
  const label = el.getAttribute('aria-label');
  const text = (el.textContent ?? '').replace(/\s+/g, ' ').trim();

  /** @type {({ word: string, shells: Element[] } | { br: true })[]} */
  const tokens = [];
  /** @param {Node} node @param {Element[]} shells */
  const walk = (node, shells) => {
    for (const child of node.childNodes) {
      if (child.nodeType === Node.TEXT_NODE) {
        for (const w of (child.textContent ?? '').split(/\s+/)) if (w) tokens.push({ word: w, shells });
      } else if (child instanceof HTMLBRElement) {
        tokens.push({ br: true });
      } else if (child instanceof Element && INLINE.has(child.tagName)) {
        walk(child, [...shells, /** @type {Element} */ (child.cloneNode(false))]); // keep <em>, <strong>… per word
      } else if (child instanceof Element) {
        walk(child, shells);
      }
    }
  };
  walk(el, []);

  // 1) Lay the words out as inline spans and read where the browser breaks them.
  el.textContent = '';
  /** @type {HTMLElement[]} */ const words = [];
  for (const t of tokens) {
    if ('br' in t) { el.append(document.createElement('br')); continue; }
    const span = document.createElement('span');
    span.className = 'tr-word';
    /** @type {Node} */ let leaf = document.createTextNode(t.word);
    for (let k = t.shells.length - 1; k >= 0; k--) { const s = /** @type {Element} */ (t.shells[k].cloneNode(false)); s.append(leaf); leaf = s; }
    span.append(leaf);
    if (words.length || el.lastChild) el.append(' ');
    el.append(span);
    words.push(span);
  }
  /** @type {HTMLElement[][]} */ const rows = [];
  let lastTop = -Infinity;
  for (const w of words) {
    const top = w.offsetTop;
    if (top > lastTop + 2) { rows.push([]); lastTop = top; }
    rows[rows.length - 1].push(w);
  }

  // 2) Rebuild as one masked block per line.
  el.textContent = '';
  const lines = rows.map((row, i) => {
    const line = document.createElement('span');
    line.className = 'tr-line';
    line.setAttribute('aria-hidden', 'true');
    line.style.setProperty('--i', String(i));
    const inner = document.createElement('span');
    inner.className = 'tr-line__inner';
    row.forEach((w, k) => { if (k) inner.append(' '); inner.append(w); });
    line.append(inner);
    el.append(line);
    return inner;
  });
  if (NAMEABLE.test(el.tagName) || el.hasAttribute('role')) {
    el.setAttribute('aria-label', label ?? text);
  } else {
    const sr = document.createElement('span');
    sr.className = 'tr-sr';
    sr.textContent = text;
    el.prepend(sr);
  }
  el.classList.add('tr-split');

  return {
    lines,
    revert() {
      el.innerHTML = html;
      label === null ? el.removeAttribute('aria-label') : el.setAttribute('aria-label', label);
      el.classList.remove('tr-split');
    },
  };
}

/**
 * Reveal every [data-reveal] element when it scrolls into view (or at once with data-reveal="load").
 * @param {ParentNode} [root]
 * @param {{ selector?: string, rootMargin?: string, threshold?: number }} [options]
 * @returns {{ destroy: () => void }}
 */
export function mountTextReveal(root = document, options = {}) {
  const { selector = '[data-reveal]', rootMargin = '0px 0px -10% 0px', threshold = 0.15 } = options;
  const els = /** @type {HTMLElement[]} */ ([...root.querySelectorAll(selector)]);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return { destroy() {} }; // text stays as authored
  /** @type {Map<HTMLElement, SplitResult>} */ const splits = new Map();
  /** @type {Map<HTMLElement, number>} */ const widths = new Map();
  let destroyed = false;

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-revealed');
      io.unobserve(e.target);
    }
  }, { rootMargin, threshold });

  // Re-split when the width changes, so line breaks always match layout; keep the revealed state.
  let pending = 0;
  const ro = new ResizeObserver((entries) => {
    for (const e of entries) {
      const el = /** @type {HTMLElement} */ (e.target);
      const w = Math.round(e.contentRect.width);
      if (widths.get(el) === w) continue;
      widths.set(el, w);
      if (!splits.has(el)) continue;
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => {
        splits.get(el)?.revert();
        const s = splitLines(el);
        s ? splits.set(el, s) : splits.delete(el);
      });
    }
  });

  // Line breaks depend on the final font: wait for it, then split.
  document.fonts.ready.then(() => {
    if (destroyed) return;
    for (const el of els) {
      const s = splitLines(el);
      if (!s) { el.classList.add('is-revealed'); continue; } // unsplittable: shown as authored
      splits.set(el, s);
      ro.observe(el);
      if (el.dataset.reveal === 'load') requestAnimationFrame(() => el.classList.add('is-revealed'));
      else io.observe(el);
    }
  });

  // Never leave text hidden in print.
  const onPrint = () => els.forEach((el) => el.classList.add('is-revealed'));
  addEventListener('beforeprint', onPrint);

  return {
    destroy() {
      destroyed = true;
      io.disconnect();
      ro.disconnect();
      removeEventListener('beforeprint', onPrint);
      splits.forEach((s, el) => { s.revert(); el.classList.remove('is-revealed'); });
      splits.clear();
    },
  };
}
