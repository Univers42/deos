'use client';
// "One day at Hald": the live sun study (ART_DIRECTION.md, INTERACTIONS.md § One day at Hald, contracts/home.md § 03).
// The pin, the track and the caption ranges reuse the scroll-sequence recipe's CSS; the stage is a live three.js
// scene (./sun-study/scene.ts) instead of frames. The 3D gate is three-hero's: no 3D under reduced motion, with
// Save-Data, without WebGL2 or after an error; then the triptych of stills is the section (CSS, before any JS).
import { useEffect, useRef, type ReactNode } from 'react';
import { readout, SEQ_FRAMES } from '@/lib/sun';
import type { SunStudy as Study } from './sun-study/scene';

// Contiguous thirds: always one caption on screen, and no narrow window a fast scroll (or a stepped audit) can skip.
const CAPTIONS = [
  { from: 0, to: 0.33, title: 'Morning.', text: 'Six degrees up, due east, the sun comes in level under the roof and warms the concrete.' },
  { from: 0.33, to: 0.67, title: 'Noon.', text: 'At 33.9° the sun reaches 2.4 m past the glass, onto the floor and never into your eyes.' },
  { from: 0.67, to: 1, title: 'Dusk.', text: 'The sun sets due west behind the spruce, the room comes on, and the pool shows it twice.' },
];
const LAST = SEQ_FRAMES - 1;
const at = (u: number) => readout(u * LAST, SEQ_FRAMES);
const COMPACT = '(max-aspect-ratio: 4/5), (max-width: 767px)';
const TOKENS = { paper: '--color-paper', paperDeep: '--color-paper-deep', ink: '--color-ink', rule: '--color-rule', lamp: '--color-lamp', dusk: '--color-dusk' } as const;

/** Resolve token colours (oklch) to sRGB hex through a 2D canvas, which every browser that parses oklch can do. */
function tokenColors(): Record<keyof typeof TOKENS, string> {
  const css = getComputedStyle(document.documentElement);
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
  const out = {} as Record<keyof typeof TOKENS, string>;
  for (const [k, v] of Object.entries(TOKENS) as [keyof typeof TOKENS, string][]) {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = css.getPropertyValue(v).trim();
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    out[k] = `#${[r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
  }
  return out;
}

function gateAllows(): boolean {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return false;
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}

/**
 * `stills`: the triptych (morning, noon, dusk), rendered on the server (page.tsx) so the image manifest stays out of
 * the client bundle. The first still is the poster under the canvas; without 3D all three are the section.
 */
export function SunStudy({ stills }: { stills: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const live = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = section.current;
    const st = stage.current;
    const cv = canvas.current;
    if (!el || !st || !cv) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // CSS already shows the triptych
    if (!gateAllows()) {
      el.classList.add('is-error');
      return;
    }
    const captions = Array.from(el.querySelectorAll<HTMLElement>('[data-seq-from]'));
    let study: Study | null = null;
    let text = '';
    let cancelled = false;
    let raf = 0;

    const progress = () => {
      const r = el.getBoundingClientRect();
      const track = r.height - st.offsetHeight;
      return track > 0 ? Math.min(1, Math.max(0, -r.top / track)) : 0;
    };
    const update = () => {
      raf = 0;
      const u = progress();
      el.style.setProperty('--seq-progress', u.toFixed(4));
      for (const c of captions) c.toggleAttribute('data-active', u >= Number(c.dataset.seqFrom) && (u < Number(c.dataset.seqTo) || Number(c.dataset.seqTo) === 1));
      const t = at(u);
      if (t !== text && live.current) live.current.textContent = text = t;
      study?.setProgress(u);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const ro = new ResizeObserver(() => study?.resize(cv.clientWidth, cv.clientHeight));

    // Mount within a viewport of the section (the 3D chunk and hald.json are not in the first load).
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting || study || cancelled) return;
        io.disconnect();
        try {
          const [{ createSunStudy }, model] = await Promise.all([
            import('./sun-study/scene'),
            fetch('/models/hald.json').then((r) => {
              if (!r.ok) throw new Error(`hald.json ${r.status}`);
              return r.json();
            }),
          ]);
          if (cancelled) return;
          study = createSunStudy({
            canvas: cv,
            model,
            colors: tokenColors(),
            compact: matchMedia(COMPACT).matches,
            onReady: () => el.classList.add('is-ready'),
          });
          study.resize(cv.clientWidth, cv.clientHeight);
          study.snap(progress());
          ro.observe(cv);
          update();
        } catch (err) {
          console.warn('sun study: falling back to the stills', err);
          el.classList.add('is-error');
        }
      },
      { rootMargin: '100% 0px' },
    );
    io.observe(el);
    addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      cancelled = true;
      io.disconnect();
      ro.disconnect();
      removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
      study?.dispose();
    };
  }, []);

  return (
    <section ref={section} data-seq className="seq" aria-labelledby="seq-title">
      <div ref={stage} data-seq-stage>
        <div className="seq__stills">{stills}</div>
        <canvas ref={canvas} data-seq-canvas aria-hidden="true" />
        <div className="seq__plate">
          <p className="kicker">Sun study · live model</p>
          <h2 id="seq-title" className="seq__title">One day at Hald.</h2>
          <div className="seq__captions">
            {CAPTIONS.map((c) => (
              <p key={c.title} className="seq__caption" data-seq-from={c.from} data-seq-to={c.to}>
                <strong>{c.title}</strong> {c.text}
              </p>
            ))}
          </div>
          <p className="seq__readout mono" aria-hidden="true">
            <span ref={live} className="seq__readout-live">{at(0)}</span>
            <span className="seq__readout-still">{at(1)}</span>
          </p>
        </div>
        <div className="seq__progress" aria-hidden="true" />
      </div>
    </section>
  );
}
