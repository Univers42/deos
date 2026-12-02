// ASAP homepage concept: the journey. The page opens on an eye; scrolling flies the visitor through its pupil into the
// space behind it, where a cloud of small actions folds into the ASAP mark, a line of light picks up the tools a company
// already runs, passes the real screens of the product and the measured runs, and ends in the mark.
// React Three Fiber for the scene, GLSL for the iris, the cloud and the light, Blender for the solid parts (asap.glb).
// The copy is ordinary HTML in the page. Without WebGL, or when reduced motion is asked for, this file does nothing
// and the page shows the same chapters as still sections.
import { Component, Suspense, useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { S, Q, BASE, CH, setLayout } from './state.js';
import { Rig } from './Rig.jsx';
import { Lids, Warp, Nebula } from './Fx.jsx';
import { Eye } from './Eye.jsx';
import { Cloud } from './Cloud.jsx';
import { Line, Tools } from './Line.jsx';
import { Screens, Runs, Mark } from './Ends.jsx';

const root = document.documentElement, el = document.querySelector('.journey'), mount = document.getElementById('journey-gl');
const calm = document.documentElement.classList.contains('still');   // "Pause animations" or the system reduced-motion setting (set in <head>)
// Which renderer will draw this: null when there is no WebGL 2. A software renderer (no graphics card behind it)
// gets a picture it can afford from the first frame instead of finding that out the slow way.
const renderer = () => {
  try {
    const g = document.createElement('canvas').getContext('webgl2'); if (!g) return null;
    const e = g.getExtension('WEBGL_debug_renderer_info'), r = String((e && g.getParameter(e.UNMASKED_RENDERER_WEBGL)) || g.getParameter(g.RENDERER) || '');
    const l = g.getExtension('WEBGL_lose_context'); if (l) l.loseContext();
    return r;
  } catch { return null; }
};
const off = () => root.classList.remove('jr', 'in-journey');

class Guard extends Component {
  state = { dead: false };
  static getDerivedStateFromError() { return { dead: true }; }
  componentDidCatch(e) { console.warn('journey:', e); off(); }
  render() { return this.state.dead ? null : this.props.children; }
}

function Solid() {
  const gltf = useLoader(GLTFLoader, BASE + 'asap.glb');
  const parts = useMemo(() => { const o = {}; gltf.scene.traverse(m => { if (m.isMesh) { o[m.name] = m.geometry; if (m.name === 'NodeL') o.nl = m.position.clone(); if (m.name === 'NodeR') o.nr = m.position.clone(); } }); return o; }, [gltf]);
  useEffect(() => { S.warm && S.warm(); }, []);
  return (<><Tools keyGeo={parts.Key} /><Mark parts={parts} /></>);
}

function App() {
  const [mobile, setMobile] = useState(S.mobile), [loop, setLoop] = useState('always');
  useEffect(() => {
    const size = () => {
      const m = innerWidth < 760, was = S.mobile; setLayout(m); if (m !== was) setMobile(m);
      S.metric.top = el.getBoundingClientRect().top + scrollY; S.metric.run = Math.max(1, el.offsetHeight - S.pin.offsetHeight);
      const r = S.pin.getBoundingClientRect(); S.metric.w = r.width; S.metric.h = r.height;
    };
    size(); addEventListener('load', size);
    const move = e => { S.px = (e.clientX / S.metric.w) * 2 - 1; S.py = -((e.clientY / S.metric.h) * 2 - 1); };
    const down = () => { S.flash = 1; };
    addEventListener('resize', size); addEventListener('pointermove', move, { passive: true }); addEventListener('pointerdown', down, { passive: true });
    // draw only while some of the journey is on screen; the corner guide sleeps while the journey fills most of it
    let seen = true; const run = () => setLoop(seen && !document.hidden ? 'always' : 'never');
    const io = new IntersectionObserver(([en]) => { seen = en.isIntersecting; run(); }); io.observe(el);
    const io2 = new IntersectionObserver(([en]) => root.classList.toggle('in-journey', en.isIntersecting), { rootMargin: '-55% 0px 0px 0px' }); io2.observe(el);
    document.addEventListener('visibilitychange', run);
    return () => { removeEventListener('resize', size); removeEventListener('load', size); removeEventListener('pointermove', move); removeEventListener('pointerdown', down); io.disconnect(); io2.disconnect(); document.removeEventListener('visibilitychange', run); };
  }, []);
  return (
    <Canvas key={mobile ? 'm' : 'd'} frameloop={loop} dpr={S.scale} flat={false} resize={{ scroll: false, debounce: { scroll: 50, resize: 0 } }}
      gl={{ antialias: !S.soft, alpha: false, stencil: false, powerPreference: 'high-performance' }} camera={{ fov: mobile ? 52 : 40, near: 0.05, far: 400, position: [0, 0, 12] }}
      onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', off)}>
      <Rig />
      <directionalLight position={[-5, 7, 9]} intensity={2.4} />
      <pointLight position={[5, -2, 5]} intensity={40} color="#4a6bff" distance={30} />
      <pointLight position={[3, 3, -124]} intensity={60} color="#ffffff" distance={40} />
      <Nebula /><Warp /><Eye /><Cloud /><Line />
      <Suspense fallback={null}><Solid /></Suspense>
      <Suspense fallback={null}><Screens /></Suspense>
      <Runs /><Lids />
    </Canvas>
  );
}

const R = el && mount && !calm && !Q.has('static') ? renderer() : null;
if (R == null) off();
else {
  S.el = el; S.pin = el.querySelector('.j-pin'); setLayout(innerWidth < 760);
  S.soft = Q.has('soft') || /llvmpipe|swiftshader|softpipe|software|basic render/i.test(R); root.classList.toggle('soft', S.soft);
  // sharpness comes first: even a machine without a graphics card keeps at least 0.8 of a full-resolution picture
  S.cap0 = S.cap = S.soft ? 1 : Math.min(devicePixelRatio || 1, S.mobile ? 1.25 : 1.5); S.floor = S.soft ? 0.8 : 0.75;
  S.scale = S.cap; S.bloom = !S.soft;
  // for checking: ?q=low|mid|high or ?s=0.5 pin the quality, ?p=0.4 pins the place, ?fps shows the frame time
  const fq = Q.get('q'); if (fq === 'low') { S.scale = 0.6; S.bloom = false; } else if (fq === 'mid') { S.scale = Math.min(1, S.cap); S.bloom = true; } else if (fq === 'high') { S.scale = S.cap; S.bloom = true; }
  if (Q.get('s')) S.scale = +Q.get('s'); S.pinQ = !!(fq || Q.get('s')); S.fix = Q.has('p') ? +Q.get('p') : null; window.asapJourney = S;
  root.classList.add('jr', 'in-journey');
  // the rail: one dot per chapter, each jumps to the middle of its chapter
  const mids = Object.values(CH).map(r => Math.min(1, Math.max(0, (Math.max(0, r[1]) + Math.min(1, r[2])) / 2)));
  document.querySelectorAll('.j-rail button').forEach((b, i) => b.addEventListener('click', () => {
    scrollTo({ top: S.metric.top + mids[i] * S.metric.run, behavior: 'smooth' });
  }));
  createRoot(mount).render(<Guard><App /></Guard>);
}
