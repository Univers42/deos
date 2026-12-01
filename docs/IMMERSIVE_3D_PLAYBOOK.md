# Immersive 3D playbook

How to build a scroll-driven 3D opening for a site (the "fly through the eye" kind) inside DEOS, and keep it fast.
Everything here was worked out on the ASAP site (`sites/asap/design/concepts/site/`, source in
`sites/asap/design/concepts/journey-src/`). Use that as the reference implementation and copy from it.

## 1. The stack and why

| Part | Tool | Role |
|---|---|---|
| Scene | three.js r170 + React Three Fiber 9 (React 19) | The scene graph, one component per part of the story |
| Look | GLSL `ShaderMaterial` | Everything that glows, moves or is procedural: iris, eyelids, particles, lines, speed streaks |
| Solid shapes | Blender 4.5, exported as one `.glb` | The logo and any object that needs real bevels |
| Stills and film | Blender Cycles + ffmpeg | Posters, brand film, fallback pictures |
| Build | Vite 8, library mode | One ES module the static page loads |
| Checking | Playwright (Chromium and Firefox) | Screenshots at fixed places, frame time, cost per part |

The copy stays ordinary HTML over the canvas. The 3D never holds text a visitor has to read.

## 2. Project layout

```
concepts/site/index.html         the page; the journey is one <section class="journey">
concepts/site/journey.css        layout for both modes: running (html.jr) and still
concepts/site/journey/journey.js built bundle (committed, the page needs no build to be served)
concepts/site/journey/asap.glb   Blender export
concepts/site/journey/still-*.jpg  fallback pictures, captured from the scene itself
concepts/journey-src/            the R3F project (package.json, vite.config.js, src/)
assets/src/*.py                  Blender scripts
tools/immersive/                 Dockerfile and measuring scripts (repo root)
```

Build: `cd concepts/journey-src && npm install && npx vite build`.

### Vite: one module, three.js shared with the page

```js
export default defineConfig({
  esbuild: { jsx: 'automatic' },
  define: { 'process.env.NODE_ENV': '"production"' },
  build: { lib: { entry: 'src/main.jsx', formats: ['es'], fileName: () => 'journey.js' }, outDir: '../site/journey',
    emptyOutDir: false, copyPublicDir: false, target: 'es2022', rollupOptions: { external: ['three'] } },
});
```

`three` is external so every script on the page shares one copy through an import map:

```html
<script type="importmap">{"imports":{"three":"../motion/vendor/three.module.js"}}</script>
<script type="module" src="journey/journey.js"></script>
```

Add-ons (`three/examples/jsm/...`: GLTFLoader, EffectComposer, UnrealBloomPass, RoomEnvironment) are bundled.
Find assets next to the bundle with `import.meta.url`, never with absolute paths.

## 3. Blender to the browser

- One script per asset set, run headless in the tools image:
  `docker run --rm -v $PWD:/w asap-tools:1 blender -b -P /w/src/journey_assets.py -- /w/renders/journey/asap.glb`
- Build shapes from the brand's own SVG coordinates (curve, extrude, bevel), convert to mesh, apply transforms,
  `shade_smooth_by_angle`, then `export_scene.gltf(export_format='GLB', use_selection=True, export_apply=True,
  export_yup=True, export_materials='NONE')`. Materials are made in three.js so the look is tuned in one place.
- Name every mesh. The page picks geometries by name (`gltf.scene.traverse`).
- Long renders: `nice -n 19 blender -b -t 12 ...`. Without `nice` a render takes every core and any browser on the
  machine crawls. Render frames to PNG, skip frames that exist, encode only when the whole range is there.
  Never publish a partial clip.

## 4. How the journey is built

- A tall section (about 800vh) holds a sticky screen (`100svh`). Scroll position becomes one number `p` from 0 to 1.
- `p` is damped, then drives everything: camera keys (Catmull-Rom), chapter visibility, shader uniforms.
- Each chapter has a range `[in0, in1, out0, out1]`; `vis(range, p)` gives its opacity. HTML chapters and 3D parts read
  the same table, so copy and picture cannot drift apart.
- Shared mutable state lives in one plain object (`state.js`), not in React state. React renders once; `useFrame`
  does the rest. Nothing allocates per frame.
- Progressive enhancement, decided before first paint by an inline script in `<head>`: add `html.jr` only if WebGL 2
  exists, reduced motion is not asked for and `?static` is absent. Without `jr` the same chapters are normal stacked
  sections with still pictures. If WebGL is lost or a component throws, the error boundary removes `jr`.
- Debug switches in the URL: `?p=0.4` pins the place, `?s=0.5` or `?q=low|mid|high` pins quality, `?fps` shows the
  frame time, `?prof` measures the picture alone, `?soft` forces the software path, `?static` turns the journey off.

