// ASAP homepage concept: small enhancements only. Everything works without this file.
(() => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Concept review only: ?hero=night swaps the hero render for the frosted finish, to compare in place.
  if (new URLSearchParams(location.search).get('hero') === 'night') {
    const h = document.querySelector('.hero-art img');
    h.srcset = 'img/infra-night-960.jpg 960w, img/infra-night.jpg 1920w'; h.src = 'img/infra-night.jpg';
  }

  // Navigation glass switches tone when it sits over a dark section.
  const nav = document.querySelector('.nav');
  const darks = [...document.querySelectorAll('.hero, .tools, .infra')];
  const tone = () => {
    const y = nav.getBoundingClientRect().bottom;
    const over = darks.some(el => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom >= y; });
    nav.dataset.over = over ? 'dark' : 'light';
  };
  addEventListener('scroll', tone, { passive: true }); tone();

  // Hero render: follows the pointer a little and drifts slower than the page, like an object on a desk.
  const art = document.querySelector('[data-tilt]');
  if (art && !calm) {
    let rx = 0, ry = 0, sy = 0, queued = false;
    const paint = () => {
      queued = false;
      const lift = Math.min(sy, innerHeight);
      art.style.transform = `perspective(1400px) translateY(${(lift * 0.12).toFixed(1)}px) rotateX(${(rx + lift * 0.004).toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${(1 + lift * 0.00004).toFixed(4)})`;
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    addEventListener('pointermove', e => { rx = -(e.clientY / innerHeight - 0.5) * 3; ry = (e.clientX / innerWidth - 0.5) * 4; ask(); }, { passive: true });
    addEventListener('scroll', () => { sy = scrollY; ask(); }, { passive: true });
  }

  // Sections rise into place once, as they enter the viewport.
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-reveal]').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // Product tabs.
  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
  const img = document.querySelector('#view img'), cap = document.querySelector('[data-cap]'), st = document.querySelector('.cap .st');
  tabs.forEach(t => new Image().src = t.dataset.src);
  const select = t => {
    tabs.forEach(o => { o.setAttribute('aria-selected', String(o === t)); o.tabIndex = o === t ? 0 : -1; });
    img.style.opacity = calm ? 1 : 0;
    setTimeout(() => { img.src = t.dataset.src; img.alt = t.textContent + ' view of the ASAP workspace.'; img.style.opacity = 1; }, calm ? 0 : 150);
    cap.textContent = t.dataset.cap;
    st.className = 'st ' + t.dataset.st; st.textContent = t.dataset.st === 'ok' ? 'Available' : 'In development';
  };
  tabs.forEach((t, i) => {
    t.tabIndex = i ? -1 : 0;
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n);
    });
  });

  // Early-access form: concept only, nothing is sent from this page.
  const form = document.querySelector('.ask'), note = document.querySelector('.formnote');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = form.querySelector('input').value.trim();
    note.textContent = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? 'Concept page: nothing was sent. The real form goes through the access gateway.' : 'Enter a work email, like name@company.com.';
  });
})();
