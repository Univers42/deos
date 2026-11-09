// Copy from design/PAGE_SPECIFICATIONS.md, verbatim. Every measurement is formatted from riser.model.json
// (src/lib/model.ts) and checked against it by copy.test.ts; nothing numeric is typed here.
import { M, dia, ml, mm, GRADUATIONS } from '../lib/model.ts';

/** Part diameters (mm) from riser.model.json; src/lib/sizes.ts reads them, measuring riser.glb when the
 *  manifest predates them. Passed in so this module stays free of node:fs (client components import it). */
export type PartSizes = { lid: number; seal: number; plate: number; flange: number };

export const PH = {
  price: '[PLACEHOLDER: price; owner: client]',
  availability: '[PLACEHOLDER: availability date; owner: client]',
  hob: '[PLACEHOLDER: gas / electric / induction compatibility; owner: client]',
  weight: '[PLACEHOLDER: weight; owner: client]',
  warranty: '[PLACEHOLDER: warranty; owner: client]',
  dishwasher: '[PLACEHOLDER: dishwasher guidance; owner: client]',
  sealInterval: '[PLACEHOLDER: replacement interval; owner: client]',
  yield: '[PLACEHOLDER: yield from a full boiler; owner: client]',
  dose: '[PLACEHOLDER: recommended dose in grams; owner: client]',
  sparePrice: '[PLACEHOLDER: price]',
} as const;

const lines = GRADUATIONS.map((g) => g.ml);

export const NAV = [
  { href: '/brew/', label: 'How to brew', short: 'How to brew' },
  { href: '/care/', label: 'Care and parts', short: 'Care' },
  { href: '/#specification', label: 'Specification', short: 'Specification' },
] as const;

export const FOOTER = {
  line: 'A stovetop brewer you can see into.',
  disclosure:
    'Riser is a fictional product made to demonstrate DEOS. The brewer exists only as a 3D model: every measurement on this site is taken from that model, and nothing here is for sale.',
  credit: 'Renders and model made in Blender 5.2.2. Type: Schibsted Grotesk and Martian Mono (SIL Open Font Licence).',
  legal: '© 2026 Riser (demo).',
};

export const HERO = {
  title: 'A stovetop brewer you can see into.',
  deck: 'Steel below, borosilicate glass above. Turn it, take it apart, choose its finish, then scroll to watch the coffee climb the column.',
  cta: 'Register interest',
  link: 'How to brew',
  height: mm(M.height_mm),
  stageLabel: 'Riser, live 3D model',
  controls: { left: 'Turn left', right: 'Turn right', apart: 'Take it apart', together: 'Put it together', hint: 'Drag to turn' },
  finish: { body: 'Body', wood: 'Handle and knob' },
  price: { label: 'Price', value: PH.price, availLabel: 'Available', avail: PH.availability },
  live: { apart: 'Taken apart: five parts', together: 'Put together', turned: (a: string) => `Turned to ${a}` },
};

export const RISE = {
  title: 'Watch it rise.',
  steps: [
    { n: '01', name: 'Fill the boiler.', body: `Hot water up to the line under the brass valve: ${ml(M.boiler_fill_ml)}. Keep the valve dry so it can do its job.` },
    { n: '02', name: 'Level the coffee.', body: `Fill the funnel basket with ground coffee and level it with a finger; don't press it down. The basket holds ${ml(M.basket_volume_ml)}.` },
    { n: '03', name: 'Screw it shut and heat it.', body: 'Hold the collar, not the handle, to screw the glass chamber onto the boiler. Set it on a low to medium heat with the lid open.' },
    { n: '04', name: 'It rises.', body: 'Steam in the boiler pushes the water up through the coffee and out of the top of the column. Take it off the heat when it reaches the line you want.' },
  ],
  note: [
    `The lines are printed where ${lines.slice(0, -1).join(', ')} and ${lines.at(-1)} ml are. The glass holds ${ml(M.chamber_capacity_to_column_ml)} below the top of the column.`,
    'What a full boiler gives you:',
  ],
  noteYield: PH.yield,
  link: 'The full brewing guide',
};

