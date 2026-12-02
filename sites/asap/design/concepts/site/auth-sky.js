// auth-sky.js: the background of the sign-in page (signin.html). ASAP's "one line" drawn as a silk ribbon: thin lines
// that share one path and twist around it, one brighter line in the middle, and a pulse that runs along it the way a
// read or a write travels through the data layer. Our own drawing, no third-party code, Canvas 2D, no request.
// It stops under html.still (system reduced motion or the nav's "Pause animations"), when the tab is hidden and when the
// canvas is off screen; still mode draws one frame. Areas marked [data-sky-quiet] are kept dark so that the text on
// them keeps its contrast. If a frame takes too long, the ribbon gets fewer lines.
(() => {
  const cv = document.querySelector('[data-sky]');
  if (!cv || !cv.getContext) return;
  const ctx = cv.getContext('2d');
  const html = document.documentElement;
  let lines = 56, step = 12;
  let W = 0, H = 0, raf = 0, shown = !document.hidden, onScreen = true, t = 11, last = 0, quiet = [];
  let aimX = .6, aimY = .5, px = .6, py = .5, slow = 0, frames = 0;
  let silk, core;
  const still = () => html.classList.contains('still');
  const running = () => shown && onScreen && !still();

  const size = () => {
    const r = cv.getBoundingClientRect(), d = Math.min(1.5, window.devicePixelRatio || 1);
    W = r.width; H = r.height;
    if (!W || !H) return;
    cv.width = Math.round(W * d); cv.height = Math.round(H * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    silk = ctx.createLinearGradient(0, 0, W, 0);
    silk.addColorStop(0, 'rgba(47,82,230,0)');
    silk.addColorStop(.1, 'rgba(47,82,230,1)');
    silk.addColorStop(.5, 'rgba(120,145,255,1)');
    silk.addColorStop(.82, 'rgba(214,221,255,1)');
    silk.addColorStop(1, 'rgba(214,221,255,0)');
    core = ctx.createLinearGradient(0, 0, W, 0);
    core.addColorStop(0, 'rgba(142,162,255,0)');
    core.addColorStop(.25, 'rgba(176,192,255,.85)');
    core.addColorStop(.7, 'rgba(255,255,255,1)');
    core.addColorStop(1, 'rgba(255,255,255,0)');
    measure();
  };
  const measure = () => {
    const r = cv.getBoundingClientRect();
    quiet = [...document.querySelectorAll('[data-sky-quiet]')].map(el => {
      const q = el.getBoundingClientRect();
      return { x: q.left - r.left + q.width / 2, y: q.top - r.top + q.height / 2, rx: q.width / 2 + 70, ry: q.height / 2 + 50 };
    }).filter(q => q.rx > 70 && q.y - q.ry < H);
    if (!raf) draw();
  };

  // One path for the whole ribbon, sampled once per frame; every line is an offset of it. On wide screens the ribbon
  // crosses behind the card (seen through the frosted glass), dips under the story and rises towards the right edge.
  let xs = [], yc = [], wd = [], tw = [];
  const sm = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
  const sample = () => {
    const n = Math.ceil((W * 1.16) / step) + 1, wide = W > 900;
    xs.length = yc.length = wd.length = tw.length = n;
    for (let k = 0; k < n; k++) {
      const u = -.08 + (k / (n - 1)) * 1.16, x = u * W;
      const bend = (py - .5) * H * .12 * Math.exp(-((u - px) ** 2) / .05);
      xs[k] = x;
      yc[k] = H * (wide ? .36 + .52 * sm(.02, .62, u) - .16 * sm(.66, 1.1, u) : .52 + .3 * sm(0, 1, u)) + H * .045 * Math.sin(u * 4.4 + t * .31) + bend;
      wd[k] = H * (.05 + .1 * (.5 + .5 * Math.sin(u * 3.1 - t * .27 + 1.3)));
      tw[k] = Math.cos(u * 5.6 - t * .42);
    }
  };

  const draw = () => {
    if (!W || !H) return;
    const t0 = performance.now();
    sample();
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 1;
    ctx.strokeStyle = silk;
    const n = xs.length;
    for (let i = 0; i < lines; i++) {
      const s = (i / (lines - 1)) * 2 - 1, a = Math.abs(s);
      ctx.globalAlpha = .045 + .26 * (1 - a) ** 1.3;
      ctx.beginPath();
      for (let k = 0; k < n; k++) {
        const y = yc[k] + s * wd[k] * tw[k] + Math.sin(k * .09 + i * .7 + t * .6) * H * .0035;
        if (k) ctx.lineTo(xs[k], y); else ctx.moveTo(xs[k], y);
      }
      ctx.stroke();
    }
    // the one line: a soft glow, then the line itself
    ctx.strokeStyle = core;
    for (const [w, a] of [[7, .08], [1.6, .9]]) {
      ctx.lineWidth = w; ctx.globalAlpha = a; ctx.beginPath();
      for (let k = 0; k < n; k++) if (k) ctx.lineTo(xs[k], yc[k]); else ctx.moveTo(xs[k], yc[k]);
      ctx.stroke();
    }
    // a pulse travelling along it
    const p = ((t * .085) % 1.35) - .12, k = Math.max(0, Math.min(n - 1, Math.round(((p + .08) / 1.16) * (n - 1))));
    const g = ctx.createRadialGradient(xs[k], yc[k], 0, xs[k], yc[k], 54);
    g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(.12, 'rgba(176,192,255,.5)'); g.addColorStop(1, 'rgba(35,64,200,0)');
    ctx.globalAlpha = 1; ctx.fillStyle = g;
    ctx.fillRect(xs[k] - 54, yc[k] - 54, 108, 108);
    // keep text areas dark
    ctx.globalCompositeOperation = 'destination-out';
    for (const q of quiet) {
      ctx.save(); ctx.translate(q.x, q.y); ctx.scale(q.rx, q.ry);
      const r = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      r.addColorStop(0, 'rgba(0,0,0,.94)'); r.addColorStop(.62, 'rgba(0,0,0,.88)'); r.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = r; ctx.fillRect(-1, -1, 2, 2); ctx.restore();
    }
    ctx.globalCompositeOperation = 'source-over';
    // a slow machine gets a lighter ribbon rather than a stutter
    if (++frames <= 90 && performance.now() - t0 > 9 && ++slow > 20 && lines > 26) { lines = 26; step = 18; }
  };

  const frame = now => {
    raf = 0;
    const dt = last ? Math.min(50, now - last) : 16; last = now;
    t += dt / 1000;
    px += (aimX - px) * .035; py += (aimY - py) * .035;
    draw();
    if (running()) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf && running()) { last = 0; raf = requestAnimationFrame(frame); } };
  const halt = () => { cancelAnimationFrame(raf); raf = 0; };

  new ResizeObserver(size).observe(cv);
  addEventListener('sky:measure', measure);   // auth.js sends it after a step or mode change moved the page
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; onScreen ? kick() : halt(); }).observe(cv);
  document.addEventListener('visibilitychange', () => { shown = !document.hidden; shown ? kick() : halt(); });
  new MutationObserver(() => { if (still()) { halt(); draw(); } else kick(); }).observe(html, { attributes: true, attributeFilter: ['class'] });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { aimX = e.clientX / innerWidth; aimY = e.clientY / innerHeight; } }, { passive: true });
  size();
  requestAnimationFrame(() => cv.classList.add('on'));
  kick();
})();