### GLSL notes that cost time to learn

- End every fragment shader with `#include <tonemapping_fragment>` and `#include <colorspace_fragment>`, so the picture
  is the same drawn straight to the screen and through the bloom pass.
- A see-through hole (the pupil) must `discard`, not write alpha 0: an alpha-0 pixel still writes depth and hides what
  is behind it.
- Patterns that go round a circle need noise that wraps (`pn(p, period)`), or there is a seam at the angle wrap.
- Points: cap `gl_PointSize` and move invisible points off screen (`gl_Position = vec4(2.)`). A point right in front of
  the camera is otherwise a huge, nearly transparent square that costs more than the rest of the scene.
- Shuffle particle attributes once, then `setDrawRange(0, n * density)` thins the cloud evenly.
- Bloom: `EffectComposer` on a half-float target, `UnrealBloomPass(strength 0.5, radius 0.75, threshold 1.0)`, then
  `OutputPass`. Only values above 1.0 glow, so brightness in materials decides what blooms.

## 5. Performance: the 20 ms rule

Budget: every frame under 20 ms. The rule is enforced in code, not hoped for.

1. **Know the renderer.** Read `UNMASKED_RENDERER_WEBGL` once. `llvmpipe`, `SwiftShader`, `softpipe` mean there is no
   graphics card behind the browser (old kernels, virtual machines, remote desktops). Check a machine with
   `ls /dev/dri` and `lsmod | grep -E "amdgpu|i915|nvidia"`: if both are empty, every pixel is drawn on the processor.
   Such machines get: no bloom, no multisampling, fewer points, no full-screen grain pass, no clearcoat, and
   `backdrop-filter` turned off site-wide (`html.soft`), because blur behind glass is the dearest thing to composite.
2. **Frame governor** (`Rig.jsx`). Average 20 frame intervals, drop the worst one. Above 18.5 ms: lower the drawing
   resolution by `sqrt(target/average)`, then drop bloom, then thin the particles. On pace for a while: try one step
   back up, and if it does not hold, return and stop trying for 20 s. Resolution has a floor (0.75 to 0.8 of CSS pixels):
   a soft picture was rejected in review, sharpness comes before frame rate.
3. **No stalls.** Build every shader program before the first reveal with `renderer.compileAsync(scene, camera)`,
   with the render target bound that will really be used (programs differ between screen and bloom target). Call it
   again when late assets mount. The eye stays shut until this is done.
4. **Touch the page only on change.** Chapter opacity and transform are written as inline styles when the rounded
   value changes; `visibility: hidden` for chapters at zero. Scroll metrics are cached on resize; no
   `getBoundingClientRect` per frame.
5. **Draw only what can be seen.** Each part sets `visible` from `p`. Stop the frame loop when the section leaves
   the screen (IntersectionObserver) and when the tab is hidden. Other WebGL canvases on the page sleep while the
   journey fills the screen.
6. **Measure, do not guess.** Scripts in `tools/immersive/`:
   - `frame-time.mjs <w> <h> "<query>"`: average and worst frame per chapter.
   - `profile-parts.mjs <chromium|firefox> <scale> p1,p2,...`: time of the picture alone, and the cost of each named
     part (hides one at a time through layers). Needs `?prof`, which forces a 1-pixel `readPixels` after each frame;
     `gl.finish()` does not wait in Chromium.
   - `page-baseline.mjs`: frame time of the page with and without its canvases.
   - `stills.mjs <dir>`: fallback pictures from the scene.
   Headless Chromium needs `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`.
   Run the two browsers as separate commands. Headless numbers are for a software renderer; Chromium adds its own
   compositor cost, so use Firefox numbers to compare parts.

Measured on the ASAP journey, software renderer (llvmpipe, Firefox, 1920x1080, half resolution, 2 December 2026):
picture alone 6 to 13 ms in the flight chapters, 25 ms in the eye chapter, where the glass shell and dome
(physical material with clearcoat) cost about 20 ms together. That is why clearcoat is off on the software path.

## 6. Checklist before a 3D section ships

- [ ] Works with JavaScript off, with reduced motion, and with `?static` (still pictures, same copy).
- [ ] No console errors in Chromium and Firefox; context loss falls back.
- [ ] `?fps` under 20 ms on a machine with a graphics card at its native resolution.
- [ ] Software path looks sharp (scale never under the floor) and all chapters are readable.
- [ ] Every number shown in the scene is a measured one, with its method next to it.
- [ ] Bundle size noted (ASAP: 669 kB, 174 kB gzip, plus three.js shared).
- [ ] Stills refreshed after any change of look.