export const PARTS = {
  title: 'Five parts. Every one unscrews.',
  lead: 'Nothing is glued. Each part is sold as a spare and drawn here at the size it is.',
  caption: 'Render — the five parts, lifted apart along the axis.',
  link: 'Care and spare parts',
  /** Numbers and names, top to bottom: the list, and the labels on the live stack (chapter 03). */
  names: [
    { n: '01', name: 'Lid and knob' },
    { n: '02', name: 'Glass chamber' },
    { n: '03', name: 'Seal and filter plate' },
    { n: '04', name: 'Funnel basket' },
    { n: '05', name: 'Boiler and valve' },
  ],
  list: (d: PartSizes) => {
    const meta = [
      { material: 'stainless steel; walnut or ash', size: dia(d.lid) },
      { material: `borosilicate glass, ${mm(M.glass_wall_mm)} wall; steel collar, rim and column; the handle`, size: dia(M.glass_outer_diameter_mm) },
      { material: 'silicone; perforated stainless steel', size: dia(d.seal) },
      { material: 'stainless steel', size: ml(M.basket_volume_ml) },
      { material: 'stainless steel; brass', size: `${ml(M.boiler_fill_ml)} to the valve` },
    ];
    return PARTS.names.map((p, i) => ({ ...p, ...meta[i] }));
  },
};

export const MATERIALS = {
  title: "Glass where you look. Steel where it's hot.",
  bodyGlass: 'The boiler and the collar are stainless steel: they stand over the flame. The upper chamber is borosilicate glass, held between two steel collars by a silicone seal you see as a blue line.',
  bodyHandle: 'The brass valve on the boiler lets steam out if the pressure ever climbs too high.',
  glassCaption: `Render — ${mm(M.glass_wall_mm)} borosilicate wall, the steel column, the lines at ${lines.slice(0, -1).join(', ')} and ${lines.at(-1)} ml.`,
  handleCaption: `Render — walnut handle on a steel ferrule, tilted ${M.handle_tilt_deg.toFixed(0)}°; the brass valve below.`,
};

export const SPEC = {
  title: 'Specification.',
  lead: 'Measured from the model this page shows.',
  rows: [
    { label: 'Height, assembled', value: mm(M.height_mm) },
    { label: 'Width, with handle', value: mm(M.width_with_handle_mm) },
    { label: 'Depth', value: mm(M.depth_mm) },
    { label: 'Boiler, at the base', value: dia(M.body_diameter_mm) },
    { label: 'Glass chamber', value: `${dia(M.glass_outer_diameter_mm)} outside, ${mm(M.glass_wall_mm)} wall, ${mm(M.glass_height_mm)} tall` },
    { label: 'Water, to the valve', value: ml(M.boiler_fill_ml) },
    { label: 'Funnel basket', value: ml(M.basket_volume_ml) },
    { label: 'Glass chamber, to the top of the column', value: ml(M.chamber_capacity_to_column_ml) },
    { label: 'Printed lines', value: `${lines.join(' · ')} ml` },
    { label: 'Parts', value: `${M.parts_count}, every one unscrews` },
    { label: 'Materials', value: 'stainless steel, borosilicate glass, silicone, brass, walnut or ash' },
    { label: 'Finishes', value: 'steel or graphite body; walnut or ash handle and knob' },
    { label: 'Hob', value: PH.hob },
    { label: 'Weight', value: PH.weight },
    { label: 'Warranty', value: PH.warranty },
  ],
};

export const CLOSING = {
  title: "Tell me when it's ready.",
  body: 'Leave an email and the finish you chose. This is a demo: nothing is stored or sent.',
  cta: 'Register interest',
};

