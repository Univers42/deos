'use client';
// RiserStage.tsx — the stage of the scroll film (contracts/home.md § 00b, § 01). The poster of the chosen
// finish is the LCP and every fallback; the live model mounts over it near the viewport when the gate allows
// (recipe three-hero: reduced motion, Save-Data and missing WebGL2 never download the 3D). Once the first
// frame is drawn, `.is-film` on the film root turns the stage into the sticky film canvas for chapters 01–04.
// Chapter 01's controls (turn, take apart) sit in one row under the hero square.
import dynamic from 'next/dynamic';
import { Component, Suspense, useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { HERO, PARTS } from '@/content/copy';
import { explodedAlt, explodedId, posterAlt, posterId, type StillId } from '@/content/assets';
import type { ImageSet } from '@/lib/images';
import { angleReadout, readout } from '@/lib/model';
import { overlayVars, type Overlay } from '@/lib/stage';
import { Picture } from '../ui/Picture';
import { useFinish } from '../FinishProvider';
import { createRig } from './rig';

// three + R3F + drei never run on the server and stay out of the first-load bundle.
const RiserCanvas = dynamic(() => import('./RiserCanvas'), { ssr: false });

type Live = 'poster' | 'loading' | 'ready';

const DRAG_DEG_PER_PX = 0.5;
const DIRECTION_LOCK_PX = 8;
const TURN_STEP = 45;
/** The still is drawn at the stage width (globals.css § stage): columns 1–7 plus the margin, or the full width. */
const STAGE_SIZES = '(min-width: 1024px) 57vw, 100vw';
const PART_LABELS = ['lid', 'upper', 'seal_plate', 'basket', 'boiler'] as const;

export function RiserStage({ stills, overlay }: { stills: Partial<Record<StillId, ImageSet>>; overlay: Overlay }) {
  const { finish } = useFinish();
  const [live, setLive] = useState<Live>('poster');
  const [allowed, setAllowed] = useState(false); // 3D allowed by the gate (drives the turn controls)
  const [holding, setHolding] = useState(true); // chapter 01 holds the hero: its controls work
  const [exploded, setExploded] = useState(false);
  const [announce, setAnnounce] = useState('');
  const stage = useRef<HTMLDivElement>(null);
  const angleText = useRef<HTMLSpanElement>(null);
  const rig = useRef(createRig(finish));
  const drag = useRef<{ x: number; y: number; id: number; from: number; locked: boolean } | null>(null);
  const settle = useRef(0);

  rig.current.finish = finish;
  rig.current.exploded = exploded;

  // The gate (recipe, unchanged) + lazy mount near the viewport, +200 ms.
  useEffect(() => {
    const el = stage.current;
    const root = document.documentElement;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    if (!el || root.dataset.stage !== 'live') return; // reduced motion or Save-Data: decided before paint
    if (!hasWebGL2()) {
      root.dataset.stage = 'still';
      return;
    }
    setAllowed(true);
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => setLive((s) => (s === 'poster' ? 'loading' : s)), 200);
      },
      { rootMargin: '50% 0px' },
    );
    io.observe(el);
    const onPreference = () => {
      if (!reduce.matches) return;
      root.dataset.stage = 'still';
      setAllowed(false);
      setLive('poster');
    };
    reduce.addEventListener('change', onPreference);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      reduce.removeEventListener('change', onPreference);
    };
  }, []);

  // The film layout only once the model has been drawn (contracts/home.md § 00b.5).
  useEffect(() => {
    document.querySelector('[data-film-root]')?.classList.toggle('is-film', live === 'ready');
  }, [live]);

  const showAngle = (deg: number) => {
    if (angleText.current) angleText.current.textContent = angleReadout(deg);
  };

  // When the film takes over, chapter 01's turn and toggle reset quietly (INTERACTIONS.md § Viewer).
  useEffect(() => {
    const r = rig.current;
    r.onReady = () => setLive('ready');
    r.onHero = (h) => {
      setHolding(h);
      if (h) return;
      setExploded(false);
      r.angle = Math.round(r.angle / 360) * 360;
      showAngle(r.angle);
      r.invalidate();
    };
  }, []);

  useEffect(() => rig.current.invalidate(), [finish, exploded]);

  const turnTo = useCallback((deg: number) => {
    const r = rig.current;
    r.angle = deg;
    showAngle(deg);
    r.invalidate();
    clearTimeout(settle.current);
    settle.current = window.setTimeout(() => setAnnounce(HERO.live.turned(angleReadout(rig.current.angle))), 600);
  }, []);

  const onTurnKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const r = rig.current;
    if (e.key === 'ArrowLeft') turnTo(r.angle - TURN_STEP);
    else if (e.key === 'ArrowRight') turnTo(r.angle + TURN_STEP);
    else if (e.key === 'Home') turnTo(Math.round(r.angle / 360) * 360);
    else return;
    e.preventDefault();
  };

  // Drag (chapter 01 only): horizontal, 0.5° per CSS px, 8 px direction lock; vertical swipes are left to
  // the browser (touch-action: pan-y in CSS).
  const canDrag = live === 'ready' && holding;
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!canDrag || (e.pointerType === 'mouse' && e.button !== 0)) return;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId, from: rig.current.angle, locked: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.locked) {
      if (Math.abs(dx) >= DIRECTION_LOCK_PX && Math.abs(dx) > Math.abs(dy)) {
        d.locked = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.dataset.dragging = '';
      } else if (Math.abs(dy) >= DIRECTION_LOCK_PX) {
        drag.current = null;
      }
      return;
    }
    turnTo(d.from + dx * DRAG_DEG_PER_PX);
  };
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id !== e.pointerId) return;
    drag.current = null;
    delete e.currentTarget.dataset.dragging;
  };

  const toggleApart = () => {
    setAnnounce(exploded ? HERO.live.together : HERO.live.apart);
    setExploded(!exploded);
  };

  const onError = useCallback((error: unknown) => {
    console.warn('[RiserStage] 3D unavailable, keeping the stills.', error);
    document.documentElement.dataset.stage = 'still';
    setAllowed(false);
    setLive('poster');
  }, []);

  // Without the live model, "Take it apart" shows the exploded still of the same finish (instantly).
  const showExploded = exploded && live !== 'ready';
  const stillId = showExploded ? explodedId(finish) : posterId(finish);
  const still = stills[stillId];
  const alt = showExploded ? explodedAlt(finish) : posterAlt(finish);

  return (
    <div
      ref={(el) => {
        stage.current = el;
        rig.current.stage = el;
      }}
      className="stage"
      role="region"
      aria-label={live === 'ready' ? HERO.stageLabel : alt}
      data-live={live}
      data-apart={exploded ? '' : undefined}
      data-holding={holding ? '' : undefined}
      style={overlayVars(overlay) as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div className="stage__box">
        <div className="stage__square">
          {still && <Picture set={still} alt={alt} sizes={STAGE_SIZES} priority className="stage__still" />}
        </div>
      </div>
      {live !== 'poster' && (
        <WebGLBoundary onError={onError}>
          <Suspense fallback={null}>
            <RiserCanvas rig={rig} />
          </Suspense>
        </WebGLBoundary>
      )}
      <div className="overlay" aria-hidden="true">
        <div className="dim">
          <span className="dim__label">{HERO.height}</span>
        </div>
        <div className="ticks">
          <p className="readout" ref={(el) => { rig.current.readout = el; }}>{readout(0)}</p>
          {overlay.ticks.map((t) => (
            <span key={t.ml} className="tick" data-tick={t.ml} style={{ '--x': `var(--tick-${t.ml}-x)`, '--y': `var(--tick-${t.ml}-y)` } as CSSProperties}>
              <span className="tick__label">{t.ml} ml</span>
            </span>
          ))}
        </div>
        <div className="part-labels">
          {PART_LABELS.map((name, i) => (
            <span key={name} className="part-label" data-part-label={name} style={{ '--x': `var(--part-${i}-x)`, '--y': `var(--part-${i}-y)`, '--o': `var(--part-${i}-o, 1)` } as CSSProperties}>
              <span className="part-label__text">{PARTS.names[i].n} {PARTS.names[i].name}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="stage__controls" inert={!holding}>
        {allowed && (
          <div className="turn">
            <button type="button" className="icon-button" onClick={() => turnTo(rig.current.angle - TURN_STEP)} onKeyDown={onTurnKey}>
              <TurnIcon dir="left" />
              <span className="visually-hidden">{HERO.controls.left}</span>
            </button>
            <span className="turn__angle" ref={angleText}>{angleReadout(0)}</span>
            <button type="button" className="icon-button" onClick={() => turnTo(rig.current.angle + TURN_STEP)} onKeyDown={onTurnKey}>
              <TurnIcon dir="right" />
              <span className="visually-hidden">{HERO.controls.right}</span>
            </button>
          </div>
        )}
        {allowed && <p className="stage__hint">{HERO.controls.hint}</p>}
        <button type="button" className="toggle" aria-pressed={exploded} onClick={toggleApart}>
          {exploded ? HERO.controls.together : HERO.controls.apart}
        </button>
      </div>
      <p className="visually-hidden" aria-live="polite">{announce}</p>
      <p className="visually-hidden" aria-live="polite" ref={(el) => { rig.current.readoutLive = el; }} />
    </div>
  );
}

/** A line icon: an arc with an arrowhead, 20 px, in currentColor. Left = counter-clockwise. */
function TurnIcon({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg className={dir === 'left' ? 'icon icon--flip' : 'icon'} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M15.5 12.5a6 6 0 1 1-1.8-6.9" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14.6 2.6v3.8h-3.8" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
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

/** R3F re-throws renderer and loader errors (no WebGL, lost context, bad model) out of <Canvas>. */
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
