'use client';
// ScrollSequence.tsx — DEOS recipe: React / Next.js (App Router) wrapper for scroll-sequence.js.
// Copy scroll-sequence.js + scroll-sequence.css next to this file (tsconfig needs "allowJs": true,
// which create-next-app sets by default). Import the CSS once, e.g. in app/layout.tsx.

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { mountSequence, type SequenceManifest, type SequenceOptions } from './scroll-sequence.js';

type Caption = { from: number; to: number; content: ReactNode };

export type ScrollSequenceProps = {
  /** URL of manifest.json (frame URLs resolve against it) or an inline manifest. Keep it referentially stable. */
  manifest: string | SequenceManifest;
  /** The LCP still and reduced-motion fallback. Render it with the same art as the frames. */
  poster: { src: string; width: number; height: number; alt: string };
  /** Accessible name for the section, e.g. "The headphones, deconstructed". */
  label: string;
  captions?: Caption[];
  /** Section background; must equal the frames' edge colour or a rectangle shows around the product. */
  background?: string;
  pxPerFrame?: number;
  className?: string;
  children?: ReactNode;
} & Pick<SequenceOptions, 'mobileQuery' | 'stride' | 'ease' | 'dprCap' | 'memoryMB' | 'focus' | 'onFrame'>;

export function ScrollSequence({
  manifest, poster, label, captions = [], background, pxPerFrame, className, children, ...options
}: ScrollSequenceProps) {
  const ref = useRef<HTMLElement>(null);
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const { onFrame, ...rest } = optionsRef.current;
    const ctrl = mountSequence(section, {
      manifest,
      ...rest,
      onFrame: (frame, progress) => optionsRef.current.onFrame?.(frame, progress),
    });
    return () => ctrl.destroy();
  }, [manifest]);

  const style = {
    ...(background ? { '--seq-bg': background } : {}),
    ...(pxPerFrame ? { '--seq-px-per-frame': `${pxPerFrame}px` } : {}),
  } as CSSProperties;

  return (
    <section ref={ref} data-seq aria-label={label} className={className} style={style}>
      <div data-seq-stage>
        {/* Plain <img>: next/image would add a srcset the canvas does not need; keep priority + dimensions. */}
        <img
          data-seq-poster
          src={poster.src}
          width={poster.width}
          height={poster.height}
          alt={poster.alt}
          fetchPriority="high"
          decoding="async"
        />
        <canvas data-seq-canvas aria-hidden="true" />
        {captions.map((c, i) => (
          <div key={i} data-seq-from={c.from} data-seq-to={c.to}>
            {c.content}
          </div>
        ))}
        {children}
      </div>
    </section>
  );
}
