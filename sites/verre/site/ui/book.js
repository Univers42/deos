// The booking request (PAGE_SPECIFICATIONS Visit §3–4; contracts/visit.md §03–04). A demonstration: it validates,
// pretends to send for under 600 ms, then says plainly that nothing was sent. No action, no network request.
// noValidate on the form lets us show our own messages; the native constraints stay on the fields.

const form = /** @type {HTMLFormElement | null} */ (document.querySelector('[data-book]'));

/** Today's date in Paris as YYYY-MM-DD (the date input's min). */
function parisToday() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date()).map((p) => [p.type, p.value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

/** @type {Record<string, (el: HTMLInputElement & HTMLSelectElement) => string>} */
const CHECKS = {
  date: (el) => {
    if (!el.value) return 'Error: choose a date, Tuesday to Saturday.';
    if (el.min && el.value < el.min) return 'Error: choose today or a later date.';
    const day = new Date(`${el.value}T12:00:00Z`).getUTCDay();
    if (day === 0 || day === 1) return 'Error: we are closed on Sundays and Mondays. Choose Tuesday to Saturday.';
    return '';
  },
  time: (el) => (el.value ? '' : 'Error: choose a time.'),
  party: (el) => (el.value ? '' : 'Error: choose how many you are.'),
  name: (el) => (el.value.trim() ? '' : 'Error: enter your name.'),
  email: (el) => (el.value.trim() && el.validity.valid ? '' : 'Error: enter an email address, like name@example.com.'),
};

if (form) {
  const date = /** @type {HTMLInputElement} */ (form.elements.namedItem('date'));
  date.min = parisToday();

  /** @param {string} key */
  const field = (key) => /** @type {HTMLInputElement & HTMLSelectElement} */ (form.elements.namedItem(key));

  /** Show or clear one field's message; returns true when valid. @param {string} key */
  function check(key) {
    const el = field(key);
    const msg = CHECKS[key](el);
    const err = /** @type {HTMLElement} */ (document.getElementById(`${key}-error`));
    const help = document.getElementById(`${key}-help`) ? `${key}-help` : '';
    err.textContent = msg;
    err.hidden = !msg;
    if (msg) {
      el.setAttribute('aria-invalid', 'true');
      el.setAttribute('aria-describedby', [`${key}-error`, help].filter(Boolean).join(' '));
    } else {
      el.removeAttribute('aria-invalid');
      if (help) el.setAttribute('aria-describedby', help); else el.removeAttribute('aria-describedby');
    }
    return !msg;
  }

  // Messages clear as soon as a field becomes valid, on change or blur, never while the first character is typed.
  for (const key of Object.keys(CHECKS)) {
    const el = field(key);
    const recheck = () => { if (el.getAttribute('aria-invalid') === 'true') check(key); };
    el.addEventListener('change', recheck);
    el.addEventListener('blur', recheck);
  }

  let busy = false;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (busy) return;
    const invalid = Object.keys(CHECKS).filter((key) => !check(key));
    if (invalid.length) {
      field(invalid[0]).focus();
      return;
    }
    busy = true;
    const button = /** @type {HTMLButtonElement} */ (form.querySelector('[type="submit"]'));
    button.textContent = 'Sending…';
    button.setAttribute('aria-busy', 'true');
    const name = field('name').value.trim();
    setTimeout(() => {
      const done = document.createElement('div');
      done.className = 'form-done';
      done.tabIndex = -1;
      done.setAttribute('role', 'status');
      const p = document.createElement('p');
      p.className = 'lead';
      // the name is set as text, never as HTML
      p.textContent = `Thank you, ${name}. This is a demonstration site, so nothing was sent and no table is held. In a real bar, this request would reach the counter, and you would get an answer by email.`;
      done.append(p);
      form.replaceWith(done);
      done.focus();
    }, 500);
  });
}
