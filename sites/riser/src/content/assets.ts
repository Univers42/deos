// Stills from design/assets/blender/riser.py (ASSET_PLAN.md). Alt texts are copied verbatim from the asset
// ledger; a mismatch is fixed there, never here. Sizes are the planned render resolutions.
import { type Finish, finishWords } from './finishes.ts';

export type StillId =
  | `poster-${Finish['body']}-${Finish['wood']}`
  | `exploded-${Finish['body']}-${Finish['wood']}`
  | 'brew-150'
  | 'detail-glass'
  | 'detail-handle'
  | 'section';

export const STILL_SIZE: Record<'square' | 'wide', { width: number; height: number }> = {
  square: { width: 1600, height: 1600 },
  wide: { width: 1600, height: 1000 },
};

export const sizeOf = (id: StillId) => (id === 'detail-glass' || id === 'detail-handle' ? STILL_SIZE.wide : STILL_SIZE.square);

const POSTER_ALT: Record<`${Finish['body']}-${Finish['wood']}`, string> = {
  'steel-walnut':
    'Riser stovetop brewer in satin steel with a walnut handle and knob: a steel boiler with a brass valve below, a clear glass chamber with four printed lines above, joined by a blue silicone seal.',
  'steel-ash':
    'Riser stovetop brewer in satin steel with a pale ash handle and knob: a steel boiler with a brass valve below, a clear glass chamber with four printed lines above, joined by a blue silicone seal.',
  'graphite-walnut':
    'Riser stovetop brewer in dark graphite steel with a walnut handle and knob, a clear glass chamber with four printed lines above, joined by a blue silicone seal.',
  'graphite-ash':
    'Riser stovetop brewer in dark graphite steel with a pale ash handle and knob, a clear glass chamber with four printed lines above, joined by a blue silicone seal.',
};

export const posterId = (f: Finish): StillId => `poster-${f.body}-${f.wood}`;
export const explodedId = (f: Finish): StillId => `exploded-${f.body}-${f.wood}`;

export const posterAlt = (f: Finish) => POSTER_ALT[`${f.body}-${f.wood}`];
export const explodedAlt = (f: Finish) =>
  `The Riser brewer taken apart along its axis, from the bottom: the boiler with its brass valve, the funnel basket, the blue seal with the filter plate, the glass chamber with its collar and handle, and the lid with its knob. (${finishWords(f)})`;

export const ALT = {
  'brew-150': 'The glass chamber filled with coffee up to the 150 ml line, with the 50, 100, 150 and 200 ml lines printed on the glass.',
  'detail-glass': 'Close-up of the glass chamber: the thin glass wall, the steel column inside it, coffee part way up and the printed lines.',
  'detail-handle': 'Close-up of the walnut handle on its steel ferrule, tilted slightly upward, with the brass safety valve on the boiler below.',
  section: 'The brewer cut in half: water in the boiler up to the valve, the funnel basket above it, and the steel column rising into the empty glass chamber.',
} as const;
