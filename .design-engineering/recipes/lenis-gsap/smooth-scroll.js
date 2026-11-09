// smooth-scroll.js — DEOS recipe: Lenis smooth scrolling on GSAP's ticker, kept in sync with ScrollTrigger.
// Install in the SITE (never in the DEOS repo): npm i lenis@1.3.27 gsap@3.15.1
// ES module, JSDoc-typed (import it from TS with allowJs). Framework-free; SmoothScrollProvider.tsx wraps it.
//
// The page still scrolls natively. Lenis eases wheel and trackpad input only. Keyboard, scrollbar drags,
// find-in-page and focus moves stay native, and Lenis follows them (lenis.mjs onNativeScroll).
// Under prefers-reduced-motion, Lenis is not created at all (its own respectReducedMotion still intercepts
// the wheel, with lerp forced to 1), and the preference is followed live.

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * @typedef {object} SmoothScrollOptions
 * @property {import('lenis').LenisOptions} [lenis]  Lenis options, merged over the defaults below.
 * @property {(lenis: Lenis | null) => void} [onChange]  Called when Lenis is created or removed (reduced motion toggled, destroy).
 *
 * @typedef {{ readonly lenis: Lenis | null, destroy: () => void }} SmoothScrollController
 */

/**
 * @param {SmoothScrollOptions} [options]
 * @returns {SmoothScrollController}
 */
export function mountSmoothScroll(options = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  /** @type {Lenis | null} */ let lenis = null;
  /** @type {(() => void) | null} */ let unsubscribe = null;
  /** @param {number} time GSAP ticker time, in seconds */
  const tick = (time) => lenis?.raf(time * 1000);

  function enable() {
    if (lenis) return;
    lenis = new Lenis({
      lerp: 0.1,                  // 0.08–0.12 feels "premium"; above 0.15 smoothing is barely noticeable
      autoRaf: false,             // GSAP's ticker drives Lenis, so both read one clock
      anchors: false,             // handled below: Lenis's own anchors move neither focus nor the URL
      stopInertiaOnNavigate: true, // a click to another page cancels leftover inertia
      ...options.lenis,
    });
    unsubscribe = lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0); // no catch-up jump after a long frame: it would desync scrub positions
    options.onChange?.(lenis);
  }

  function disable() {
    if (!lenis) return;
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33); // GSAP's defaults (gsap-core.js _lagThreshold / _adjustedLag)
    unsubscribe?.();
    lenis.destroy(); // removes its listeners and the html.lenis* classes
    lenis = null;
    options.onChange?.(null);
  }

  const onPreference = () => (reduce.matches ? disable() : enable());

  /** Same-page anchors: smooth scroll, then what the browser would do (URL, focus for keyboard and AT users). @param {MouseEvent} e */
  function onClick(e) {
    if (!lenis || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (!(a instanceof HTMLAnchorElement) || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const url = new URL(a.href);
    if (!url.hash || url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return;
    const id = decodeURIComponent(url.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (id && !target && id.toLowerCase() !== 'top') return; // unknown id: let the browser decide
    e.preventDefault();
    // scrollTo honours the target's scroll-margin-top and the root's scroll-padding-top, like native anchors.
    lenis.scrollTo(target ?? 0);
    if (location.hash !== url.hash) history.pushState(null, '', url.hash);
    if (target) {
      if (!target.matches('a[href], button, input, select, textarea, [tabindex]')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true }); // the next Tab continues from the target, as with a native jump
    }
  }

  if (!reduce.matches) enable();
  reduce.addEventListener('change', onPreference);
  document.addEventListener('click', onClick);

  return {
    get lenis() { return lenis; },
    destroy() {
      reduce.removeEventListener('change', onPreference);
      document.removeEventListener('click', onClick);
      disable();
    },
  };
}
