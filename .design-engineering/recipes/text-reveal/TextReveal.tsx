'use client';
// TextReveal.tsx — DEOS recipe: React / Next.js wrapper for text-reveal.js (zero-dependency variant).
// Import text-reveal.css once. tsconfig "allowJs": true for the .js import.

import { createElement, useEffect, useRef, type ReactNode } from 'react';
import { mountTextReveal } from './text-reveal.js';

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'blockquote';
  children: ReactNode;
  /** 'view' (default) reveals on scroll into view; 'load' reveals immediately (above-the-fold hero). */
  trigger?: 'view' | 'load';
  /** Extra delay before the first line, e.g. '200ms' after a hero image settles. */
  delay?: string;
  className?: string;
};

export function TextReveal({ as = 'h2', children, trigger = 'view', delay, className }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el?.parentElement) return;
    // mountTextReveal scans a root; scope it to this element's parent and this element only.
    const id = `tr-${Math.random().toString(36).slice(2)}`;
    el.dataset.trId = id;
    const r = mountTextReveal(el.parentElement, { selector: `[data-tr-id="${id}"]` });
    return () => r.destroy();
  }, []);
  // The text is server-rendered as plain text; the split happens on the client after fonts load.
  return createElement(as, {
    ref,
    className,
    'data-reveal': trigger,
    style: delay ? ({ '--tr-delay': delay } as React.CSSProperties) : undefined,
  }, children);
}
