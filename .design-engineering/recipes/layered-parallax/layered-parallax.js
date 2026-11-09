// layered-parallax.js — DEOS recipe: JS fallback + optional pointer tilt for layered-parallax.css.
// Where `animation-timeline: view()` is supported, the CSS does the scroll work and this module only
// adds pointer tilt. Elsewhere it writes --lp-progress from an IntersectionObserver-gated rAF loop.

/**
 * @typedef {object} ParallaxOptions
 * @property {'auto' | 'css' | 'js'} [mode]  'auto' (default) picks CSS when scroll-driven animations are supported.
 * @property {boolean} [pointer]   Pointer tilt on hover-capable fine pointers. Default true.
 * @property {number} [ease]       Pointer smoothing per frame, 0–1. Default 0.08.
 */

/**
 * @param {HTMLElement} scene  The .lp-scene element.
 * @param {ParallaxOptions} [options]
 * @returns {{ mode: 'css' | 'js' | 'static', destroy: () => void }}
 */
export function mountLayeredParallax(scene, options = {}) {
  const { mode = 'auto', pointer = true, ease = 0.08 } = options;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return { mode: 'static', destroy() {} };

  const css = mode === 'css' || (mode === 'auto' && CSS.supports('animation-timeline: view()'));
  /** @type {Array<() => void>} */ const cleanups = [];
  let raf = 0, visible = false;

  if (!css) {
    scene.dataset.lpMode = 'js';
    const update = () => {
      raf = 0;
      const r = scene.getBoundingClientRect();
      // Same as the CSS `cover` range: 0 when the top enters at the bottom, 1 when the bottom leaves at the top.
      const p = (innerHeight - r.top) / (innerHeight + r.height);
      scene.style.setProperty('--lp-progress', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => { if (visible && !raf) raf = requestAnimationFrame(update); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) onScroll(); });
    io.observe(scene);
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll, { passive: true });
    update();
    cleanups.push(() => { io.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); });
  }

  if (pointer && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let tx = 0, ty = 0, x = 0, y = 0, tilt = 0;
    const loop = () => {
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      if (Math.abs(tx - x) < 0.001 && Math.abs(ty - y) < 0.001) { x = tx; y = ty; tilt = 0; }
      else tilt = requestAnimationFrame(loop);
      scene.style.setProperty('--lp-px', x.toFixed(4));
      scene.style.setProperty('--lp-py', y.toFixed(4));
    };
    const kick = () => { if (!tilt) tilt = requestAnimationFrame(loop); };
    const onMove = (/** @type {PointerEvent} */ e) => {
      if (e.pointerType !== 'mouse') return;
      const r = scene.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;   // −0.5 … 0.5
      ty = (e.clientY - r.top) / r.height - 0.5;
      kick();
    };
    const onLeave = () => { tx = 0; ty = 0; kick(); };
    scene.addEventListener('pointermove', onMove, { passive: true });
    scene.addEventListener('pointerleave', onLeave);
    cleanups.push(() => {
      cancelAnimationFrame(tilt);
      scene.removeEventListener('pointermove', onMove);
      scene.removeEventListener('pointerleave', onLeave);
      scene.style.removeProperty('--lp-px');
      scene.style.removeProperty('--lp-py');
    });
  }

  return {
    mode: css ? 'css' : 'js',
    destroy() {
      cancelAnimationFrame(raf);
      cleanups.forEach((fn) => fn());
      delete scene.dataset.lpMode;
      scene.style.removeProperty('--lp-progress');
    },
  };
}
