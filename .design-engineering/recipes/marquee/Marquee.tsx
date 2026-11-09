'use client';
// Marquee.tsx — DEOS recipe: React / Next.js marquee. React renders the duplicate itself (aria-hidden + inert)
// so it owns every node; marquee.js reuses that clone and adds speed, pause, off-screen and focus handling.
// Import marquee.css once. React 19 supports the `inert` boolean prop.

import { useEffect, useRef, type ReactNode } from 'react';
import { mountMarquee } from './marquee.js';

type Props = {
  /** Accessible name of the region, e.g. "Press". */
  label: string;
  items: ReactNode[];
  /** px per second; 30–60 reads calm, above 90 reads frantic. */
  speed?: number;
  reverse?: boolean;
  className?: string;
};

export function Marquee({ label, items, speed = 48, reverse = false, className = '' }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const m = mountMarquee(ref.current, { speed, reverse });
    return () => m.destroy();
  }, [speed, reverse, items.length]);

  const group = (clone: boolean) => (
    <ul
      className="marquee__group"
      {...(clone ? { 'aria-hidden': true, inert: true, 'data-marquee-clone': '' } : {})}
    >
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
  );

  return (
    <section ref={ref} className={`marquee ${className}`} aria-label={label}>
      <div className="marquee__track">
        {group(false)}
        {group(true)}
      </div>
      <button type="button" className="marquee__toggle">
        <span data-label>Pause</span>
      </button>
    </section>
  );
}
