// The gate for the signature "Pale to dark" (contracts/home.md §03.6; INTERACTIONS "Reduced-motion plan").
// The section ships in its still layout. The live 3D scene loads only when all of these hold:
//   the section names its scene data and three.js (data-scene, data-three: set once those files exist);
//   no prefers-reduced-motion: reduce; no Save-Data; WebGL2 on a GPU (not a software rasteriser);
//   the section is within 150% of the viewport (INTERACTIONS "Performance budget"), and the page has loaded,
//   so the scene never competes with the hero image (the LCP).
// On any failure the still layout stays: the poster and the six captions, nothing broken.

const section = /** @type {HTMLElement | null} */ (document.querySelector('[data-seq]'));
const scene = section?.dataset.scene;
const three = section?.dataset.three;

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Network Information API: Chromium only; elsewhere `connection` is undefined and the check passes.
const saveData = /** @type {{ connection?: { saveData?: boolean } }} */ (navigator).connection?.saveData === true;

// WebGL2 on a GPU. A software rasteriser (SwiftShader, llvmpipe: Chromium's fallback on blocklisted GPUs, and the
// headless capture browser) draws this scene at about 1 fps, far outside the budget, so it gets the still.
// failIfMajorPerformanceCaveat does not refuse SwiftShader in Chromium 158 (measured 2026-11-09), hence the name check.
function hardwareWebGL2() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return false;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext(); // give the probe context back at once
    return !/swiftshader|llvmpipe|softpipe/i.test(renderer);
  } catch {
    return false;
  }
}

const loaded = new Promise((resolve) => {
  if (document.readyState === 'complete') resolve(undefined);
  else addEventListener('load', () => resolve(undefined), { once: true });
});

if (section && scene && three && !reduced && !saveData) {
  const io = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    if (!hardwareWebGL2()) return;
    await loaded;
    try {
      const { mountFlight } = await import('./flight-3d.js');
      section.classList.add('is-live');
      await mountFlight(section, { scene, three });
    } catch (err) {
      section.classList.remove('is-live', 'is-ready');
      section.classList.add('is-error');
      console.warn('[flight] the live scene could not start; the still stays.', err);
    }
  }, { rootMargin: '150% 0px' });
  io.observe(section);
}
