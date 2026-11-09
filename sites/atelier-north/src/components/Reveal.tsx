'use client';
// One-time clip reveal for images (INTERACTIONS.md: 800 ms, ease-out, once). Progressive: the hidden start state
// only applies under `.js` (set before paint), and reduced motion reveals immediately.
import { useEffect, useRef, type ReactNode } from 'react';

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-in');
      return;
    }
    // A lazy image under a clip has no visible area, so the browser never loads it: start the load a screen
    // ahead ourselves, then reveal once the figure is really in view.
    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.querySelectorAll('img[loading="lazy"]').forEach((img) => { (img as HTMLImageElement).loading = 'eager'; });
          near.disconnect();
        }
      },
      { rootMargin: '100% 0px' },
    );
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    near.observe(el);
    io.observe(el);
    return () => { near.disconnect(); io.disconnect(); };
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}
