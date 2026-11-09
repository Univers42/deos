'use client';
// RiserCanvas.tsx — the live model and the scroll film (recipe .design-engineering/recipes/three-hero, adapted:
// INTERACTIONS.md § The scroll film). One canvas fills the stage; the camera is a pure function of the
// chapters' scroll progress (src/lib/film.ts), damped toward it in the render loop, and frames the object with
// camera.setViewOffset so it sits opposite the text. Rendering is on demand: frames only while a value settles.
// Loaded with next/dynamic (ssr: false); the default export is what next/dynamic expects.
import { Suspense, useEffect, useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, useGLTF } from '@react-three/drei';
import { Box3, Color, MathUtils, Mesh, NeutralToneMapping, SRGBColorSpace, Vector3, type Group, type Material, type Object3D, type PerspectiveCamera } from 'three';
import { fitDistance } from '@/lib/camera';
import type { Vec3 } from '@/lib/camera';
import { parseDuration, parseEase } from '@/lib/ease';
import { besideText, film, smootherstep, keyframes, LIFT_M, LIFT_ORDER, type FilmModel, type Pose, type Progress, type View } from '@/lib/film';
import { CAMERA, GRADUATIONS, MODEL, readout, RISE_MAX_ML } from '@/lib/model';
import { STAGE_ZOOM } from '@/lib/stage';
import type { Finish } from '@/content/finishes';
import type { Rig } from './rig';

const MODEL_URL = '/models/riser.glb';
const HDRI_URL = '/hdri/riser-studio-1k.hdr';

/** A colour token as a three.js Color. Color.setStyle parses only hex, rgb() and hsl() (three 0.187
 *  src/math/Color.js:313,348), and the tokens are oklch(): let a 2D canvas convert it to sRGB bytes. */
function tokenColor(name: string): Color {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('2D canvas unavailable');
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return new Color().setRGB(r / 255, g / 255, b / 255, SRGBColorSpace);
}
const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

export type RiserCanvasProps = { rig: RefObject<Rig> };

export default function RiserCanvas({ rig }: RiserCanvasProps) {
  const page = useMemo(() => tokenColor('--color-surface-page'), []);
  return (
    <Canvas
      className="stage__canvas"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0 }}
      frameloop="demand" // a frame only while something settles (recipe measurement: 0 draw calls idle)
      dpr={[1, 1.5]} // transmission is a second pass: the recipe's tuning for heavy materials
      gl={{ toneMapping: NeutralToneMapping, antialias: true }} // = Blender's "Khronos PBR Neutral" on the stills
      camera={{ fov: CAMERA.fov_deg_vertical, near: 0.01, far: 10, position: [0, CAMERA.target_y_m, 0.55] }}
      onCreated={({ gl, camera }) => {
        // R3F leaves a camera flagged manual alone on resize (events-e51d7528.esm.js:564): Film sets the aspect
        // and the view offset itself.
        (camera as PerspectiveCamera & { manual?: boolean }).manual = true;
        // three 0.187 src/renderers/WebGLRenderer.js:298, used for the transmission target at :2057
        if (matchMedia('(pointer: coarse)').matches) gl.transmissionResolutionScale = 0.75;
      }}
    >
      {/* Opaque page colour, not a transparent canvas: the transmission pass renders scene.background behind
          the glass, so the glass shows the page (TECHNICAL_SPEC.md § The viewer). A Color background is a clear
          colour and is not tone-mapped, so the canvas edge is invisible. */}
      <primitive attach="background" object={page} />
      {/* Without this boundary R3F re-throws the suspension into the page (recipe README § Anatomy 4). */}
      <Suspense fallback={null}>
        <Environment files={HDRI_URL} />
        <Film rig={rig} />
        {/* Matches the stills' contact-shadow pass (compose.py --shadow-opacity 0.6). */}
        <ContactShadows position={[0, 0.0005, 0]} scale={0.4} blur={2.4} far={0.2} opacity={0.6} />
      </Suspense>
    </Canvas>
  );
}

