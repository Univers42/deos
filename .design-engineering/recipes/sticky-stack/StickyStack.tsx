'use client';
// StickyStack.tsx — DEOS recipe: React / Next.js wrapper for sticky-stack.css + sticky-stack.js.
// The stack works without this effect (sticky + opaque cards + CSS recede). The effect adds the
// no-scroll-timeline fallback, the focus-not-obscured fix and the too-tall flattening.

import { Children, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { mountStickyStack } from './sticky-stack.js';

type Props = {
  /** One child per card. Each child is rendered inside .stack__card; give it an opaque background via `cardStyle`. */
  children: ReactNode;
  label: string;
  /** Per-card CSS variables, e.g. [{ '--card-bg': 'var(--color-stone)' }]. Must be opaque. */
  cardStyles?: CSSProperties[];
  /** Sticky top and visible lip, e.g. '4rem' / '1rem'. */
  top?: string;
  step?: string;
  className?: string;
};

export function StickyStack({ children, label, cardStyles = [], top, step, className = '' }: Props) {
  const ref = useRef<HTMLOListElement>(null);
  const items = Children.toArray(children);

  useEffect(() => {
    if (!ref.current) return;
    const s = mountStickyStack(ref.current);
    return () => s.destroy();
  }, [items.length]);

  const style = {
    '--stack-n': items.length,
    ...(top ? { '--stack-top': top } : {}),
    ...(step ? { '--stack-step': step } : {}),
  } as CSSProperties;

  return (
    <ol ref={ref} className={`stack ${className}`} aria-label={label} style={style}>
      {items.map((child, i) => (
        <li key={i} className="stack__item" style={{ '--i': i } as CSSProperties}>
          <article className="stack__card" style={cardStyles[i]}>{child}</article>
        </li>
      ))}
    </ol>
  );
}
