// view-transitions.js — DEOS recipe: same-document View Transitions with shared-element morphs.
// Zero dependencies. Falls back to an instant update where the API is missing or motion is reduced.

/**
 * @typedef {object} SharedElement
 * @property {string} name                       view-transition-name used for the morph (unique per snapshot).
 * @property {Element | null} from               Element carrying the name in the OLD state.
 * @property {() => Element | null} to           Element carrying the name in the NEW state (looked up after the update).
 */

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const supportsTypes = typeof ViewTransition !== 'undefined' && 'types' in ViewTransition.prototype;

/**
 * Run `update` as a view transition. Shared elements are named only for the duration of the
 * transition, so two elements never hold the same name at once (a duplicate name aborts the transition).
 * @param {() => void | Promise<void>} update  Synchronous DOM change (or a promise that resolves once the DOM is final).
 * @param {{ shared?: SharedElement[], types?: string[] }} [options]
 * @returns {Promise<void>} Resolves when the transition (or the plain update) has finished.
 */
export async function morph(update, { shared = [], types = [] } = {}) {
  if (!document.startViewTransition || reduced()) {
    await update();
    return;
  }
  /** @type {Element[]} */ const named = [];
  const tag = (/** @type {Element | null} */ el, /** @type {string} */ name) => {
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
    el.style.viewTransitionName = name;
    named.push(el);
  };
  const clear = () => { named.forEach((el) => /** @type {HTMLElement} */ (el).style.removeProperty('view-transition-name')); named.length = 0; };

  shared.forEach((s) => tag(s.from, s.name));
  const run = async () => {
    clear();                         // old names off before the new state is captured
    await update();
    shared.forEach((s) => tag(s.to(), s.name));
  };
  const vt = supportsTypes && types.length
    ? document.startViewTransition({ update: run, types })
    : document.startViewTransition(run);
  // An aborted transition (viewport resize such as the mobile URL bar, hidden tab, a newer transition)
  // rejects `ready`; the update itself still runs. Handle it, or it surfaces as an unhandled rejection.
  vt.ready.catch(() => {});
  try {
    await vt.finished;
  } catch {
    // Skipped transitions (tab hidden, another transition started) still ran the update.
  } finally {
    clear();
  }
}