export const BREW = {
  title: 'How to brew on the hob.',
  lede: 'Six steps. The glass shows you when to stop.',
  caption: 'Render — the brewer cut in half: water in the boiler up to the valve line, the funnel basket, the column.',
  labels: { water: `water, ${ml(M.boiler_fill_ml)}`, basket: 'funnel basket', column: 'column', glass: 'glass chamber' },
  stepsTitle: 'Steps',
  steps: [
    { n: '1', name: 'Grind.', body: ['A little coarser than for espresso, finer than for a filter. Dose:', PH.dose, '.'] },
    { n: '2', name: 'Fill the boiler.', body: [`Hot water to just under the brass valve: ${ml(M.boiler_fill_ml)}. Starting hot keeps the coffee from cooking on the flame.`] },
    { n: '3', name: 'Fill the basket.', body: ['Spoon the coffee in until it is level with the rim. Don\'t press it.'] },
    { n: '4', name: 'Close it.', body: ['Wipe the rim, then screw the glass chamber onto the boiler by the collar until the seal meets.'] },
    { n: '5', name: 'Heat it.', body: ['Low to medium heat, lid open. After a few minutes coffee appears at the top of the column.'] },
    { n: '6', name: 'Stop at the line.', body: ['When the stream turns pale and starts to sputter, take it off the heat. Stir in the glass and pour from the spout.'] },
  ],
  troubleTitle: 'If it goes wrong',
  trouble: [
    { q: 'Nothing comes up.', a: 'The basket may be packed too hard or ground too fine; empty it and fill it loosely.' },
    { q: 'It hisses from the collar.', a: 'The chamber is not screwed tight or the seal is worn; take it off the heat, let it cool, check the seal.' },
    { q: 'It tastes bitter.', a: 'Take it off the heat earlier, at the first pale stream.' },
  ],
  closingLink: 'Care and spare parts',
};

export const CARE = {
  title: 'Care and spare parts.',
  lede: 'Five parts, no glue. Rinse them, dry them apart, replace the seal when it hardens.',
  routineTitle: 'After each brew',
  routine: [
    ['Let it cool before you open it.'],
    ['Unscrew it by the collar and knock out the grounds.'],
    ['Rinse every part in warm water. Dishwasher:', PH.dishwasher, '.'],
    ['Dry the parts apart, so the seal and the threads dry too.'],
  ],
  sealTitle: 'The seal',
  seal: ['The blue silicone seal sits under the glass chamber with the filter plate. Replace it when it hardens, cracks or stops sealing:', PH.sealInterval, '.'],
  sealCaption: 'Render — the silicone seal and filter plate.',
  partsTitle: 'Spare parts',
  head: ['Part', 'Material', 'Size', 'Price'] as const,
  parts: (d: PartSizes) => [
    { part: 'Lid and knob', material: 'stainless steel, walnut or ash', size: dia(d.lid) },
    { part: 'Glass chamber with collar, rim and column', material: 'borosilicate glass, stainless steel', size: `${dia(M.glass_outer_diameter_mm)}, ${mm(M.glass_height_mm)} tall` },
    { part: 'Handle', material: 'walnut or ash on a steel ferrule', size: mm(M.handle_length_mm) },
    { part: 'Silicone seal', material: 'silicone', size: dia(d.seal) },
    { part: 'Filter plate', material: 'perforated stainless steel', size: dia(d.plate) },
    { part: 'Funnel basket', material: 'stainless steel', size: `${ml(M.basket_volume_ml)}, flange ${dia(d.flange)}` },
    { part: 'Boiler with valve', material: 'stainless steel, brass', size: `${ml(M.boiler_fill_ml)} to the valve` },
  ],
};

export const REGISTER = {
  title: 'Register interest.',
  lede: "Riser isn't on sale. Leave an email and the finish you want, and you'd be told when it is.",
  email: 'Email',
  error: 'Enter an email address like name@example.com.',
  submit: 'Register interest',
  busy: 'Registering…',
  note: 'Demo: this form sends and stores nothing.',
  done: 'Registered.',
  doneBody: (finish: string, email: string) => `${finish}, noted for ${email}. This is a demo, so nothing was stored or sent.`,
  back: 'Back to Riser',
};

// Not in PAGE_SPECIFICATIONS.md: the plainest possible wording, and the link text of the register success state.
export const NOT_FOUND = {
  title: 'Page not found.',
  link: 'Back to Riser',
};
