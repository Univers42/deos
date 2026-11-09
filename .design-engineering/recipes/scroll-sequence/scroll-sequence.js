// scroll-sequence.js — DEOS recipe: a canvas image sequence scrubbed by scroll.
// Zero dependencies, ES module, JSDoc-typed (import it from TS with allowJs).
// Markup contract (see README.md):
//   <section data-seq>                         tall wrapper; height = 100svh + frames × px-per-frame
//     <div data-seq-stage>                     position: sticky; height: 100svh
//       <img data-seq-poster alt="…">          LCP + reduced-motion still; stays until frames are ready
//       <canvas data-seq-canvas aria-hidden>   frames are drawn here
//       <p data-seq-from="0" data-seq-to=".3"> optional captions, toggled by progress (real HTML, never baked in)

/**
 * @typedef {object} SequenceTier
 * @property {string[]} frames   Frame URLs, relative to the manifest URL.
 * @property {number} width      Intrinsic frame width in px (all frames share it).
 * @property {number} height     Intrinsic frame height in px.
 * @property {string} [poster]   Optional still for this tier.
 *
 * @typedef {SequenceTier & { mobile?: SequenceTier }} SequenceManifest
 *
 * @typedef {{ count: number, format: string, sets: Record<'desktop' | 'mobile', { width: number, height: number, files: string[] } | undefined> }} EngineManifest
 *   What `deos frames encode|extract` writes (manifest.json); normalised to a SequenceManifest on load.
 *
 * @typedef {(index: number, tier: SequenceTier, init: { signal: AbortSignal, priority: 'high' | 'low', baseURL: string }) => Promise<Blob>} FrameLoader
 *
 * @typedef {object} SequenceOptions
 * @property {SequenceManifest | EngineManifest | string} manifest  Manifest object, or the URL of a manifest.json.
 * @property {FrameLoader} [loader]     Custom frame loader returning an encoded image Blob. Default: fetch().
 * @property {string} [mobileQuery]     Selects manifest.mobile once, at start. Default '(max-width: 767px)'.
 * @property {number} [stride]          Priority pass loads every Nth frame first. Default 8.
 * @property {number} [concurrency]     Parallel frame requests. Default 6.
 * @property {number} [ease]            Smoothing toward the scroll target per animation frame, 0–1 (1 = none). Default 0.2.
 * @property {number} [dprCap]          Canvas device-pixel-ratio ceiling. Default 2.
 * @property {number} [memoryMB]        Budget for decoded bitmaps; frames outside it are re-decoded on demand. Default 192.
 * @property {{ x: number, y: number }} [focus]  Cover-fit anchor, like object-position. Default { x: .5, y: .5 }.
 * @property {string} [rootMargin]      Start loading when the section is this close to the viewport. Default '150% 0px'.
 * @property {(loaded: number, total: number) => void} [onLoad]
 * @property {(frame: number, progress: number) => void} [onFrame]
 *
 * @typedef {object} SequenceController
 * @property {() => void} destroy
 * @property {Promise<void>} ready     Resolves after the priority pass is drawn (immediately under reduced motion).
 * @property {() => SequenceStats} stats
 *
 * @typedef {{ tier: 'desktop' | 'mobile' | 'none', count: number, loaded: number, decoded: number,
 *             capacity: number, decodeWidth: number, decodeHeight: number, frame: number }} SequenceStats
 */

const REDUCED = '(prefers-reduced-motion: reduce)';

/** @type {FrameLoader} */
async function fetchFrame(index, tier, { signal, priority, baseURL }) {
  const url = new URL(tier.frames[index], baseURL);
  // `priority` is a fetch Priority Hint; browsers without it ignore the field.
  const res = await fetch(url, /** @type {RequestInit} */ ({ signal, priority }));
  if (!res.ok) throw new Error(`frame ${index}: HTTP ${res.status}`);
  return res.blob();
}

/**
 * Accept the `deos frames` manifest ({ sets: { desktop, mobile } }) as well as the recipe's own shape.
 * @param {SequenceManifest | EngineManifest} m
 * @returns {SequenceManifest}
 */
function fromEngine(m) {
  if (!('sets' in m)) return m;
  /** @param {EngineManifest['sets']['desktop']} t */
  const tier = (t) => t && { frames: t.files, width: t.width, height: t.height };
  const desktop = tier(m.sets.desktop);
  if (!desktop) throw new Error('manifest: no desktop set');
  return { ...desktop, mobile: tier(m.sets.mobile) };
}

/**
 * @param {HTMLElement} section
 * @param {SequenceOptions} options
 * @returns {SequenceController}
 */
