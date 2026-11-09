// marquee.js — DEOS recipe: accessible infinite marquee. Zero dependencies.
// Markup: .marquee > .marquee__track > ul.marquee__group (+ optional button.marquee__toggle).
// Adds one aria-hidden, inert clone, sets a constant speed in px/s, wires the pause button,
// pauses off-screen, and switches to a static scrollable row while keyboard focus is inside.

/**
 * @param {HTMLElement} root  The .marquee element.
 * @param {{ speed?: number, reverse?: boolean, toggle?: HTMLButtonElement | null }} [options]
 *   speed in px per second (default 48); toggle defaults to the .marquee__toggle inside root.
 * @returns {{ destroy: () => void }}
 */
export function mountMarquee(root, options = {}) {
  const { speed = 48, reverse = false } = options;
  const track = /** @type {HTMLElement} */ (root.querySelector('.marquee__track'));
  const group = /** @type {HTMLElement} */ (root.querySelector('.marquee__group:not([aria-hidden])'));
  const toggle = options.toggle ?? /** @type {HTMLButtonElement | null} */ (root.querySelector('.marquee__toggle'));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (toggle) toggle.hidden = true;
    return { destroy() {} };
  }

  // Clone once (React renders its own clone with data-marquee-clone; reuse it).
  let clone = /** @type {HTMLElement | null} */ (track.querySelector('[data-marquee-clone]'));
  const ownClone = !clone;
  if (!clone) {
    clone = /** @type {HTMLElement} */ (group.cloneNode(true));
    clone.setAttribute('data-marquee-clone', '');
    clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    track.append(clone);
  }
  clone.setAttribute('aria-hidden', 'true');
  clone.inert = true; // the duplicate is never focusable or read
  root.toggleAttribute('data-reverse', reverse);
  root.setAttribute('data-ready', '');

  const setDuration = () => {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = group.getBoundingClientRect().width + gap;
    root.style.setProperty('--marquee-duration', `${Math.max(4, distance / speed).toFixed(2)}s`);
  };
  const ro = new ResizeObserver(setDuration);
  ro.observe(group);

  const io = new IntersectionObserver(([e]) => root.toggleAttribute('data-offscreen', !e.isIntersecting));
  io.observe(root);

  const setPaused = (/** @type {boolean} */ paused) => {
    root.toggleAttribute('data-paused', paused);
    if (!toggle) return;
    // The label itself changes, so no aria-pressed (a changing label plus a pressed state double-announces).
    toggle.dataset.state = paused ? 'paused' : 'playing';
    const label = toggle.querySelector('[data-label]') ?? toggle;
    label.textContent = paused ? 'Play' : 'Pause';
  };
  const onToggle = () => setPaused(!root.hasAttribute('data-paused'));
  toggle?.addEventListener('click', onToggle);
  setPaused(false);

  const onFocusIn = (/** @type {FocusEvent} */ e) => {
    if (!track.contains(/** @type {Node} */ (e.target))) return;
    root.setAttribute('data-focus', '');
    /** @type {HTMLElement} */ (e.target).scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };
  const onFocusOut = (/** @type {FocusEvent} */ e) => {
    if (track.contains(/** @type {Node | null} */ (e.relatedTarget))) return;
    root.removeAttribute('data-focus');
    track.scrollLeft = 0;
  };
  root.addEventListener('focusin', onFocusIn);
  root.addEventListener('focusout', onFocusOut);

  return {
    destroy() {
      ro.disconnect();
      io.disconnect();
      toggle?.removeEventListener('click', onToggle);
      root.removeEventListener('focusin', onFocusIn);
      root.removeEventListener('focusout', onFocusOut);
      if (ownClone) clone?.remove();
      ['data-ready', 'data-paused', 'data-offscreen', 'data-focus', 'data-reverse'].forEach((a) => root.removeAttribute(a));
    },
  };
}
