// video-scrub.js — DEOS recipe variant: scrub a short-GOP video by scroll via video.currentTime.
// Same markup and CSS as scroll-sequence, with a <video data-seq-video muted playsinline> instead
// of the canvas. Choose it for long multi-scene films (400+ frames) where one file beats hundreds
// (README.md, "Choosing the engine"). Encode with keyframes every 4–8 frames or seeking stutters.

/**
 * @typedef {object} VideoScrubOptions
 * @property {{ src: string, type: string }[]} sources  Ordered candidates; the first one canPlayType() accepts wins.
 *           Ship MP4/H.264 and WebM/VP9: H.264 support varies across Chromium builds and Linux distros.
 * @property {{ src: string, type: string }[]} [mobileSources]  Portrait or lighter encode for small screens.
 * @property {string} [mobileQuery]   Default '(max-width: 767px)'.
 * @property {number} [ease]          Smoothing per animation frame, 0–1. Default 0.18.
 * @property {number} [minDelta]      Skip seeks smaller than this many seconds. Default 0.008 (fine pointer) / 0.02 (touch).
 * @property {string} [rootMargin]    Start downloading this close to the viewport. Default '160% 0px'.
 */

/**
 * @param {HTMLElement} section
 * @param {VideoScrubOptions} options
 * @returns {{ destroy: () => void }}
 */
export function mountVideoScrub(section, options) {
  const video = /** @type {HTMLVideoElement} */ (section.querySelector('[data-seq-video]'));
  const stage = /** @type {HTMLElement} */ (section.querySelector('[data-seq-stage]') ?? video.parentElement);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    section.classList.add('is-reduced'); // poster only; the video is never fetched
    return { destroy() {} };
  }
  const coarse = matchMedia('(pointer: coarse)').matches;
  const o = { mobileQuery: '(max-width: 767px)', ease: 0.18, minDelta: coarse ? 0.02 : 0.008, rootMargin: '160% 0px', ...options };
  const ac = new AbortController();
  let objectURL = '', duration = 0, target = 0, current = 0, raf = 0, destroyed = false;

  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';

  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); load(); } }, { rootMargin: o.rootMargin });
  io.observe(section);
  const onScroll = () => { if (!raf && duration) raf = requestAnimationFrame(tick); };
  addEventListener('scroll', onScroll, { passive: true });

  async function load() {
    const list = (o.mobileSources && matchMedia(o.mobileQuery).matches) ? o.mobileSources : o.sources;
    const pick = list.find((s) => video.canPlayType(s.type) !== '');
    if (!pick) { section.classList.add('is-error'); return; }
    try {
      // Whole file as a Blob: seeking then works on hosts without HTTP range support.
      const res = await fetch(pick.src, { signal: ac.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      objectURL = URL.createObjectURL(await res.blob());
      video.src = objectURL;
      await new Promise((resolve, reject) => {
        video.addEventListener('loadedmetadata', resolve, { once: true });
        video.addEventListener('error', () => reject(video.error), { once: true });
      });
      if (destroyed) return;
      duration = video.duration;
      // Reveal on the first completed seek, so the poster never flashes to a black frame.
      video.addEventListener('seeked', () => section.classList.add('is-ready'), { once: true });
      measure();
      current = target;
      video.currentTime = current;
      tick();
    } catch (err) {
      if (!ac.signal.aborted) { section.classList.add('is-error'); console.warn('[video-scrub]', err); }
    }
  }

  function measure() {
    const r = section.getBoundingClientRect();
    const span = r.height - stage.offsetHeight;
    const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
    target = p * Math.max(0, duration - 0.05); // stop just short of the end: some decoders show black on the last timestamp
  }

  function tick() {
    raf = 0;
    measure();
    current += (target - current) * o.ease;
    if (Math.abs(target - current) < 0.001) current = target;
    section.style.setProperty('--seq-progress', duration ? (current / duration).toFixed(4) : '0');
    // One seek in flight at a time; skip sub-frame seeks.
    if (!video.seeking && Math.abs(video.currentTime - current) > o.minDelta) video.currentTime = current;
    if (current !== target || video.seeking) raf = requestAnimationFrame(tick);
  }

  return {
    destroy() {
      destroyed = true;
      ac.abort();
      io.disconnect();
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      video.removeAttribute('src');
      video.load();
      if (objectURL) URL.revokeObjectURL(objectURL); // scroll-world leaks these; we don't
    },
  };
}
