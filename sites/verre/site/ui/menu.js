// Menu sheet for phones (SITEMAP "Mobile"; contracts/home.md §00): the toggle reads Menu / Close, the sheet traps focus,
// and Escape, a link or Close shuts it and returns focus to the toggle.

const toggle = document.querySelector('[data-menu-toggle]');
const sheet = toggle && document.getElementById(toggle.getAttribute('aria-controls') ?? '');
const root = document.documentElement;
const wide = matchMedia('(min-width: 900px)'); // --breakpoint-lg: the full bar takes over

if (toggle && sheet) {
  const stops = () => [toggle, ...sheet.querySelectorAll('a[href], button:not([disabled])')];

  const onKey = (e) => {
    if (e.key === 'Escape') { close(true); return; }
    if (e.key !== 'Tab') return;
    const list = stops();
    const i = list.indexOf(/** @type {HTMLElement} */ (document.activeElement));
    if (e.shiftKey && i <= 0) { e.preventDefault(); list[list.length - 1].focus(); }
    else if (!e.shiftKey && i === list.length - 1) { e.preventDefault(); list[0].focus(); }
  };

  function open() {
    sheet.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.textContent = 'Close';
    root.classList.add('menu-open');
    document.addEventListener('keydown', onKey);
    sheet.querySelector('a[href]')?.focus();
  }

  /** @param {boolean} returnFocus */
  function close(returnFocus) {
    if (sheet.hidden) return;
    sheet.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Menu';
    root.classList.remove('menu-open');
    document.removeEventListener('keydown', onKey);
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener('click', () => (sheet.hidden ? open() : close(true)));
  sheet.addEventListener('click', (e) => {
    if (/** @type {Element} */ (e.target).closest('a[href]')) close(false);
  });
  wide.addEventListener('change', () => { if (wide.matches) close(false); });
}
