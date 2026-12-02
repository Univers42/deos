// Inner pages: reveal on scroll, the section chips that follow the reader, and videos that open in place.
// Without this script everything is visible and each video link opens its file.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal: anything at or above the lower edge of the screen is shown, so a jump to an anchor
  // or a fast flick can never leave a block invisible.
  let hidden = [...document.querySelectorAll('[data-reveal]')];
  if (calm) hidden.forEach(n => n.classList.add('in'));
  else {
    let due = false;
    const sweep = () => { due = false; hidden = hidden.filter(n => n.getBoundingClientRect().top < innerHeight * 0.94 ? (n.classList.add('in'), false) : true); if (!hidden.length) { removeEventListener('scroll', ask); removeEventListener('resize', ask); } };
    const ask = () => { if (!due) { due = true; requestAnimationFrame(sweep); } };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('load', ask); sweep();
  }

  // Section chips: mark the section being read and keep its chip in view.
  const toc = document.querySelector('.toc ul');
  if (toc && 'IntersectionObserver' in window) {
    const links = [...toc.querySelectorAll('a[href^="#"]')];
    const secs = links.map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
    let on = null;
    const set = id => {
      if (id === on) return; on = id;
      links.forEach(a => { const hit = a.getAttribute('href') === '#' + id; a.classList.toggle('on', hit); if (hit) { a.setAttribute('aria-current', 'true'); toc.scrollTo({ left: a.offsetLeft - toc.clientWidth / 2 + a.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' }); } else a.removeAttribute('aria-current'); });
    };
    const io = new IntersectionObserver(() => {
      const line = innerHeight * 0.35; let best = null;
      secs.forEach(s => { if (s.getBoundingClientRect().top <= line) best = s; });
      set(best ? best.id : null);
    }, { rootMargin: '-35% 0px -64% 0px' });
    secs.forEach(s => io.observe(s));
  }

  // Videos: play in a dialog.
  const vids = document.querySelectorAll('a.vid');
  if (vids.length && typeof HTMLDialogElement !== 'undefined') {
    const dlg = document.createElement('dialog'); dlg.className = 'player'; dlg.setAttribute('aria-label', 'Video player');
    dlg.innerHTML = '<div class="p-in"><div class="p-bar"><b class="p-title"></b><button type="button" class="p-close" aria-label="Close video">✕</button></div><video controls playsinline preload="metadata"></video></div>';
    document.body.append(dlg);
    const video = dlg.querySelector('video'), title = dlg.querySelector('.p-title');
    vids.forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const src = (href, type) => Object.assign(document.createElement('source'), { src: href, type });
      video.replaceChildren(src(a.getAttribute('href'), 'video/mp4; codecs="avc1.640028"'), ...(a.dataset.webm ? [src(a.dataset.webm, 'video/webm; codecs="vp9"')] : []));
      video.load(); title.textContent = a.dataset.title || '';
      dlg.showModal(); video.play().catch(() => {});
    }));
    dlg.querySelector('.p-close').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { video.pause(); video.replaceChildren(); video.load(); });
  }
})();