type Layout = {
  view: View;
  /** The hero square in canvas px (left, top): every overlay is written as a fraction of it. */
  sqLeft: number;
  sqTop: number;
  desktop: boolean;
  hero: { ox: number; oy: number };
};

type Damped = Pose & { coffee: number; lifts: number[] };

const PART_NODES = ['lid', 'upper', 'seal_plate', 'basket', 'boiler'] as const;

function Film({ rig }: RiserCanvasProps) {
  // drei core/Gltf.js:9 defaults useDraco to true with a gstatic.com decoder; the file is not Draco-compressed.
  const { scene } = useGLTF(MODEL_URL, false);
  const turn = useRef<Group>(null);
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const size = useThree((s) => s.size);
  const invalidate = useThree((s) => s.invalidate);

  const model = useMemo(() => {
    const get = (name: string): Object3D => {
      const o = scene.getObjectByName(name);
      if (!o) throw new Error(`riser.glb has no node "${name}"`);
      return o;
    };
    scene.updateMatrixWorld(true);
    const parts = LIFT_ORDER.map((name, i) => ({ obj: get(name), rest: get(name).position.y, lift: LIFT_M[i] }));
    const coffee = get('coffee');
    coffee.visible = false;
    coffee.scale.y = 1e-4;
    const centre = (o: Object3D) => new Box3().setFromObject(o).getCenter(new Vector3());
    const ticks = GRADUATIONS.map((g) => ({ ml: g.ml, local: centre(get(`tick_${g.ml}`)) }));
    // part labels hang off each part's right edge, at its middle height
    const partBoxes = PART_NODES.map((n) => {
      const obj = n === 'upper' ? get('glass') : get(n); // the upper's label points at the glass, not the handle
      const b = new Box3().setFromObject(obj);
      return { name: n, y: (b.min.y + b.max.y) / 2, r: Math.max(-b.min.x, b.max.x, -b.min.z, b.max.z) };
    });
    // the object for the text-column check: every third vertex in world space (bound corners overstate a lathed
    // part by up to √2 off-axis), tagged with its moving part; the glass's own points frame the printed lines
    const hull: Array<{ part: number; p: Vec3 }> = [];
    const glassPts: Vec3[] = [];
    const v = new Vector3();
    scene.traverse((o) => {
      if (!(o instanceof Mesh) || o.name === 'coffee') return;
      let part = -1;
      for (let a: Object3D | null = o; a && part < 0; a = a.parent) part = LIFT_ORDER.indexOf(a.name as (typeof LIFT_ORDER)[number]);
      const pos = o.geometry.getAttribute('position');
      for (let i = 0; i < pos.count; i += 3) {
        v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); // three 0.187 src/math/Vector3.js:1203, :450
        hull.push({ part, p: [v.x, v.y, v.z] });
        if (o.name === 'glass') glassPts.push([v.x, v.y, v.z]);
      }
    });
    const glass = new Box3().setFromObject(get('glass'));
    const handle = centre(get('handle_wood'));
    const ferrule = centre(get('ferrule'));
    const fm: FilmModel = { glassTopY: glass.max.y, handleY: handle.y, handleAzDeg: MathUtils.radToDeg(Math.atan2(handle.x, handle.z)) };
    const materials = new Map<string, Material & { color: Color; roughness: number }>();
    scene.traverse((o) => {
      const m = (o as Object3D & { material?: Material }).material;
      if (m && 'color' in m) materials.set(m.name, m as Material & { color: Color; roughness: number });
    });
    return { parts, coffee, ticks, partBoxes, hull, glassPts, handlePts: [handle, ferrule].map((c): Vec3 => [c.x, c.y, c.z]), fm, materials };
  }, [scene]);

  const ease = useMemo(() => ({ explode: parseEase(token('--ease-out-expo')), base: parseEase(token('--ease-out')) }), []);
  const dur = useMemo(() => ({ explode: parseDuration(token('--duration-explode')), base: parseDuration(token('--duration-base')) }), []);
  const progress = useRef<Progress>({ hero: 0, steps: 0, track: 0, parts: 0, glass: 0, handle: 0 });
  const layout = useRef<Layout | null>(null);
  const keys = useRef<ReturnType<typeof keyframes> | null>(null);
  const damped = useRef<Damped | null>(null);
  const toggle = useRef({ from: 0, to: 0, t0: 0, value: 0 });
  const finish = useRef<{ key: string; t0: number; from: Map<string, Color>; fromRough: Map<string, number> }>({ key: '', t0: 0, from: new Map(), fromRough: new Map() });
  const shown = useRef({ readout: '', idle: 0, passed: new Map<number, boolean>(), active: -2, hidden: new Map<string, boolean>(), hero: -1 });
  const scratch = useMemo(() => ({ v: new Vector3(), right: new Vector3() }), []);

  // Layout: the hero square and the text columns, measured from the DOM whenever the stage resizes.
  useEffect(() => {
    const stage = rig.current.stage;
    const square = stage?.querySelector<HTMLElement>('.stage__square');
    if (!stage || !square || !size.width || !size.height) return;
    const c = stage.getBoundingClientRect();
    const q = square.getBoundingClientRect();
    const desktop = matchMedia('(min-width: 1024px)').matches && document.querySelector('.film.is-film') !== null;
    // inner edge of a chapter's text column, canvas px
    const column = (chapter: string, side: 'left' | 'right', margin: number) => {
      const r = document.querySelector(`[data-film-text="${chapter}"]`)?.getBoundingClientRect();
      return r ? { side, edge: (side === 'right' ? r.left : r.right) - c.left, gap: 24, margin } : null;
    };
    const view: View = { w: size.width, h: size.height, side: q.height };
    const l: Layout = {
      view,
      sqLeft: q.left - c.left,
      sqTop: q.top - c.top,
      desktop,
      hero: { ox: (q.left - c.left + q.width / 2) / size.width, oy: (q.top - c.top + q.height / 2) / size.height },
    };
    layout.current = l;
    const k = keyframes(model.fm, desktop ? 'desktop' : 'phone', l.hero);

    // What each keyframe must keep clear (film.ts besideText): the chapter's words on desktop (checklist #13),
    // and on every layout the overlays' own room inside the stage: the line labels left of the glass, the
    // readout right of it, the part labels right of each part.
    const pts = (exploded: boolean): Vec3[] => model.hull.map(({ part, p }) => [p[0], p[1] + (exploded && part >= 0 ? LIFT_M[part] : 0), p[2]]);
    const rest = pts(false);
    const target = (p: Pose): Vec3[] => [[0, p.targetY, 0]];
    const widest = (sel: string) => Math.max(0, ...[...stage.querySelectorAll(sel)].map((el) => el.getBoundingClientRect().width));
    // --spacing-margin is a clamp(): let the browser resolve it
    const probe = stage.appendChild(document.createElement('div'));
    probe.style.inlineSize = 'var(--spacing-margin)';
    const m = probe.getBoundingClientRect().width;
    probe.remove();
    const ro = stage.querySelector<HTMLElement>('.readout');
    let readoutW = 0;
    if (ro) {
      const was = ro.textContent;
      ro.textContent = readout(RISE_MAX_ML); // the widest it gets
      readoutW = ro.getBoundingClientRect().width;
      ro.textContent = was;
    }
    const labelRoom = widest('.tick__label') + 24 + 8; // left of the glass silhouette (the label column is 24 px off it)
    const readoutRoom = readoutW + 24; // right of it
    const partRoom = widest('.part-label__text') + 48; // leader --spacing-xl, two --spacing-xs gaps
    // where each part's label hangs: its right edge as seen from azimuth `az` (the camera's right is (cos, 0, −sin))
    const anchors = (az: number): Vec3[] => {
      const a = MathUtils.degToRad(az);
      return model.partBoxes.map((b, i) => [Math.cos(a) * b.r, b.y + (i < 4 ? LIFT_M[i] : 0), -Math.sin(a) * b.r]);
    };
    const rightEdge = (edge: number, margin: number) => ({ side: 'right' as const, edge, gap: 0, margin });

    if (!desktop) {
      // phone and tablet: the object stays in the stage box above the text, centred in its height
      const oy = (q.top - c.top + q.height / 2) / size.height;
      for (const key of ['K1', 'K2', 'K3', 'K4'] as const) k[key] = { ...k[key], oy };
      // the readout stays over the line labels here (globals.css), so the left room is the wider of the two
      k.K1 = besideText(k.K1, view, model.glassPts, model.glassPts, rightEdge(view.w - m, m + Math.max(labelRoom, readoutRoom + 8)));
      k.K2 = besideText(k.K2, view, anchors(k.K2.az), pts(true), rightEdge(view.w - m - partRoom, m));
      k.K4 = besideText(k.K4, view, rest, model.handlePts, rightEdge(view.w - m, m));
    } else {
      const rise = column('rise', 'right', m + labelRoom);
      k.K1 = besideText(k.K1, view, rest, model.glassPts, rise);
      if (rise) k.K1 = besideText(k.K1, view, model.glassPts, model.glassPts, rightEdge(rise.edge - rise.gap - readoutRoom, m + labelRoom));
      const parts = column('parts', 'left', 2 * m);
      k.K2 = besideText(k.K2, view, pts(true), target(k.K2), parts);
      k.K2 = besideText(k.K2, view, anchors(k.K2.az), pts(true), rightEdge(view.w - m - partRoom, parts ? parts.edge + parts.gap : m));
      k.K3 = besideText(k.K3, view, rest, target(k.K3), column('glass', 'left', 2 * m));
      k.K4 = besideText(k.K4, view, rest, model.handlePts, column('handle', 'right', 2 * m));
    }
    keys.current = k;
    invalidate();
  }, [rig, size.width, size.height, model, invalidate]);

  // Scroll → each chapter's progress. Passive; a frame is requested only when a value moves.
  useEffect(() => {
    const $ = (sel: string) => document.querySelector<HTMLElement>(sel);
    const root = $('[data-film-root]');
    const rise = $('#rise');
    const steps = [...document.querySelectorAll<HTMLElement>('[data-film-step]')];
    const track = $('#rise-track');
    const sticky = track?.querySelector<HTMLElement>('[data-rise-sticky]') ?? null;
    const parts = $('[data-film="parts"]');
    const glass = $('[data-film="glass"]');
    const handle = $('[data-film="handle"]');
    let header = 0;
    let stickyTop = 0;
    const measure = () => {
      header = parseFloat(token('--size-header')) || 0;
      stickyTop = sticky ? parseFloat(getComputedStyle(sticky).top) || 0 : 0;
    };
    const through = (top: number, height: number, line: number) => (height > 0 ? (line - top) / height : 0);
    const read = () => {
      const line = header + (innerHeight - header) / 2; // the middle of the stage
      const p: Progress = { hero: 0, steps: 0, track: 0, parts: 0, glass: 0, handle: 0 };
      if (root && rise) {
        const r = root.getBoundingClientRect();
        p.hero = through(r.top, rise.getBoundingClientRect().top - r.top, header);
      }
      if (steps.length) {
        const a = steps[0].getBoundingClientRect();
        const b = steps[steps.length - 1].getBoundingClientRect();
        p.steps = through(a.top, b.bottom - a.top, line);
      }
      if (track) {
        const r = track.getBoundingClientRect();
        p.track = through(r.top, r.height - (sticky?.offsetHeight ?? 0), stickyTop);
      }
      for (const [key, el] of [['parts', parts], ['glass', glass], ['handle', handle]] as const) {
        if (el) {
          const r = el.getBoundingClientRect();
          p[key] = through(r.top, r.height, line);
        }
      }
      const cur = progress.current;
      (Object.keys(p) as Array<keyof Progress>).forEach((k) => (p[k] = Math.min(1, Math.max(0, p[k]))));
      if ((Object.keys(p) as Array<keyof Progress>).some((k) => p[k] !== cur[k])) {
        progress.current = p;
        invalidate();
      }
    };
    const onResize = () => {
      measure();
      read();
    };
    measure();
    read();
    addEventListener('scroll', read, { passive: true });
    addEventListener('resize', onResize);
    return () => {
      removeEventListener('scroll', read);
      removeEventListener('resize', onResize);
    };
  }, [invalidate]);

  // Hand the stage its invalidate, and say "ready" after the frame that draws the model.
  useEffect(() => {
    const r = rig.current;
    r.invalidate = invalidate;
    invalidate();
    const id = requestAnimationFrame(() => r.onReady());
    return () => {
      cancelAnimationFrame(id);
      r.invalidate = () => {};
    };
  }, [rig, invalidate]);

  useFrame((_, rawDelta) => {
    const r = rig.current;
    const g = turn.current;
    const l = layout.current;
    const k = keys.current;
    if (!g || !l || !k) return;
    const now = performance.now() / 1000;
    // On demand, delta spans the idle time: cap it (recipe failure modes; not lower than 0.1 s).
    const dt = Math.min(rawDelta, 0.1);
    let moving = false;
    const settle = (cur: number, target: number, lambda: number, eps: number) => {
      const v = MathUtils.damp(cur, target, lambda, dt);
      if (Math.abs(v - target) > eps) {
        moving = true;
        return v;
      }
      return target;
    };

    const f = film(progress.current, k);
    if (f.hero !== shown.current.hero) {
      shown.current.hero = f.hero;
      r.onHero(f.hero >= 1); // chapter 01's controls work only while the hero holds
    }

    // Take it apart (chapter 01 only): --duration-explode on --ease-out-expo, from wherever it is.
    const tw = toggle.current;
    const toggleTarget = r.exploded ? 1 : 0;
    if (toggleTarget !== tw.to) Object.assign(tw, { from: tw.value, to: toggleTarget, t0: now });
    if (tw.value !== tw.to) {
      const t = dur.explode > 0 ? (now - tw.t0) / dur.explode : 1;
      tw.value = t >= 1 ? tw.to : tw.from + (tw.to - tw.from) * ease.explode(t);
      moving = true;
    }

    // The film's target, with chapter 01's toggle easing the hero framing to the exploded one.
    const target: Pose = { ...f.pose };
    if (tw.value > 0) {
      target.targetY = MathUtils.lerp(target.targetY, CAMERA.exploded_target_y_m, tw.value * f.hero);
      target.radius = MathUtils.lerp(target.radius, CAMERA.exploded_radius_m, tw.value * f.hero);
    }
    const d = (damped.current ??= { ...target, coffee: f.coffee, lifts: [...f.lifts] }); // loaded mid-page: start there
    d.az = settle(d.az, target.az, 5, 1e-4);
    d.el = settle(d.el, target.el, 5, 1e-4);
    d.radius = settle(d.radius, target.radius, 5, 1e-6);
    d.targetY = settle(d.targetY, target.targetY, 5, 1e-6);
    d.ox = settle(d.ox, target.ox, 5, 1e-4);
    d.oy = settle(d.oy, target.oy, 5, 1e-4);
    d.coffee = settle(d.coffee, f.coffee, 9, 0.05);
    for (let i = 0; i < 4; i++) d.lifts[i] = settle(d.lifts[i], f.lifts[i], 6, 1e-4);

    // Parts: the film's lift or the toggle's, whichever is higher.
    model.parts.forEach((p, i) => (p.obj.position.y = p.rest + p.lift * Math.max(d.lifts[i], tw.value)));

    // Drag / buttons turn the model (chapter 01), damped (λ 7).
    const angle = MathUtils.degToRad(r.angle);
    g.rotation.y = settle(g.rotation.y, angle, 7, 1e-3);

    // Coffee: coffee.scale.y = V / 150 (origin on the chamber floor), hidden when empty.
    model.coffee.scale.y = Math.max(d.coffee / RISE_MAX_ML, 1e-4);
    model.coffee.visible = d.coffee > 0.5;
    const text = readout(d.coffee);
    if (text !== shown.current.readout) {
      shown.current.readout = text;
      if (r.readout) r.readout.textContent = text;
      clearTimeout(shown.current.idle); // the live region hears the value once scrolling has stopped 300 ms
      shown.current.idle = window.setTimeout(() => {
        if (r.readoutLive) r.readoutLive.textContent = text;
      }, 300);
    }

    // Finish: material values interpolate over --duration-base (riser.model.json `materials`).
    const fin = finish.current;
    const key = `${r.finish.body}-${r.finish.wood}`;
    if (key !== fin.key) {
      const first = fin.key === '';
      fin.key = key;
      fin.t0 = first ? now - dur.base : now; // the first finish applies at once
      fin.from = new Map([...model.materials].map(([n, m]) => [n, m.color.clone()]));
      fin.fromRough = new Map([...model.materials].map(([n, m]) => [n, m.roughness]));
    }
    if (fin.from.size) {
      const ft = dur.base > 0 ? Math.min(1, (now - fin.t0) / dur.base) : 1;
      applyFinish(model.materials, r.finish, fin.from, fin.fromRough, ease.base(ft));
      if (ft < 1) moving = true;
      else fin.from.clear();
    }

    // Camera: the pose's square frame (side × side, the hero square) placed on the canvas with a view offset.
    const v = l.view;
    const dist = fitDistance(d.radius, CAMERA.fov_deg_vertical, 1, CAMERA.fill_short_side);
    const az = MathUtils.degToRad(d.az);
    const el = MathUtils.degToRad(d.el);
    camera.position.set(dist * Math.cos(el) * Math.sin(az), d.targetY + dist * Math.sin(el), dist * Math.cos(el) * Math.cos(az));
    camera.lookAt(0, d.targetY, 0);
    camera.zoom = STAGE_ZOOM;
    camera.setViewOffset(v.side, v.side, v.side / 2 - d.ox * v.w, v.side / 2 - d.oy * v.h, v.w, v.h);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    g.updateMatrixWorld();

    // Overlays: projected through this camera, written as fractions of the hero square (no React state).
    const stage = r.stage;
    if (stage) {
      const css = stage.style;
      const toSq = (p: Vector3): [number, number, boolean] => {
        const n = p.project(camera);
        const x = ((n.x + 1) / 2) * v.w;
        const y = ((1 - n.y) / 2) * v.h;
        return [(x - l.sqLeft) / v.side, (y - l.sqTop) / v.side, x >= 0 && x <= v.w && y >= 0 && y <= v.h && n.z < 1];
      };
      const hide = (sel: string, hidden: boolean) => {
        if (shown.current.hidden.get(sel) === hidden) return;
        shown.current.hidden.set(sel, hidden);
        stage.querySelector(sel)?.toggleAttribute('data-hidden', hidden);
      };
      scratch.right.setFromMatrixColumn(camera.matrixWorld, 0); // the camera's right, in world space

      // the dimension line (chapter 01, at K0 only)
      const [, top] = toSq(scratch.v.set(0, MODEL.measurements.height_mm / 1000, 0));
      const [, base] = toSq(scratch.v.set(0, 0, MODEL.measurements.body_diameter_mm / 2000));
      css.setProperty('--dim-top', top.toFixed(4));
      css.setProperty('--dim-base', base.toFixed(4));
      css.setProperty('--dim-o', (f.dimension * (1 - tw.value)).toFixed(3));

      // the printed lines (chapter 02): leader from the label column, left of the glass silhouette; the readout
      // on the right of the silhouette, 24 px off it
      let labelX = Infinity;
      let readoutX = -Infinity;
      const glassR = MODEL.measurements.glass_outer_diameter_mm / 2000;
      for (const t of model.ticks) {
        const world = scratch.v.copy(t.local).applyMatrix4(g.matrixWorld);
        const facing = world.x * (camera.position.x - world.x) + world.z * (camera.position.z - world.z) > 0;
        const [x, y, inFrame] = toSq(world);
        css.setProperty(`--tick-${t.ml}-x`, x.toFixed(4));
        css.setProperty(`--tick-${t.ml}-y`, y.toFixed(4));
        hide(`[data-tick="${t.ml}"]`, !facing || !inFrame);
        const [sx] = toSq(scratch.v.set(-scratch.right.x * glassR, t.local.y, -scratch.right.z * glassR));
        labelX = Math.min(labelX, sx);
        const [rx] = toSq(scratch.v.set(scratch.right.x * glassR, t.local.y, scratch.right.z * glassR));
        readoutX = Math.max(readoutX, rx);
        const passed = d.coffee >= t.ml - 0.5;
        if (shown.current.passed.get(t.ml) !== passed) {
          shown.current.passed.set(t.ml, passed);
          stage.querySelector(`[data-tick="${t.ml}"]`)?.toggleAttribute('data-passed', passed);
        }
      }
      css.setProperty('--tick-label-x', (labelX - 24 / v.side).toFixed(4));
      css.setProperty('--readout-x', (readoutX + 24 / v.side).toFixed(4));
      css.setProperty('--ticks-o', f.ticks.toFixed(3));

      // the five parts (chapter 03): a label off each part's right edge
      PART_NODES.forEach((name, i) => {
        const b = model.partBoxes[i];
        const lift = i < 4 ? model.parts[i].lift * Math.max(d.lifts[i], tw.value) : 0;
        const [x, y, inFrame] = toSq(scratch.v.set(scratch.right.x * b.r, b.y + lift, scratch.right.z * b.r));
        css.setProperty(`--part-${i}-x`, x.toFixed(4));
        css.setProperty(`--part-${i}-y`, y.toFixed(4));
        // a moving part's label shows once it has lifted clear of the stack below (no two labels on one line)
        css.setProperty(`--part-${i}-o`, (i < 4 && f.partLabels > 0 ? smootherstep((Math.max(d.lifts[i], tw.value) - 0.3) / 0.4) : 1).toFixed(3));
        hide(`[data-part-label="${name}"]`, !inFrame);
      });
      css.setProperty('--parts-o', f.partLabels.toFixed(3));
      // the list row whose part is moving, or the last to arrive
      let active = -1;
      d.lifts.forEach((x, i) => {
        if (x > 0.01) active = i;
      });
      if (f.partLabels > 0 && active === 3 && d.lifts[3] > 0.99) active = 4; // stack complete: the boiler row
      if (f.partLabels <= 0) active = -1;
      if (active !== shown.current.active) {
        shown.current.active = active;
        document.querySelectorAll('[data-part-row]').forEach((row, i) => row.toggleAttribute('data-active', i === active));
      }
    }

    if (moving) invalidate();
  });

  return (
    <group ref={turn}>
      <primitive object={scene} />
    </group>
  );
}

