// Numbers in Martian Mono, words in Schibsted Grotesk (DESIGN_SYSTEM.md principle 3): wraps every figure with
// its unit ("180.0 ml", "Ø 84.0 mm", "10°") in .num, and every [PLACEHOLDER: …] in .ph (text-secondary mono).
import { Fragment } from 'react';

const FIGURE = /(\[PLACEHOLDER:[^\]]*\])|((?:Ø )?\d+(?:\.\d+)?(?: ?(?:mm|ml|°))?)/g;

export function Measured({ text }: { text: string | readonly string[] }) {
  const source = typeof text === 'string' ? text : text.join(' ').replace(/ ([.,;:])/g, '$1');
  const out: Array<string | { kind: 'num' | 'ph'; value: string }> = [];
  let last = 0;
  for (const m of source.matchAll(FIGURE)) {
    if (m.index > last) out.push(source.slice(last, m.index));
    out.push({ kind: m[1] ? 'ph' : 'num', value: m[0] });
    last = m.index + m[0].length;
  }
  if (last < source.length) out.push(source.slice(last));
  return (
    <>
      {out.map((part, i) =>
        typeof part === 'string' ? <Fragment key={i}>{part}</Fragment> : <span key={i} className={part.kind}>{part.value}</span>,
      )}
    </>
  );
}
