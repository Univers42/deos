// ASAP homepage concept: the shortcut keyboard. The shortcuts are ASAP's real defaults
// (osionos src/features/automations/model/defaultAutomations.ts, 28 Nov 2026).
// The number shown is measured live: key event timestamp to the next painted frame, in this page.
(() => {
  const board = document.getElementById('board');
  if (!board) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent;
  const mac = /mac|iphone|ipad/i.test(plat);
  const MOD = mac ? 'MetaLeft' : 'ControlLeft';

  // Show the visitor's own modifier names everywhere on the page.
  document.querySelectorAll('kbd[data-mod]').forEach(k => { k.textContent = mac ? '⌘' : 'Ctrl'; });
  document.querySelectorAll('kbd[data-alt]').forEach(k => { k.textContent = mac ? '⌥' : 'Alt'; });

  // 15 units per row. [code, label, width, centred]
  const L = (codes, labels) => codes.map((c, i) => [c, labels[i], 1]);
  const letters = s => s.split('').map(ch => ['Key' + ch, ch, 1]);
  const ROWS = [
    [['Escape', 'esc', 1], ...L(['Digit1','Digit2','Digit3','Digit4','Digit5','Digit6','Digit7','Digit8','Digit9','Digit0','Minus','Equal'], '1 2 3 4 5 6 7 8 9 0 - ='.split(' ')), ['Backspace', 'delete', 2]],
    [['Tab', 'tab', 1.5], ...letters('QWERTYUIOP'), ['BracketLeft', '[', 1], ['BracketRight', ']', 1], ['Backslash', '\\', 1.5]],
    [['CapsLock', 'caps', 1.75], ...letters('ASDFGHJKL'), ['Semicolon', ';', 1], ['Quote', "'", 1], ['Enter', 'return', 2.25]],
    [['ShiftLeft', 'shift', 2.25], ...letters('ZXCVBNM'), ['Comma', ',', 1], ['Period', '.', 1], ['Slash', '/', 1], ['ShiftRight', 'shift', 2.75]],
    [['ControlLeft', mac ? 'control' : 'ctrl', 1.5], ['AltLeft', mac ? '⌥ option' : 'alt', 1.25], ['MetaLeft', mac ? '⌘ command' : 'super', 1.5], ['Space', '', 6.5],
     ['MetaRight', mac ? '⌘' : 'super', 1.5], ['AltRight', mac ? '⌥' : 'alt', 1.25], ['ControlRight', mac ? 'control' : 'ctrl', 1.5]],
  ];

  const SC = {
    'mod+k': 'Search pages or run a command',
    'mod+p': 'Go to any page by name',
    'mod+shift+p': 'Command palette — every command, by name',
    'mod+alt+n': 'A new page, ready to type',
    'mod+\\': 'Split the pane to the right',
    'mod+b': 'Show or hide the side bar',
    'mod+alt+m': 'Jump to your conversations',
    'mod+,': 'Open Settings',
    'mod+1': 'Focus the first pane',
    'mod+2': 'Focus the second pane',
    'mod+3': 'Focus the third pane',
    'mod+shift+f': 'Search inside every page',
  };
  const codeOf = k => /^[a-z]$/.test(k) ? 'Key' + k.toUpperCase() : /^\d$/.test(k) ? 'Digit' + k : { '\\': 'Backslash', ',': 'Comma' }[k];
  const keyOf = code => /^Key[A-Z]$/.test(code) ? code.slice(3).toLowerCase() : /^Digit\d$/.test(code) ? code.slice(5) : { Backslash: '\\', Comma: ',' }[code];
  const codesFor = combo => combo.split('+').map(p => p === 'mod' ? MOD : p === 'shift' ? 'ShiftLeft' : p === 'alt' ? 'AltLeft' : codeOf(p));

  // Build the keyboard.
  const kb = document.createElement('div'); kb.className = 'kb'; kb.setAttribute('aria-hidden', 'true');
  const caps = {};
  const used = new Set(Object.keys(SC).flatMap(codesFor));
  for (const row of ROWS) {
    const r = document.createElement('div'); r.className = 'kb-row';
    for (const [code, label, w] of row) {
      const c = document.createElement('span');
      c.className = 'kc' + (label.length === 1 ? ' c' : '') + (used.has(code) ? ' sc' : '');
      c.style.setProperty('--w', w); c.textContent = label; caps[code] = c; r.appendChild(c);
    }
    kb.appendChild(r);
  }
  board.appendChild(kb);
  board.kb = { rows: ROWS, caps, used };  // read by keyboard3d.js, which draws the same keyboard in WebGL
  const hint = document.createElement('p'); hint.className = 'board-hint';
  hint.textContent = 'Click the keyboard, then press a shortcut. Dots mark keys ASAP uses. Nothing leaves this page.';
  board.after(hint);

  const comboEl = document.getElementById('kb-combo'), actEl = document.getElementById('kb-act');
  const liveEl = document.getElementById('kb-live'), noteEl = document.getElementById('kb-note'), cmd = comboEl.parentElement;
  const buttons = [...document.querySelectorAll('.shortcuts [data-combo]')];
  const afterPaint = cb => requestAnimationFrame(() => { const ch = new MessageChannel(); ch.port1.onmessage = () => cb(performance.now()); ch.port2.postMessage(0); });
  const label = p => p === 'mod' ? (mac ? '⌘' : 'Ctrl') : p === 'alt' ? (mac ? '⌥' : 'Alt') : p === 'shift' ? '⇧' : p.toUpperCase();

  let hitTimer;
  const show = (combo, t0, source) => {
    const codes = codesFor(combo);
    comboEl.replaceChildren(...combo.split('+').map(p => Object.assign(document.createElement('kbd'), { textContent: label(p) })));
    actEl.textContent = SC[combo];
    cmd.classList.remove('flash'); void cmd.offsetWidth; cmd.classList.add('flash');
    Object.values(caps).forEach(c => c.classList.remove('hit'));
    codes.forEach(c => caps[c] && caps[c].classList.add('hit'));
    if (source !== 'key') { codes.forEach(c => caps[c] && caps[c].classList.add('down')); setTimeout(() => codes.forEach(c => caps[c] && caps[c].classList.remove('down')), 170); }
    clearTimeout(hitTimer); hitTimer = setTimeout(() => Object.values(caps).forEach(c => c.classList.remove('hit')), 900);
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.combo === combo)));
    if (source !== 'auto') board.dispatchEvent(new CustomEvent('asap:shortcut'));
    if (source === 'auto') { noteEl.textContent = 'Demo — click the keyboard and try it yourself'; liveEl.textContent = '— ms'; return; }
    noteEl.textContent = (source === 'key' ? 'Key' : 'Click') + ' to frame, on this page, in your browser';
    afterPaint(t1 => { liveEl.textContent = (t1 - t0).toFixed(1) + ' ms'; });
  };

  // Visitors drive it; the demo stops for good once they do.
  let touched = false;
  const stopDemo = () => { touched = true; clearInterval(demo); };
  board.addEventListener('keydown', e => {
    stopDemo();
    const cap = caps[e.code]; if (cap) cap.classList.add('down');
    if (e.code === 'Tab') return;
    const parts = [];
    if (mac ? e.metaKey : e.ctrlKey) parts.push('mod');
    if (e.altKey) parts.push('alt');
    if (e.shiftKey) parts.push('shift');
    const k = keyOf(e.code);
    const combo = k ? [...parts, k].join('+') : null;
    if (combo && SC[combo]) { e.preventDefault(); show(combo, e.timeStamp, 'key'); }
    else if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
  });
  board.addEventListener('keyup', e => { const cap = caps[e.code]; if (cap) cap.classList.remove('down'); if (e.key === 'Meta' || e.key === 'Control') Object.values(caps).forEach(c => c.classList.remove('down')); });
  board.addEventListener('focus', () => board.classList.add('live'));
  board.addEventListener('blur', () => { board.classList.remove('live'); Object.values(caps).forEach(c => c.classList.remove('down')); });
  board.addEventListener('pointerdown', () => { stopDemo(); });
  buttons.forEach(b => b.addEventListener('click', e => { stopDemo(); show(b.dataset.combo, e.timeStamp, 'click'); }));

  // A slow, quiet demo while the keyboard is on screen and nobody has touched it.
  const order = ['mod+k', 'mod+p', 'mod+shift+p', 'mod+\\', 'mod+alt+n', 'mod+b'];
  let demo, step = 0, visible = false;
  if (!calm && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      clearInterval(demo);
      if (visible && !touched) demo = setInterval(() => { if (!document.hidden) show(order[step++ % order.length], 0, 'auto'); }, 2400);
    }, { threshold: 0.4 }).observe(board);
  }
})();
