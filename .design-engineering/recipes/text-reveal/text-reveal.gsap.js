// text-reveal.gsap.js — DEOS recipe variant for sites that already ship GSAP.
// npm i gsap@3.15.1   (SplitText and ScrollTrigger ship in the gsap package; free incl. commercial since 3.13)
// API verified against gsap@3.15.1: SplitText.create + vars mask/aria/autoSplit/onSplit (types/split-text.d.ts:62,77-92),
// aria "auto" → aria-label on the element + aria-hidden on lines (src/SplitText.js:217, :49),
// the animation returned from onSplit survives re-splits (src/SplitText.js:289-290, :305-316),
// gsap.matchMedia (types/gsap-core.d.ts:450), ScrollTrigger `once` (types/scroll-trigger.d.ts:735).

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Masked line reveal on scroll. Returns a cleanup function (reverts the split and kills the tween).
 * Use it on headings: SplitText's aria "auto" puts aria-label on the element itself, which is only
 * valid for roles that allow naming (headings, not <p>). For paragraphs pass aria: 'none' and keep a
 * visually hidden copy, as text-reveal.js does.
 * @param {Element} el
 * @param {{ stagger?: number, duration?: number, ease?: string, start?: string, delay?: number, aria?: 'auto' | 'hidden' | 'none' }} [o]
 * @returns {() => void}
 */
export function revealLines(el, o = {}) {
  const { stagger = 0.09, duration = 1.05, ease = 'expo.out', start = 'top 88%', delay = 0, aria = 'auto' } = o;
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const split = SplitText.create(el, {
      type: 'lines',
      mask: 'lines',          // each line wrapped in an overflow-clip mask
      linesClass: 'tr-line',
      autoSplit: true,        // re-split on resize and font load; onSplit runs again
      aria,
      // Return the tween: SplitText keeps its progress across re-splits and reverts it on cleanup.
      onSplit: (self) => gsap.from(self.lines, {
        yPercent: 115,
        duration,
        ease,
        stagger,
        delay,
        scrollTrigger: { trigger: el, start, once: true },
      }),
    });
    return () => split.revert();
  });
  return () => mm.revert();
}

/* React (Next.js client component), with @gsap/react@2.1.2:
'use client';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { revealLines } from './text-reveal.gsap.js';

export function RevealHeading({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => revealLines(ref.current!), { scope: ref });   // useGSAP reverts on unmount
  return <h2 ref={ref}>{children}</h2>;
}
*/
