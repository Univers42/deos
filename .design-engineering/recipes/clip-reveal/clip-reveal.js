// clip-reveal.js — DEOS recipe: fallback for clip-reveal.css where scroll-driven animations are missing.
// Where `animation-timeline: view()` works, the CSS needs no JS at all and this returns immediately.

/**
 * @param {ParentNode} [root]
 * @param {{ mode?: 'auto' | 'js', rootMargin?: string, threshold?: number }} [options]
 * @returns {{ mode: 'css' | 'js' | 'static', destroy: () => void }}
 */
export function mountClipReveal(root = document, options = {}) {
  const { mode = 'auto', rootMargin = '0px 0px -8% 0px', threshold = 0.15 } = options;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return { mode: 'static', destroy() {} };
  if (mode === 'auto' && CSS.supports('animation-timeline: view()')) return { mode: 'css', destroy() {} };

  const els = /** @type {HTMLElement[]} */ ([...root.querySelectorAll('.clip')]);
  // Observe the unclipped parent: Chromium applies the target's own clip-path to the intersection rect,
  // so a fully clipped .clip reports intersectionRatio 0 forever and would never cross the threshold.
  /** @type {Map<Element, HTMLElement>} */ const byTarget = new Map();
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      byTarget.get(e.target)?.classList.add('is-in');
      io.unobserve(e.target); // reveal once; do not re-hide on the way back up
    }
  }, { rootMargin, threshold });
  els.forEach((el) => {
    el.dataset.clipMode = 'js';
    const target = el.parentElement ?? el;
    byTarget.set(target, el);
    io.observe(target);
  });
  const onPrint = () => els.forEach((el) => el.classList.add('is-in'));
  addEventListener('beforeprint', onPrint);

  return {
    mode: 'js',
    destroy() {
      io.disconnect();
      removeEventListener('beforeprint', onPrint);
      els.forEach((el) => { delete el.dataset.clipMode; el.classList.remove('is-in'); });
    },
  };
}
