'use client';
// LayeredParallax.tsx — DEOS recipe: React / Next.js wrapper for layered-parallax.css + .js.
// Import layered-parallax.css once (app/layout.tsx). tsconfig "allowJs": true for the .js import.

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { mountLayeredParallax } from './layered-parallax.js';

type SceneProps = {
  children: ReactNode;
  /** Pointer tilt on hover-capable fine pointers. */
  pointer?: boolean;
  /** Force the JS path (testing) or the CSS path. */
  mode?: 'auto' | 'css' | 'js';
  /** Max travel of a depth ±1 plane, e.g. '18vh'. Halved on phones by the CSS. */
  drift?: string;
  className?: string;
  as?: 'section' | 'div' | 'header';
} & Omit<React.HTMLAttributes<HTMLElement>, 'children'>;

export function ParallaxScene({ children, pointer = true, mode = 'auto', drift, className = '', as: Tag = 'section', style, ...rest }: SceneProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const p = mountLayeredParallax(ref.current, { mode, pointer });
    return () => p.destroy();
  }, [mode, pointer]);
  return (
    <Tag ref={ref as never} className={`lp-scene ${className}`} style={{ ...(drift ? { '--lp-drift': drift } : {}), ...style } as CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}

type PlaneProps = {
  /** −1 far (lags the scroll) … 0 with the page … +1 near (leads it). */
  depth: number;
  children?: ReactNode;
  className?: string;
  /** Decorative planes are hidden from assistive tech. Set false for a plane holding the headline. */
  decorative?: boolean;
  /** A plane that holds links or buttons needs pointer events. */
  interactive?: boolean;
  style?: CSSProperties;
};

export function Plane({ depth, children, className = '', decorative = true, interactive = false, style }: PlaneProps) {
  return (
    <div
      className={`lp-plane ${interactive ? 'lp-plane--content' : ''} ${className}`}
      style={{ '--lp-depth': depth, ...style } as CSSProperties}
      aria-hidden={decorative || undefined}
    >
      {children}
    </div>
  );
}

/* Usage — text behind the subject:
<ParallaxScene className="hero" aria-labelledby="t">
  <Plane depth={-1} className="sky" />
  <Plane depth={-0.55}><FarRange /></Plane>
  <Plane depth={-0.3} decorative={false}><h1 id="t">High Country</h1></Plane>
  <Plane depth={0.15}><img src="/summit-cutout.avif" alt="" /></Plane>   // the cut-out subject
  <Plane depth={0.7}><Foreground /></Plane>
</ParallaxScene>
*/