export function mountSequence(section, options) {
  const o = {
    loader: fetchFrame, mobileQuery: '(max-width: 767px)', stride: 8, concurrency: 6, ease: 0.2,
    dprCap: 2, memoryMB: 192, focus: { x: 0.5, y: 0.5 }, rootMargin: '150% 0px', ...options,
  };
  const canvas = /** @type {HTMLCanvasElement} */ (section.querySelector('[data-seq-canvas]'));
  const stage = /** @type {HTMLElement} */ (section.querySelector('[data-seq-stage]') ?? canvas.parentElement);
  const captions = /** @type {HTMLElement[]} */ ([...section.querySelectorAll('[data-seq-from]')]);

  /** @type {SequenceStats} */
  const stats = { tier: 'none', count: 0, loaded: 0, decoded: 0, capacity: 0, decodeWidth: 0, decodeHeight: 0, frame: -1 };
  /** @type {() => void} */ let resolveReady = () => {};
  /** @type {SequenceController} */
  const controller = {
    destroy,
    ready: new Promise((r) => { resolveReady = r; }),
    stats: () => ({ ...stats, decoded: bitmaps.size }),
  };

  /** @type {Map<number, ImageBitmap>} */
  const bitmaps = new Map();
  if (matchMedia(REDUCED).matches) {
    // Poster only: no pin (CSS drops it), no preload, no canvas.
    section.classList.add('is-reduced');
    captions.forEach((c) => c.setAttribute('data-active', ''));
    resolveReady();
    return controller;
  }

  const ctx = /** @type {CanvasRenderingContext2D} */ (canvas.getContext('2d', { alpha: false }));
  const ac = new AbortController();
  const { signal } = ac;
  /** @type {SequenceTier} */ let tier;
  let baseURL = document.baseURI;
  let count = 0;
  /** @type {(Blob | undefined)[]} */ let blobs = [];
  const pending = new Set();
  const failed = new Set();
  let decodeW = 0, decodeH = 0, decodeGen = 0, capacity = 0, decoding = 0;
  let target = 0, current = 0, drawn = -1, raf = 0, dir = 1, started = false, destroyed = false;
  let matte = 'black'; // section background, read in sizeCanvas()

  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !started) { started = true; start().finally(resolveReady); }
  }, { rootMargin: o.rootMargin });
  io.observe(section);

  // ResizeObserver catches real stage size changes. 100svh does not change when the mobile
  // URL bar moves, so no height-only resize storm reaches the canvas.
  const ro = new ResizeObserver(() => { if (count) { sizeCanvas(); schedule(); } });

  const onScroll = () => schedule();
  addEventListener('scroll', onScroll, { passive: true });

  async function start() {
    try {
      let m = o.manifest;
      if (typeof m === 'string') {
        baseURL = new URL(m, document.baseURI).href;
        const res = await fetch(baseURL, { signal });
        if (!res.ok) throw new Error(`manifest: HTTP ${res.status}`);
        m = /** @type {SequenceManifest | EngineManifest} */ (await res.json());
      }
      m = fromEngine(m);
      const mobile = Boolean(m.mobile) && matchMedia(o.mobileQuery).matches;
      tier = mobile && m.mobile ? m.mobile : m;
      stats.tier = mobile ? 'mobile' : 'desktop';
      count = stats.count = tier.frames.length;
      blobs = new Array(count);
      section.style.setProperty('--seq-frames', String(count));
      sizeCanvas();
      ro.observe(stage);
      ro.observe(canvas);

      // 1) Priority pass: every `stride`-th frame plus the last, so any scroll position has a near frame.
      const first = [];
      for (let i = 0; i < count; i += o.stride) first.push(i);
      if (first[first.length - 1] !== count - 1) first.push(count - 1);
      await loadAll(first, 'high');
      await Promise.all(first.filter((i) => blobs[i]).slice(0, capacity).map(decode));
      if (destroyed) return;
      if (!bitmaps.size) throw new Error('no frame could be loaded');
      section.classList.add('is-ready');
      measure();
      current = target;
      tick();

      // 2) Fill the gaps at low priority; decoding follows the scroll position.
      const rest = [];
      for (let i = 0; i < count; i++) if (!blobs[i]) rest.push(i);
      loadAll(rest, 'low');
    } catch (err) {
      if (signal.aborted) return;
      section.classList.add('is-error'); // the poster stays; the page is never gated on the sequence
      captions.forEach((c) => c.setAttribute('data-active', '')); // and every caption is readable (the CSS unpins)
      console.warn('[scroll-sequence]', err);
    }
  }

  /** @param {number[]} indices @param {'high' | 'low'} priority */
  async function loadAll(indices, priority) {
    let k = 0;
    const worker = async () => {
      while (k < indices.length && !signal.aborted) {
        const i = indices[k++];
        try {
          blobs[i] = await o.loader(i, tier, { signal, priority, baseURL });
          stats.loaded++;
          o.onLoad?.(stats.loaded, count);
          pump();
        } catch (err) {
          if (signal.aborted) return;
          failed.add(i);
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(o.concurrency, indices.length) }, worker));
  }

  function sizeCanvas() {
    // The canvas's own box, not the stage's: a site may inset it (a matted plate) with CSS.
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, o.dprCap);
    const cw = Math.max(1, Math.round(r.width * dpr));
    const ch = Math.max(1, Math.round(r.height * dpr));
    if (cw !== canvas.width || ch !== canvas.height) {
      canvas.width = cw; // resizing clears the bitmap and resets context state
      canvas.height = ch;
      ctx.imageSmoothingQuality = 'high';
      drawn = -1;
    }
    // The canvas is opaque (cheaper to composite), so transparent frames (Blender RGBA, shadow catcher)
    // are flattened onto the section's background (--seq-bg) instead of onto black and the previous frame.
    matte = getComputedStyle(section).backgroundColor;
    // Decode at drawn size, never above intrinsic size: cover scale = max(cw/iw, ch/ih).
    const s = Math.min(1, Math.max(cw / tier.width, ch / tier.height));
    const w = Math.round(tier.width * s), h = Math.round(tier.height * s);
    if (Math.abs(w - decodeW) / Math.max(1, decodeW) > 0.1) {
      decodeW = stats.decodeWidth = w;
      decodeH = stats.decodeHeight = h;
      decodeGen++;
      bitmaps.forEach((b) => b.close());
      bitmaps.clear();
      capacity = stats.capacity = Math.max(Math.min(8, count),
        Math.min(count, Math.floor((o.memoryMB * 1048576) / (w * h * 4))));
      pump();
    }
  }

  /** @param {number} i */
  async function decode(i) {
    const blob = blobs[i];
    if (!blob || bitmaps.has(i) || pending.has(i)) return;
    const gen = decodeGen;
    pending.add(i);
    decoding++;
    try {
      const bmp = await createImageBitmap(blob, { resizeWidth: decodeW, resizeHeight: decodeH, resizeQuality: 'high' });
      if (destroyed || gen !== decodeGen) { bmp.close(); return; }
      bitmaps.set(i, bmp);
      evict();
      if (Math.abs(i - target) < Math.abs(drawn - target)) schedule();
    } catch {
      failed.add(i);
    } finally {
      pending.delete(i);
      decoding--;
    }
  }

  // Keep at most `capacity` bitmaps; drop the ones farthest from the scroll target.
  function evict() {
    while (bitmaps.size > capacity) {
      let far = -1, farD = -1;
      for (const k of bitmaps.keys()) {
        const d = Math.abs(k - target);
        if (d > farD) { farD = d; far = k; }
      }
      bitmaps.get(far)?.close();
      bitmaps.delete(far);
    }
  }

  // Decode the nearest undecoded frames around the target, travel direction first, 2 at a time.
  function pump() {
    if (destroyed || !decodeW) return;
    const c = Math.round(target);
    const radius = capacity >= count ? count : Math.floor((capacity - 1) / 2);
    for (let d = 0; d <= radius && decoding < 2; d++) {
      for (const i of d ? [c + d * dir, c - d * dir] : [c]) {
        if (decoding >= 2) break;
        if (i >= 0 && i < count && blobs[i] && !bitmaps.has(i) && !pending.has(i) && !failed.has(i)) {
          decode(i).then(pump);
        }
      }
    }
  }

  function measure() {
    const r = section.getBoundingClientRect();
    const span = r.height - stage.offsetHeight;
    const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
    const next = p * (count - 1);
    if (next !== target) dir = next > target ? 1 : -1;
    target = next;
  }

  function schedule() {
    if (!raf && count && !destroyed) raf = requestAnimationFrame(tick);
  }

  function tick() {
    raf = 0;
    measure();
    current += (target - current) * o.ease;
    if (Math.abs(target - current) < 0.01) current = target;
    const i = Math.round(current);
    draw(i);
    const progress = count > 1 ? current / (count - 1) : 0;
    section.style.setProperty('--seq-progress', progress.toFixed(4));
    for (const c of captions) {
      const on = progress >= Number(c.dataset.seqFrom) && progress <= Number(c.dataset.seqTo ?? 1);
      c.toggleAttribute('data-active', on);
    }
    stats.frame = i;
    o.onFrame?.(i, progress);
    pump();
    if (current !== target) raf = requestAnimationFrame(tick);
  }

  /** Nearest decoded frame to i: never draws a gap. @param {number} i */
  function nearest(i) {
    for (let d = 0; d < count; d++) {
      if (bitmaps.has(i - d)) return i - d;
      if (bitmaps.has(i + d)) return i + d;
    }
    return -1;
  }

  /** @param {number} i */
  function draw(i) {
    const k = nearest(i);
    if (k < 0 || k === drawn) return; // unchanged frame: skip the redraw
    const bmp = /** @type {ImageBitmap} */ (bitmaps.get(k));
    const cw = canvas.width, ch = canvas.height;
    const s = Math.max(cw / bmp.width, ch / bmp.height); // cover-fit
    const dw = bmp.width * s, dh = bmp.height * s;
    ctx.fillStyle = matte;
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(bmp, (cw - dw) * o.focus.x, (ch - dh) * o.focus.y, dw, dh);
    drawn = k;
  }

  function destroy() {
    destroyed = true;
    ac.abort();
    io.disconnect();
    ro.disconnect();
    removeEventListener('scroll', onScroll);
    cancelAnimationFrame(raf);
    bitmaps.forEach((b) => b.close());
    bitmaps.clear();
    blobs = [];
    section.classList.remove('is-ready', 'is-error', 'is-reduced');
  }

  return controller;
}
