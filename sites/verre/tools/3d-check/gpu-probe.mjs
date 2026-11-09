// VERRE live-3D check (design/notes/3d-process.md): which WebGL renderer does headless Chromium get with various flags, and does failIfMajorPerformanceCaveat refuse it?
import { chromium } from 'playwright';
const configs = {
  default: [],
  'angle-vulkan': ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=vulkan', '--enable-features=Vulkan'],
  'angle-gl-egl': ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=gl-egl'],
  'angle-gl': ['--enable-gpu', '--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=gl'],
};
for (const [name, args] of Object.entries(configs)) {
  const b = await chromium.launch({ args });
  const p = await b.newPage();
  const r = await p.evaluate(() => {
    const probe = (attrs) => {
      const gl = document.createElement('canvas').getContext('webgl2', attrs);
      if (!gl) return null;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    };
    return { plain: probe({}), caveat: probe({ failIfMajorPerformanceCaveat: true }) };
  });
  console.log(name.padEnd(13), JSON.stringify(r));
  await b.close();
}
