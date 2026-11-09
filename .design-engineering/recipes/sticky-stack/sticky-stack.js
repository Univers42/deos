// sticky-stack.js — DEOS recipe: progressive enhancement for sticky-stack.css.
// 1. Fallback: where scroll-driven animations are missing, writes --stack-p per card (rAF-throttled).
// 2. Focus: keyboard focus inside a covered card scrolls that card back to the top of the stack (WCAG 2.4.11).
// 3. Flatten: if a card is taller than the space left for it, the stack falls back to normal flow.

/**
 * @param {HTMLElement} list  The .stack element (its children are .stack__item with --i set).
 * @param {{ mode?: 'auto' | 'css' | 'js' }} [options]
 * @returns {{ destroy: () => void }}
 */
export function mountStickyStack(list, options = {}) {
  const { mode = 'auto' } = options;
  const items = /** @type {HTMLElement[]} */ ([...list.children]);
  const cards = items.map((li) => /** @type {HTMLElement} */ (li.querySelector('.stack__card') ?? li));
  const n = items.length;
  list.style.setProperty('--stack-n', String(n));
  items.forEach((li, i) => li.style.setProperty('--i', String(i)));

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const useJS = !reduced && (mode === 'js' || (mode === 'auto' && !CSS.supports('animation-timeline: view()')));
  /** @type {Array<() => void>} */ const cleanups = [];
  let raf = 0;

  if (useJS) {
    list.dataset.stackMode = 'js';
    // Same mapping as `exit-crossing`: 0 when the list top reaches the viewport top, 1 when its bottom does.
    const update = () => {
      raf = 0;
      const r = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / r.height));
      cards.forEach((card, i) => {
        const start = i / n;
        const local = start >= 1 ? 0 : Math.min(1, Math.max(0, (p - start) / (1 - start)));
        card.style.setProperty('--stack-p', local.toFixed(4));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', onScroll, { passive: true });
    update();
    cleanups.push(() => { removeEventListener('scroll', onScroll); delete list.dataset.stackMode; });
  }

  // Natural (unstuck) document top of item i: list top + heights and gaps of the items before it.
  const naturalTop = (/** @type {number} */ i) => {
    const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
    let y = list.getBoundingClientRect().top + scrollY;
    for (let j = 0; j < i; j++) y += items[j].offsetHeight + gap;
    return y;
  };

  const onFocus = (/** @type {FocusEvent} */ e) => {
    if (list.hasAttribute('data-stack-flat')) return;
    const i = items.findIndex((li) => li.contains(/** @type {Node} */ (e.target)));
    const next = items[i + 1];
    if (i < 0 || !next) return;
    const target = /** @type {HTMLElement} */ (e.target).getBoundingClientRect();
    if (next.getBoundingClientRect().top >= target.bottom) return; // not obscured
    const stickyTop = parseFloat(getComputedStyle(items[i]).top) || 0;
    const top = naturalTop(i) - stickyTop;
    // Smooth only for short hops; a long animated scroll on focus disorients keyboard users.
    scrollTo({ top, behavior: reduced || Math.abs(top - scrollY) > innerHeight ? 'instant' : 'smooth' });
  };
  list.addEventListener('focusin', onFocus);
  cleanups.push(() => list.removeEventListener('focusin', onFocus));

  const ro = new ResizeObserver(() => {
    const tooTall = items.some((li) => {
      const top = parseFloat(getComputedStyle(li).top) || 0;
      return li.offsetHeight > innerHeight - top - (n - 1) * 4;
    });
    list.toggleAttribute('data-stack-flat', tooTall);
  });
  items.forEach((li) => ro.observe(li));
  cleanups.push(() => { ro.disconnect(); list.removeAttribute('data-stack-flat'); });

  return { destroy() { cancelAnimationFrame(raf); cleanups.forEach((fn) => fn()); } };
}
