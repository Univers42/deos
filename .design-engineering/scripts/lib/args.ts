// Minimal argv parser: positionals, --flag, --key value, --key=value, repeated keys become arrays.
export type Args = { _: string[]; [k: string]: string | boolean | string[] | undefined };

export function parseArgs(argv: string[], booleans: string[] = []): Args {
  const out: Args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--') { out._.push(...argv.slice(i + 1)); break; }
    if (!a.startsWith('--')) { out._.push(a); continue; }
    let key = a.slice(2);
    let val: string | boolean;
    const eq = key.indexOf('=');
    if (eq >= 0) { val = key.slice(eq + 1); key = key.slice(0, eq); }
    else if (key.startsWith('no-')) { key = key.slice(3); val = false; }
    else if (booleans.includes(key) || i + 1 >= argv.length || argv[i + 1].startsWith('--')) val = true;
    else val = argv[++i];
    const prev = out[key];
    if (prev === undefined) out[key] = val;
    else out[key] = ([] as string[]).concat(prev as any, String(val));
  }
  return out;
}

export const str = (v: unknown, d?: string): string | undefined => (typeof v === 'string' ? v : d);
export const num = (v: unknown, d: number): number => (typeof v === 'string' && v.trim() !== '' && !isNaN(Number(v)) ? Number(v) : d);
export const list = (v: unknown, d: string[] = []): string[] =>
  v === undefined || v === true ? d : (Array.isArray(v) ? v : [String(v)]).flatMap((s) => s.split(',')).map((s) => s.trim()).filter(Boolean);
/** '960x540' | '960×540' → [960, 540]. Throws on anything else, before a browser is launched. */
export const parseSize = (v: string): [number, number] => {
  const m = /^\s*(\d+)\s*[x×X]\s*(\d+)\s*$/.exec(v);
  if (!m || !+m[1] || !+m[2]) throw new Error(`--size must be WIDTHxHEIGHT in pixels (got "${v}")`);
  return [+m[1], +m[2]];
};