function applyFinish(
  materials: Map<string, Material & { color: Color; roughness: number }>,
  f: Finish,
  from: Map<string, Color>,
  fromRough: Map<string, number>,
  t: number,
) {
  const steel = MODEL.materials['steel_satin / steel_polished'][f.body];
  const wood = MODEL.materials.wood[f.wood].baseColorFactor_linear;
  const targets: Array<[string, readonly number[], number | undefined]> = [
    ['steel_satin', steel.baseColor_linear, steel.roughness],
    ['steel_polished', steel.polished_baseColor_linear, steel.polished_roughness],
    ['wood', wood, undefined], // the grain texture multiplies this factor (glTF baseColorFactor)
  ];
  for (const [name, rgb, rough] of targets) {
    const m = materials.get(name);
    if (!m) continue;
    const c0 = from.get(name) ?? m.color;
    // manifest values are linear: setRGB's default colour space is the linear working space
    // (three 0.187 src/math/Color.js:227)
    m.color.setRGB(MathUtils.lerp(c0.r, rgb[0], t), MathUtils.lerp(c0.g, rgb[1], t), MathUtils.lerp(c0.b, rgb[2], t));
    if (rough !== undefined) m.roughness = MathUtils.lerp(fromRough.get(name) ?? m.roughness, rough, t);
  }
}
