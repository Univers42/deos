// The four finishes (PAGE_SPECIFICATIONS.md § Home 1b, § Register interest). Material values live in
// riser.model.json; this file only names them and carries them in the URL (`?body=…&wood=…`).

export const BODIES = [
  { id: 'steel', label: 'Steel' },
  { id: 'graphite', label: 'Graphite' },
] as const;
export const WOODS = [
  { id: 'walnut', label: 'Walnut' },
  { id: 'ash', label: 'Ash' },
] as const;

export type Body = (typeof BODIES)[number]['id'];
export type Wood = (typeof WOODS)[number]['id'];
export type Finish = { body: Body; wood: Wood };

export const DEFAULT_FINISH: Finish = { body: 'steel', wood: 'walnut' };

const isBody = (v: string | null): v is Body => BODIES.some((b) => b.id === v);
const isWood = (v: string | null): v is Wood => WOODS.some((w) => w.id === v);

/** Reads `?body=&wood=`; an invalid or missing value falls back to steel / walnut (contracts/pages.md). */
export function parseFinish(search: string): Finish {
  const q = new URLSearchParams(search);
  const body = q.get('body');
  const wood = q.get('wood');
  return { body: isBody(body) ? body : DEFAULT_FINISH.body, wood: isWood(wood) ? wood : DEFAULT_FINISH.wood };
}

export const finishQuery = (f: Finish) => `?body=${f.body}&wood=${f.wood}`;

/** "Steel and walnut", "Graphite and ash" … (PAGE_SPECIFICATIONS.md, Finish in words). */
export function finishWords(f: Finish): string {
  const body = BODIES.find((b) => b.id === f.body)!.label;
  return `${body} and ${f.wood}`;
}

export const ALL_FINISHES: Finish[] = BODIES.flatMap((b) => WOODS.map((w) => ({ body: b.id, wood: w.id })));
