// Tonight status (SITEMAP "Navigation model"; ACCEPTANCE_CRITERIA D1), computed in Europe/Paris time.
// Without JS the header keeps its static line "Tuesday to Saturday, 18:00–00:30" and shows no dot.

/** The sample hours (SITEMAP, [assumption]): Tuesday to Saturday, 18:00 to 00:30 the next morning. */
export const HOURS = { days: [2, 3, 4, 5, 6], open: 18 * 60, close: 30 }; // days: Date#getDay numbering, 0 = Sunday

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const PARIS = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Paris', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

/** Weekday (0 = Sunday) and minutes since midnight in Paris. @param {Date} date */
export function parisClock(date = new Date()) {
  const parts = Object.fromEntries(PARIS.formatToParts(date).map((p) => [p.type, p.value]));
  return { day: WEEKDAYS.indexOf(parts.weekday), minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

/**
 * @param {{ day: number, minutes: number }} clock
 * @returns {{ state: 'open' | 'closed', full: string, short: string }}
 */
export function tonight({ day, minutes }) {
  const yesterday = (day + 6) % 7;
  const openNow = (HOURS.days.includes(day) && minutes >= HOURS.open)
    || (HOURS.days.includes(yesterday) && minutes < HOURS.close); // the tail of last night's session
  if (openNow) return { state: 'open', full: 'Open now · until 00:30', short: 'Open' };
  if (HOURS.days.includes(day)) return { state: 'open', full: 'Open tonight · 18:00–00:30', short: 'Open' };
  return { state: 'closed', full: 'Closed tonight · back Tuesday 18:00', short: 'Closed' };
}

function render() {
  const s = tonight(parisClock());
  for (const el of document.querySelectorAll('[data-status]')) {
    el.dataset.state = s.state;
    const full = el.querySelector('[data-status-full]');
    const short = el.querySelector('[data-status-short]');
    if (full) full.textContent = s.full;
    if (short) short.textContent = s.short;
  }
}

if (typeof document !== 'undefined') {
  render();
  setInterval(render, 60_000); // the line turns at 18:00 and 00:30 without a reload
}
