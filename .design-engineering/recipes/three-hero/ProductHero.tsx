'use client';
// ProductHero.tsx — DEOS recipe: a product turned by scroll in real-time 3D (React Three Fiber), over a poster
// that is the LCP element, the reduced-motion view, the Save-Data view and the no-WebGL fallback.
// Install in the site: npm i three@0.187.0 @react-three/fiber@9.8.2 @react-three/drei@10.7.9
//                      npm i -D @types/three@0.187.0
// Copy ProductCanvas.tsx and product-hero.css next to this file; import the CSS once (app/layout.tsx).

import dynamic from 'next/dynamic';
import { Component, Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

// three + R3F + drei never run on the server and stay out of the first-load bundle.
const ProductCanvas = dynamic(() => import('./ProductCanvas'), { ssr: false });

export type ProductHeroProps = {
  /** Accessible name of the section, e.g. "The R1 kettle, all sides". */
  label: string;
  /** Rendered from the same camera as the 3D at progress 0 (a Blender frame or a canvas capture). */
  poster: { src: string; width: number; height: number; alt: string };
  /** Self-hosted model, e.g. /models/r1.glb. */
  model: string;
  /** Self-hosted HDRI, e.g. /hdri/studio_small_03_1k.hdr (Poly Haven, CC0). */
  hdri: string;
  /** Self-hosted Draco decoder folder ('/draco/'), only for Draco-compressed models. */
  draco?: string;
  /** Full turns over the scroll track. Default 0.5: front to back. */
  turns?: number;
  /** Page colour behind the product. */
  background?: string;
  className?: string;
  /** Real HTML over the stage (headline, CTA). */
  children?: ReactNode;
};

type State = 'poster' | 'loading' | 'ready';

export function ProductHero({ label, poster, model, hdri, draco, turns = 0.5, background, className, children }: ProductHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<State>('poster');

  useEffect(() => {
    const section = ref.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    if (!section || reduce.matches || saveData() || !hasWebGL2()) return; // the poster is the experience

    let timer = 0;
    // Mount near the viewport, after the poster (LCP) has painted and the main thread is idle.
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      timer = window.setTimeout(() => setState('loading'), 200);
    }, { rootMargin: '50% 0px' });
    io.observe(section);

    // Switching to reduced motion later removes the 3D; the poster is still there.
    const onPreference = () => { if (reduce.matches) setState('poster'); };
    reduce.addEventListener('change', onPreference);

    return () => {
      io.disconnect();
      clearTimeout(timer);
      reduce.removeEventListener('change', onPreference);
    };
  }, []);

  const style = (background ? { '--hero-bg': background } : undefined) as CSSProperties | undefined;

  return (
    <section ref={ref} className={['product-hero', className].filter(Boolean).join(' ')} aria-label={label} data-state={state} style={style}>
      <div className="product-hero__stage">
        {/* A plain img element: one exact frame that matches the camera; priority, explicit size, no srcset. */}
        <img
          className="product-hero__poster"
          src={poster.src}
          width={poster.width}
          height={poster.height}
          alt={poster.alt}
          fetchPriority="high"
          decoding="async"
        />
        {state !== 'poster' && (
          <WebGLBoundary onError={(error) => { console.warn('[ProductHero] 3D unavailable, keeping the poster.', error); setState('poster'); }}>
            <Suspense fallback={null}>
              <ProductCanvas track={ref} model={model} hdri={hdri} draco={draco} turns={turns} onReady={() => setState('ready')} />
            </Suspense>
          </WebGLBoundary>
        )}
        {children}
      </div>
    </section>
  );
}

function saveData() {
  // Network Information API: Chromium only; elsewhere `connection` is undefined and this returns false.
  return Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
}

function hasWebGL2() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext(); // give the probe context back straight away
    return Boolean(gl);
  } catch {
    return false;
  }
}

/** R3F re-throws renderer errors (no WebGL, lost context at creation, bad model) out of <Canvas>. */
class WebGLBoundary extends Component<{ children: ReactNode; onError: (error: unknown) => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    this.props.onError(error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
