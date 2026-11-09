// The readout of the signature "Pale to dark" (contracts/home.md §03; ACCEPTANCE_CRITERIA C2).
// The camera path is the render's own (ASSET_PLAN "seq-flight"): u = scroll progress, e = ½ − ½cos(πu),
// x = −0.66 + 1.32e metres, glasses at −0.60 + 0.24k. The nearest glass is k = round((x + 0.60) ÷ 0.24), clamped to 0–5.

/** The six glasses of the flight, in order. pct = round(100 × candle_through_12cl) from design/assets/facts.json. */
export const FLIGHT = [
  { no: '01', name: 'Clairette, Languedoc', pct: 93 },
  { no: '06', name: 'Muscat à petits grains, Roussillon', pct: 79 },
  { no: '08', name: 'Grenache gris, Roussillon', pct: 68 },
  { no: '10', name: 'Cinsault, Provence', pct: 64 },
  { no: '13', name: 'Gamay, Beaujolais', pct: 37 },
  { no: '18', name: 'Mourvèdre, Bandol', pct: 8 },
];

/** Index (0–5) of the glass nearest the camera at scroll progress u (0–1). @param {number} u */
export function nearestGlass(u) {
  const e = 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, u)));
  const x = -0.66 + 1.32 * e;
  return Math.min(FLIGHT.length - 1, Math.max(0, Math.round((x + 0.6) / 0.24)));
}

/** @param {number} k */
export function readoutText(k) {
  const g = FLIGHT[k];
  return `No. ${g.no} · ${g.name} · ${g.pct}% of the candle comes through`;
}
