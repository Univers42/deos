'use client';
// SmoothScrollProvider.tsx — DEOS recipe: one Lenis instance for a Next.js (App Router) or React app.
// Install in the site: npm i lenis@1.3.27 gsap@3.15.1 @gsap/react@2.1.2
//
// app/layout.tsx (a server component) renders the provider around the page:
//   <body><SmoothScrollProvider>{children}</SmoothScrollProvider></body>
// Components that animate on scroll keep using ScrollTrigger through useGSAP(); nothing else changes.

import 'lenis/dist/lenis.css'; // html.lenis sizing, .lenis-stopped, [data-lenis-prevent] containment
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type Lenis from 'lenis';
import type { LenisOptions } from 'lenis';
import { mountSmoothScroll } from './smooth-scroll.js';

const LenisContext = createContext<Lenis | null>(null);

/**
 * The live Lenis instance, or null: on the server, before mount, and under prefers-reduced-motion.
 * Use it for lenis.stop() / lenis.start() around modal dialogs, and lenis.scrollTo() for programmatic scrolls
 * (always handle null by falling back to the native window.scrollTo).
 */
export function useSmoothScroll(): Lenis | null {
  return useContext(LenisContext);
}

type Props = {
  children: ReactNode;
  /** Read once, at mount. */
  options?: LenisOptions;
};

export function SmoothScrollProvider({ children, options }: Props) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    // StrictMode mounts, unmounts and mounts again in development: destroy() leaves no listener, ticker
    // callback or html class behind, so the second mount starts clean.
    const controller = mountSmoothScroll({ lenis: options, onChange: setLenis });
    return () => controller.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- options are read once by design
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
