'use client';
// ClipReveal.tsx — DEOS recipe: React / Next.js wrapper for clip-reveal.css (+ .js fallback).
// The CSS path needs no JS; the effect only installs the IntersectionObserver fallback where needed.
// Import clip-reveal.css once.

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { mountClipReveal } from './clip-reveal.js';

type Props = {
  /** Direction the image opens from. */
  from?: 'up' | 'down' | 'left' | 'right' | 'center' | 'iris';
  /** The media: an <img>/<Image>/<video> with className="clip__media", or any element. */
  children: ReactNode;
  /** Aspect ratio of the window, e.g. '4 / 5'. */
  ratio?: string;
  className?: string;
};

export function ClipReveal({ from = 'up', children, ratio, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current?.parentElement) return;
    const r = mountClipReveal(ref.current.parentElement);
    return () => r.destroy();
  }, []);
  return (
    <div
      ref={ref}
      className={`clip ${className}`}
      data-clip={from === 'up' ? undefined : from}
      style={ratio ? ({ aspectRatio: ratio } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}

/* Next.js image inside a passe-partout:
<figure className="frame">
  <div className="frame__mat">
    <ClipReveal ratio="4 / 5"><Image className="clip__media" src={src} alt={alt} fill sizes="(min-width: 768px) 40vw, 90vw" /></ClipReveal>
  </div>
  <figcaption>…</figcaption>
</figure>
*/
