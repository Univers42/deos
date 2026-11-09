// beer-lambert.js — DEOS recipe light-through-liquid. The colour maths of a liquid lit from behind, free of three.js
// so `node --test` covers it and the static fallback can use it. Source: sites/verre (blender/verre.py `transmit`,
// `luminous_through`, `blackbody_rgb`; site/motion/flight-3d.js `blackbody`). All colours are LINEAR sRGB (Rec.709).

/**
 * Beer–Lambert: the share of each channel that crosses `path` metres of a medium with absorption `sigma` (1/m).
 * The same σ drives the Cycles volume (absorption density) and the live material, so the two agree by construction.
 * @param {readonly number[]} sigma  per-channel absorption coefficient, 1/m
 * @param {number} path  metres of liquid the light crosses
 */
export const transmittance = (sigma, path) => sigma.map((s) => Math.exp(-s * path));

/**
 * three.js `attenuationColor` + `attenuationDistance` for σ. The shader recovers the coefficient as
 * −log(attenuationColor) / attenuationDistance (three 0.187 transmission_pars_fragment.glsl.js:162), so any distance
 * is exact, but the colour must stay well above 0. Pass the liquid's own light path as `distance`: the colour is then
 * the transmittance itself (≥ 0.002 for the darkest red wine), never a value that rounds or floors to 0.
 * With distance 1 m, exp(−σ) is < 1e-6 for σ > 13.8/m: rounding it to 6 decimals or flooring it at 1e-6 silently
 * caps every darker channel at σ = 13.8/m (beer-lambert.test.mjs shows the damage).
 * @param {readonly number[]} sigma  1/m
 * @param {number} distance  metres; use the path the light crosses
 * @returns {{ attenuationColor: number[], attenuationDistance: number }}  linear RGB
 */
export const attenuation = (sigma, distance) => ({
  attenuationColor: sigma.map((s) => Math.max(Math.exp(-s * distance), 1e-6)),
  attenuationDistance: distance,
});

/**
 * Share of a light's luminance (Rec.709 Y) that passes through `path` metres: the number a readout can state
 * ("8% of the candle comes through"). verre.py luminous_through().
 * @param {readonly number[]} sigma
 * @param {number} path
 * @param {readonly number[]} light  linear RGB of the light behind the liquid
 */
export function luminousThrough(sigma, path, light) {
  const wy = [0.2126, 0.7152, 0.0722];
  const t = transmittance(sigma, path);
  let num = 0;
  let den = 0;
  for (let i = 0; i < 3; i++) {
    num += wy[i] * light[i] * t[i];
    den += wy[i] * light[i];
  }
  return num / den;
}

/**
 * Linear sRGB of a blackbody at `kelvin`, max channel 1: the CIE 1931 multi-lobe Gaussian fit (Wyman, Sloan &
 * Shirley 2013) and the XYZ → sRGB matrix, as verre.py blackbody_rgb(), so the white balance matches the renders'.
 * @param {number} kelvin
 */
export function blackbody(kelvin) {
  const g = (x, mu, s1, s2) => Math.exp(-0.5 * ((x - mu) / (x < mu ? s1 : s2)) ** 2);
  let X = 0, Y = 0, Z = 0;
  for (let lam = 380; lam <= 780; lam += 5) {
    const m = lam * 1e-9;
    const b = 1 / (m ** 5 * (Math.exp(1.4388e-2 / (m * kelvin)) - 1));
    X += b * (1.056 * g(lam, 599.8, 37.9, 31.0) + 0.362 * g(lam, 442.0, 16.0, 26.7) - 0.065 * g(lam, 501.1, 20.4, 26.2));
    Y += b * (0.821 * g(lam, 568.8, 46.9, 40.5) + 0.286 * g(lam, 530.9, 16.3, 31.1));
    Z += b * (1.217 * g(lam, 437.0, 11.8, 36.0) + 0.681 * g(lam, 459.0, 26.0, 13.8));
  }
  const v = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z]
    .map((c) => Math.max(0, c));
  const k = Math.max(...v);
  return v.map((c) => c / k);
}

/**
 * Camera white balance: divide a light by the white point's colour, then renormalise to max 1 (what Cycles' white
 * balance does to every light; flight-3d.js `balanced`).
 * @param {readonly number[]} rgb  linear
 * @param {number} whiteK  the white point, kelvin
 */
export function whiteBalance(rgb, whiteK) {
  const w = blackbody(whiteK);
  const c = rgb.map((v, i) => v / w[i]);
  const k = Math.max(...c);
  return c.map((v) => v / k);
}

/** Linear → sRGB-encoded 0–255 (the IEC 61966-2-1 transfer function), for CSS or a 2D canvas. @param {number} c */
export const toSrgb8 = (c) => {
  const x = Math.min(1, Math.max(0, c));
  return Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055));
};
