'use client';
// ProductCanvas.tsx — DEOS recipe: the React Three Fiber scene behind ProductHero.tsx.
// ProductHero loads it with next/dynamic (ssr: false): three, R3F and drei are only downloaded when the hero
// is near the viewport and 3D is allowed. The default export is what next/dynamic expects.

import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Center, ContactShadows, Environment, useGLTF } from '@react-three/drei';
import { Box3, MathUtils, NeutralToneMapping, Vector3, type Group, type PerspectiveCamera, type Sphere } from 'three';

const FIT = 1.6; // the model's largest side, in scene units, whatever the file's own scale

export type ProductCanvasProps = {
  /** The tall section whose scroll track turns the product. */
  track: RefObject<HTMLElement | null>;
  /** Self-hosted .glb/.gltf. */
  model: string;
  /** Self-hosted equirectangular .hdr/.exr. drei's `preset` names download from a CDN: never use them. */
  hdri: string;
  /** Folder with the Draco decoder, only for Draco-compressed models. Omit it and no decoder is ever fetched. */
  draco?: string;
  /** Full turns over the track. */
  turns: number;
  /** Called once the model has been drawn: ProductHero crossfades from the poster. */
  onReady: () => void;
};

export default function ProductCanvas({ track, model, hdri, draco, turns, onReady }: ProductCanvasProps) {
  const [fit, setFit] = useState({ floor: 0, radius: 0 });
  const onCentered = useCallback(
    ({ height, boundingSphere }: { height: number; boundingSphere: Sphere }) => setFit({ floor: -height / 2, radius: boundingSphere.radius }),
    [],
  );

  return (
    <Canvas
      className="product-hero__canvas"
      aria-hidden="true"
      frameloop="demand" // a frame only when the scroll moves or the turn is still settling
      dpr={[1, 1.75]} // a 3× phone would pay 2.9× the fill rate for no visible gain
      camera={{ position: [0, 0.45, 4.4], fov: 30, near: 0.1, far: 40 }}
      gl={{ toneMapping: NeutralToneMapping }} // Khronos PBR Neutral: brand colours stay close to albedo
    >
      {/* Without this boundary, R3F re-throws the suspension into the page (react-three-fiber.esm.js Block). */}
      <Suspense fallback={null}>
        <Environment files={hdri} />
        <Turntable track={track} turns={turns}>
          <Center onCentered={onCentered}>
            <Model url={model} draco={draco} onReady={onReady} />
          </Center>
        </Turntable>
        <Framing radius={fit.radius} />
        <ContactShadows position={[0, fit.floor, 0]} scale={FIT * 3} blur={2.4} far={FIT} opacity={0.42} resolution={512} />
      </Suspense>
    </Canvas>
  );
}

/** Fits the bounding sphere into the SHORT side of the viewport. R3F's fov is vertical, so on a portrait phone a
 *  fixed camera distance crops the model left and right (seen in verification at 390×844). */
function Framing({ radius, fill = 0.78 }: { radius: number; fill?: number }) {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    if (!radius || !height) return;
    const tanV = Math.tan(MathUtils.degToRad(camera.fov / 2));
    const tanShort = Math.min(tanV, tanV * (width / height));
    camera.position.setLength(radius / Math.sin(Math.atan(tanShort * fill))); // keeps the camera's elevation
    camera.lookAt(0, 0, 0);
    invalidate();
  }, [camera, width, height, radius, fill, invalidate]);

  return null;
}

function Model({ url, draco, onReady }: { url: string; draco?: string; onReady: () => void }) {
  // drei defaults useDraco to true with a gstatic.com decoder path (core/Gltf.js); false keeps it offline.
  const { scene } = useGLTF(url, draco ?? false);
  const scale = useMemo(() => {
    const size = new Box3().setFromObject(scene).getSize(new Vector3());
    return FIT / Math.max(size.x, size.y, size.z, 1e-6);
  }, [scene]);
  const invalidate = useThree((s) => s.invalidate);
  const ready = useRef(onReady);
  ready.current = onReady;

  useEffect(() => {
    invalidate();
    const id = requestAnimationFrame(() => ready.current()); // after the frame that draws the model
    return () => cancelAnimationFrame(id);
  }, [scene, invalidate]);

  return <primitive object={scene} scale={scale} />;
}

/** Turns its children by scroll progress through `track`, damped, rendering only while something changes. */
function Turntable({ track, turns, children }: { track: RefObject<HTMLElement | null>; turns: number; children: ReactNode }) {
  const group = useRef<Group>(null);
  const target = useRef(0);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    const read = () => {
      const el = track.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - innerHeight;
      const p = span > 0 ? MathUtils.clamp(-r.top / span, 0, 1) : 0;
      const angle = p * turns * Math.PI * 2;
      if (angle !== target.current) {
        target.current = angle;
        invalidate();
      }
    };
    read();
    if (group.current) group.current.rotation.y = target.current; // loaded mid-page: start at the right angle
    addEventListener('scroll', read, { passive: true });
    addEventListener('resize', read);
    return () => {
      removeEventListener('scroll', read);
      removeEventListener('resize', read);
    };
  }, [track, turns, invalidate]);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    // On demand, delta spans the idle time since the last frame: cap it or the first step jumps. Not lower than
    // 0.1 s: a slow GPU (or software GL) would otherwise turn in slow motion and keep rendering for seconds.
    g.rotation.y = MathUtils.damp(g.rotation.y, target.current, 7, Math.min(delta, 0.1));
    if (Math.abs(target.current - g.rotation.y) > 1e-3) invalidate(); // 0.06°: below what anyone can see
    else g.rotation.y = target.current;
  });

  return <group ref={group}>{children}</group>;
}
