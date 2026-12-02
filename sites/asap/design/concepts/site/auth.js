// auth.js: the sign-in page (signin.html). Plain DOM, no request: this concept site is not connected to an account
// service, so every action walks through the next screen and says so (the "Design preview" note). The working sign-in
// is the portal of the app, which follows this design. Code field: affectUI "otp-input" (free item, MIT) rewritten as
// one real input under six drawn boxes. Approval wait: three orbiting dots, our own drawing, used only for waits of 2 s and more (placement
// rule from Libraries.dev "thinking-orbs", MIT).
// Motion: a step change fades the old step out, morphs the card to its new height and brings the new step in line by
// line, from the right when going forward and from the left when going back. The mode switch moves the fields that stay
// (FLIP) and fades in the ones that appear. All of it is skipped under html.still.
// Review links: ?mode=create, ?step=code|approve|forgot|sent. In the preview the code 000000 shows the error state.
(() => {
  const root = document.querySelector('[data-auth]');
  if (!root) return;
  const calm = () => document.documentElement.classList.contains('still') || !root.animate;
  const $ = (s, el = root) => el.querySelector(s), $$ = (s, el = root) => [...el.querySelectorAll(s)];
  const steps = $$('[data-step]'), card = $('.auth-card');
  const preview = $('[data-auth-preview]');
  preview.hidden = false;
  let mode = 'signin', email = '', seq = 0;
  const EASE = 'cubic-bezier(.32, .72, 0, 1)', ORDER = ['start', 'forgot', 'code', 'approve', 'sent'];
  const glow = state => { if (state) card.dataset.glow = state; else delete card.dataset.glow; };
  const settle = () => dispatchEvent(new Event('sky:measure'));
  // the card's height from h0 to where it is now; overflow is clipped only while it moves
  const morph = h0 => {
    const h1 = card.offsetHeight;
    if (Math.abs(h1 - h0) < 1) return settle();
    card.style.overflow = 'clip';
    card.animate([{ height: `${h0}px` }, { height: `${h1}px` }], { duration: 560, easing: EASE }).finished
      .finally(() => { card.style.overflow = ''; settle(); });
  };
  const enter = (els, dx, dy, delay = 0) => els.forEach((el, i) => el.animate(
    [{ opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(.985)`, filter: 'blur(5px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }],
    { duration: 520, delay: delay + i * 45, easing: EASE, fill: 'backwards' }));

  // ---------- steps ----------
  const show = async (name, focus = true) => {
    const to = $(`[data-step="${name}"]`), from = steps.find(s => !s.hidden);
    if (!to) return;
    const my = ++seq, moving = focus && from && from !== to && !calm();
    let h0 = 0, dir = 1;
    if (moving) {
      h0 = card.offsetHeight; dir = ORDER.indexOf(name) >= ORDER.indexOf(from.dataset.step) ? 1 : -1;
      await from.animate([{ opacity: 1 }, { opacity: 0, transform: `translateX(${-dir * 16}px)`, filter: 'blur(4px)' }], { duration: 160, easing: 'ease-in' }).finished.catch(() => {});
      if (my !== seq) return;
    }
    steps.forEach(s => { s.hidden = s !== to; });
    glow(null);
    $$('[data-echo-email]').forEach(n => { n.textContent = email || 'your address'; });
    const h = $('h1', to);
    if (h) { document.title = `${h.textContent} — ASAP`; if (focus) h.focus({ preventScroll: true }); }
    if (moving) { morph(h0); enter([...to.children], dir * 22, 0); } else settle();
    // a shorter step can leave the view below the card: bring its top back under the navigation bar
    const top = card.getBoundingClientRect().top;
    if (focus && top < 80) scrollTo({ top: scrollY + top - 96, behavior: calm() ? 'auto' : 'smooth' });
    if (name === 'code') startCode(); if (name === 'approve') startWait(); else stopWait();
  };
  root.addEventListener('click', e => { const go = e.target.closest('[data-go]'); if (go) { e.preventDefault(); show(go.dataset.go); } });

  // ---------- sign in / create account ----------
  const setMode = (m, announce) => {
    if (announce && m === mode) return;
    const animate = announce && !calm();
    const flow = () => $$('[data-form="credentials"] > *, [data-only], .auth-foot').filter(el => !el.hidden && el.offsetParent);
    const was = animate ? new Map(flow().map(el => [el, el.getBoundingClientRect().top])) : new Map();
    const h0 = card.offsetHeight;
    mode = m;
    $('.auth-mode').dataset.on = m;
    $$('.auth-mode-b').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
    $$('[data-only]').forEach(n => { const on = n.dataset.only === m; n.hidden = !on; $$('input', n).forEach(i => { i.disabled = !on; }); if (n.matches('input')) n.disabled = !on; });
    const t = $('#auth-title'), lead = $('[data-step="start"] .auth-lead'), sub = $('[data-form="credentials"] .auth-submit');
    t.textContent = t.dataset[m === 'create' ? 'titleCreate' : 'titleSignin'];
    lead.textContent = lead.dataset[m === 'create' ? 'leadCreate' : 'leadSignin'];
    sub.textContent = sub.dataset[m === 'create' ? 'labelCreate' : 'labelSignin'];
    $('#auth-password').autocomplete = m === 'create' ? 'new-password' : 'current-password';
    clearErrors($('[data-form="credentials"]'));
    if (announce) say(m === 'create' ? 'Create an account. More fields are shown.' : 'Sign in.', true);
    document.title = `${t.textContent} — ASAP`;
    if (!animate) return;
    morph(h0);
    enter([t, lead], 0, 4);
    const fresh = [];
    flow().forEach(el => {
      if (!was.has(el)) { if (!fresh.some(f => f.contains(el))) fresh.push(el); return; }
      const d = was.get(el) - el.getBoundingClientRect().top;
      if (Math.abs(d) > .5) el.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 560, easing: EASE });
    });
    enter(fresh, 0, -6, 90);
  };
  $$('.auth-mode-b').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode, true)));

  // one polite live region for short news (provider buttons, mode changes)
  const live = document.createElement('p'); live.className = 'auth-status'; live.setAttribute('aria-live', 'polite');
  $('.auth-providers').after(live);
  // quiet: news a sighted person already sees on screen (the mode switch) is spoken but not shown
  const say = (t, quiet = false) => { live.textContent = ''; live.classList.toggle('vh', quiet); setTimeout(() => { live.textContent = t; }, 30); };

  $$('[data-provider]').forEach(b => b.addEventListener('click', () => {
    const name = b.dataset.provider === 'google' ? 'Google' : 'GitHub';
    say(`Preview: in the app, this opens ${name}'s own sign-in page, then brings you back signed in.`);
  }));

  // ---------- password ----------
  $$('[data-reveal-pass]').forEach(b => b.addEventListener('click', () => {
    const input = document.getElementById(b.getAttribute('aria-controls')), on = input.type === 'password';
    input.type = on ? 'text' : 'password'; b.setAttribute('aria-pressed', String(on));
    $('.vh', b).textContent = on ? 'Hide the password' : 'Show the password';
  }));
  const meter = $('.auth-meter'), meterText = $('[data-meter-text]');
  const score = p => {
    if (!p) return 0; if (p.length < 12) return 1;
    let s = 2; if (p.length >= 16) s++;
    if ([/[a-z]/, /[A-Z]/, /\d/, /[^\w]/, /\s/].filter(r => r.test(p)).length >= 3) s++;
    if (/^(.)\1+$|password|123456|qwerty|azerty/i.test(p)) s = 1;
    return Math.min(4, s);
  };
  const LEVEL = ['', 'Too short or too common', 'Fair: a few more words would help', 'Good', 'Strong'];
  $('#auth-password').addEventListener('input', e => {
    if (mode !== 'create') return;
    const s = score(e.target.value);
    meter.dataset.level = s; $('i', meter).style.width = `${s * 25}%`;
    meterText.textContent = e.target.value ? `Password strength: ${LEVEL[s]}.` : '';
  });

  // ---------- validation: message under each field, a summary with links, focus on the summary ----------
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const setErr = (input, msg) => {
    const err = document.getElementById(input.id + '-err') || document.getElementById(input.getAttribute('aria-describedby')?.split(' ').pop());
    if (err) err.textContent = msg || '';
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  };
  const clearErrors = form => { $$('input', form).forEach(i => setErr(i, '')); const s = $('[data-summary]', form); if (s) { s.hidden = true; s.textContent = ''; } };
  const summarize = (form, errs) => {
    const s = $('[data-summary]', form);
    if (!errs.length) return true;
    if (!s) { errs[0][0].focus(); return false; }
    s.innerHTML = `<p>${errs.length === 1 ? 'One thing to fix' : `${errs.length} things to fix`} before you continue:</p><ul>${errs.map(([i, m]) => `<li><a href="#${i.id}">${m}</a></li>`).join('')}</ul>`;
    s.hidden = false; s.focus();
    $$('a', s).forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); document.querySelector(a.getAttribute('href')).focus(); }));
    return false;
  };
  const busy = (btn, on) => { btn.setAttribute('aria-busy', String(on)); btn.disabled = on; glow(on ? 'on' : null); };

  $('[data-form="credentials"]').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.currentTarget; clearErrors(f);
    const errs = [], add = (i, m) => { setErr(i, m); errs.push([i, m]); };
    const name = $('#auth-name'), mail = $('#auth-email'), pass = $('#auth-password'), terms = $('#auth-terms');
    if (mode === 'create' && !name.value.trim()) add(name, 'Enter your name.');
    if (!mail.value.trim()) add(mail, 'Enter your email address.');
    else if (!EMAIL.test(mail.value.trim())) add(mail, 'Enter an email address like name@company.com.');
    if (!pass.value) add(pass, 'Enter your password.');
    else if (mode === 'create' && pass.value.length < 12) add(pass, 'Use at least 12 characters for your password.');
    if (mode === 'create' && !terms.checked) add(terms, 'Accept the terms of service to create an account.');
    if (!summarize(f, errs)) return;
    email = mail.value.trim();
    const btn = $('.auth-submit', f); busy(btn, true);
    setTimeout(() => {
      busy(btn, false);
      if (mode === 'create') {
        $('[data-sent-title]').textContent = 'Confirm your address';
        $('[data-sent-text]').innerHTML = 'Your account is created. We sent a link to <strong data-echo-email></strong>: open it to confirm the address, then sign in.';
        show('sent');
      } else show('code');
    }, calm() ? 0 : 900);
  });

  $('[data-form="forgot"]').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.currentTarget, mail = $('#auth-reset-email'); clearErrors(f);
    if (!mail.value.trim() || !EMAIL.test(mail.value.trim())) { setErr(mail, mail.value.trim() ? 'Enter an email address like name@company.com.' : 'Enter your email address.'); mail.focus(); return; }
    email = mail.value.trim();
    $('[data-sent-title]').textContent = 'Check your email';
    $('[data-sent-text]').innerHTML = 'If an account uses <strong data-echo-email></strong>, a link to choose a new password is on its way.';
    show('sent');
  });

  // ---------- one-time code ----------
  const otp = $('[data-otp]'), code = $('#auth-code'), boxes = $$('.otp-boxes i:not(.gap)'), ring = $('.otp-ring');
  const codeStatus = $('[data-code-status]'), resend = $('[data-resend]'), resendIn = $('[data-resend-in]');
  let tries = 5, timer = 0;   // the gateway allows 5 wrong codes per sign-in (MAX_WRONG_CODES)
  const paint = () => {
    const v = code.value;
    boxes.forEach((b, i) => { b.textContent = v[i] || ''; });
    const at = boxes[Math.min(v.length, boxes.length - 1)];
    ring.style.width = at.offsetWidth + 'px'; ring.style.transform = `translateX(${at.offsetLeft}px)`;
    otp.classList.toggle('full', v.length === 6);
  };
  code.addEventListener('focus', () => { otp.classList.add('focus'); paint(); });
  code.addEventListener('blur', () => otp.classList.remove('focus'));
  code.addEventListener('input', () => {
    code.value = code.value.replace(/\D/g, '').slice(0, 6);
    otp.classList.remove('error'); setErr(code, '');
    paint();
    if (code.value.length === 6) verify();
  });
  const verify = () => {
    otp.classList.add('verifying'); code.readOnly = true; codeStatus.textContent = 'Checking the code…'; glow('on');
    setTimeout(() => {
      otp.classList.remove('verifying'); code.readOnly = false;
      if (code.value === '000000') {
        tries--;
        otp.classList.remove('error'); void otp.offsetWidth; otp.classList.add('error');
        setErr(code, tries > 0 ? 'That code is not right. Check the latest email and try again.' : 'Too many wrong codes. Sign in again.');
        codeStatus.textContent = ''; code.value = ''; paint(); code.focus(); glow(null);
        return;
      }
      otp.classList.add('ok'); code.blur(); glow('ok');
      codeStatus.textContent = 'Verified. Preview: in the app, your workspace opens now.';
    }, calm() ? 200 : 1200);
  };
  $('[data-form="code"]').addEventListener('submit', e => {
    e.preventDefault();
    if (otp.classList.contains('ok') || otp.classList.contains('verifying')) return;
    if (code.value.length === 6) verify();
    else { setErr(code, code.value ? `Enter all 6 digits: ${6 - code.value.length} missing.` : 'Enter the 6-digit code from the email.'); code.focus(); }
  });
  const countdown = s => {
    clearInterval(timer); resend.disabled = true;
    const tick = () => { resendIn.textContent = s > 0 ? `(in ${s} s)` : ''; if (s-- <= 0) { clearInterval(timer); resend.disabled = false; } };
    tick(); timer = setInterval(tick, 1000);
  };
  const startCode = () => { otp.classList.remove('ok', 'error'); code.value = ''; tries = 5; codeStatus.textContent = ''; setErr(code, ''); paint(); countdown(30); };
  resend.addEventListener('click', () => { setErr(code, ''); codeStatus.textContent = `A new code is on its way to ${email || 'your address'}.`; countdown(30); code.focus(); });

  // ---------- approval wait ----------
  let wait = 0;
  const startWait = () => {
    stopWait(); const t = $('[data-wait-text]'); t.textContent = 'Waiting for your approval…'; $('.orb', root).hidden = false; glow('on');
    wait = setTimeout(() => { t.textContent = 'Approved. Preview: in the app, this page now opens your workspace.'; $('.orb', root).hidden = true; glow('ok'); }, 6000);
  };
  const stopWait = () => clearTimeout(wait);

  // ---------- start ----------
  const q = new URLSearchParams(location.search);
  setMode(q.get('mode') === 'create' ? 'create' : 'signin', false);
  const first = q.get('step');
  show(steps.some(s => s.dataset.step === first) ? first : 'start', false);
})();
