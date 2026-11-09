// Project content, transcribed from design/PAGE_SPECIFICATIONS.md (approved). Fictional demo brand:
// places and years are fiction; dimensions are facts of the 3D models (design/assets/blender/scenes.py);
// sun figures are computed (src/lib/sun.ts) and pinned by src/lib/sun.test.ts.

export type ImageId =
  | 'pavilion-wide' | 'pavilion-tall' | 'pavilion-detail'
  | 'terraces-wide' | 'terraces-tall' | 'terraces-detail'
  | 'chapel-wide' | 'chapel-tall' | 'chapel-detail'
  | 'study-wide' | 'study-tall'
  | 'sunstudy-morning-wide' | 'sunstudy-noon-wide' | 'sunstudy-dusk-wide';

export type Project = {
  slug: string;
  name: string;
  thesis: string;
  place: string;
  latitude: number;
  year: number;
  programme: string;
  hour: string;
  materials: string;
  dimensions: string[];
  text: [string, string];
  lightNote: string;
  hero: { wide: ImageId; tall: ImageId; alt: string; caption: string };
  second: { id: ImageId; alt: string; caption: string };
};

export const projects: Project[] = [
  {
    slug: 'hald-pavilion',
    name: 'Hald Pavilion',
    thesis: 'A roof, a pool, and the evening arriving twice.',
    place: 'Jutland, Denmark',
    latitude: 56.1,
    year: 2025,
    programme: 'Retreat and gathering room',
    hour: 'Blue hour',
    materials: 'Board-marked concrete, oak, glass',
    dimensions: ['Roof 32 × 11 m, 380 mm slab', '14 columns a side, 13 bays of 2.3 m', 'Glass room 18 × 6.2 m', 'Pool 34 × 7 m'],
    text: [
      'The pavilion is one roof. Fourteen columns on each side carry a 380 mm slab across a glass room, a bench and a long table. Nothing else stands above the plinth.',
      'The pool lies south of the room. In the morning it throws light up onto the ceiling; at dusk it doubles the lit room, so the building is seen twice from the meadow.',
    ],
    lightNote: 'At 56.1° N the equinox sun stands 33.9° at noon and reaches 2.4 m past the glass. At the June solstice (57.3°) it stops 0.55 m short of it.',
    hero: {
      wide: 'pavilion-wide',
      tall: 'pavilion-tall',
      alt: 'Rendered study of a long concrete pavilion at blue hour; its lit room and slender columns are doubled in a reflecting pool, with spruce forest behind.',
      caption: 'Study — Hald Pavilion, Jutland · blue hour, room lit · board-marked concrete, oak, glass',
    },
    second: { id: 'pavilion-detail', alt: 'Rendered study from inside the glass room at dusk: the lit ceiling, the column row and the pool beyond the glass.', caption: 'Study — Hald Pavilion · inside the glass room at dusk · 14 columns a side at 2.3 m' },
  },
  {
    slug: 'lyso-library',
    name: 'Lysø Library',
    thesis: 'A library that steps down to the lake.',
    place: 'Funen, Denmark',
    latitude: 55.3,
    year: 2024,
    programme: 'Public library and reading terraces',
    hour: 'Dusk',
    materials: 'Board-marked concrete, glass',
    dimensions: ['Six terraces, 3.2 m deep, each 0.38 m lower', 'Stack tower 6 × 6 × 9 m', 'Four light slots, 6.5 m tall'],
    text: [
      'Six terraces fall to the water like a shallow amphitheatre. Each step is a reading room with a glass front a little over half a metre tall, low enough to sit at, high enough to keep the wind out.',
      'The stacks live in the tower. After closing, its four slots stay lit, and the lake keeps a second copy of them.',
    ],
    lightNote: 'At 55.3° N the June sun sets in the north-west behind the forest, and the lake holds the glow; the sky stays in nautical twilight all night, because the sun never sinks more than 11.3° below the horizon.',
    hero: {
      wide: 'terraces-wide',
      tall: 'terraces-tall',
      alt: 'Rendered study of concrete terraces stepping down into a still lake at dusk; a tower with four lit slots is reflected in the water, spruce forest behind.',
      caption: 'Study — Lysø Library, Funen · dusk, sun 2° above the horizon · board-marked concrete, glass',
    },
    second: { id: 'terraces-detail', alt: 'Rendered study low along the terraces at dusk: lit glass fronts lead the eye down the steps to the lake.', caption: 'Study — Lysø Library · along the terraces at dusk · each 0.38 m lower' },
  },
  {
    slug: 'saltholm-chapel',
    name: 'Saltholm Chapel',
    thesis: 'One slot, one blade of sun.',
    place: 'Saltholm, Denmark',
    latitude: 55.6,
    year: 2023,
    programme: 'Chapel for about 50',
    hour: 'Morning',
    materials: 'Limewash, stone, oak',
    dimensions: ['Room 8 × 18 m, 11 m tall', 'One 0.6 m slot in the east wall', 'One 0.6 m skylight along the west wall', 'Six oak pews of 4.4 m'],
    text: [
      'The chapel is a single tall room. Its only views are of the sky: a slot in the wall and a skylight above the west wall, so the light that enters is always moving.',
      'Through the morning the slot draws a line of sun across the pews and up the opposite wall. The skylight washes the limewash with an even, northern grey.',
    ],
    lightNote: 'At 55.6° N the equinox sun reaches 34.4° at noon and the June sun 57.8°. Through the morning, with the sun in the east, the blade of light crosses the room and climbs the west wall.',
    hero: {
      wide: 'chapel-wide',
      tall: 'chapel-tall',
      alt: 'Rendered study of a tall limewashed chapel interior; a narrow vertical slot of daylight in the right wall and a skylight wash on the left, oak pews below.',
      caption: 'Study — Saltholm Chapel · morning, one slot of sun · limewash, stone, oak',
    },
    second: { id: 'chapel-detail', alt: 'Rendered study from the west wall back toward the slot: a blade of morning sun crosses the oak pews.', caption: 'Study — Saltholm Chapel · from the west wall · a 0.6 m slot, morning' },
  },
];

export const projectBySlug = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string): Project => projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
