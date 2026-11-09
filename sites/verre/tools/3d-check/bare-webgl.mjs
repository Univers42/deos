// VERRE live-3D check (design/notes/3d-process.md): does a bare WebGL2 canvas (no three.js, no site code) log "GPU stall due to ReadPixels" in this headless Chromium?
import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 800, height: 600 } });
const logs = [];
p.on('console', (m) => logs.push(`${m.type()}: ${m.text().slice(0, 140)}`));
await p.setContent(`<canvas width="800" height="600"></canvas><script>
  const gl = document.querySelector('canvas').getContext('webgl2'); let n = 0;
  (function f() { gl.clearColor(n / 60, 0.2, 0.1, 1); gl.clear(gl.COLOR_BUFFER_BIT); if (++n < 60) requestAnimationFrame(f); })();
</script>`);
await p.waitForTimeout(4000);
console.log(chromium.name(), b.version(), '\n' + (logs.join('\n') || '(no console output)'));
await b.close();
