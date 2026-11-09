'use client';
// TextReveal.tsx — DEOS recipe .design-engineering/recipes/text-reveal (zero-dependency variant), copied.
// Chapter headings 02–04 only (INTERACTIONS.md § Chapter headings): revealed once, 30% in view.

import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { mountTextReveal } from './text-reveal.js';

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'blockquote';
  id?: string;
  children: ReactNode;
  /** 'view' (default) reveals on scroll into view; 'load' reveals immediately (above-the-fold hero). */
  trigger?: 'view' | 'load';
  /** Extra delay before the first line, e.g. '200ms' after a hero image settles. */
  delay?: string;
  className?: string;
};

export function TextReveal({ as = 'h2', id, children, trigger = 'view', delay, className }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el?.parentElement) return;
    // mountTextReveal scans a root; scope it to this element's parent and this element only.
    const trId = `tr-${Math.random().toString(36).slice(2)}`;
    el.dataset.trId = trId;
    const r = mountTextReveal(el.parentElement, { selector: `[data-tr-id="${trId}"]`, threshold: 0.3 });
    return () => r.destroy();
  }, []);
  // The text is server-rendered as plain text; the split happens on the client after fonts load.
  return createElement(as, {
    ref,
    id,
    className,
    'data-reveal': trigger,
    style: delay ? ({ '--tr-delay': delay } as CSSProperties) : undefined,
  }, children);
}
