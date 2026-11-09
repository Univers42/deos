// 03 Parts (contracts/home.md § 03). With the film: no band, no still; the text holds in columns 1–5 while the
// live stack lifts apart on the right, each part labelled, and the moving part's number turns cobalt.
// Without it: the one sunken band, the exploded still of the chosen finish and the numbered list.
// No controls on the sunken band (control boundary contrast is 2.92 on sunken, DESIGN_SYSTEM.md).
import Link from 'next/link';
import { PARTS } from '@/content/copy';
import type { StillId } from '@/content/assets';
import type { ImageSet } from '@/lib/images';
import { partSizes } from '@/lib/sizes';
import { TextReveal } from '../motion/text-reveal/TextReveal';
import { FinishStill } from '../ui/FinishStill';
import { Measured } from '../ui/Measured';

export function Parts({ stills }: { stills: Partial<Record<StillId, ImageSet>> }) {
  return (
    <section id="parts" className="parts" aria-labelledby="parts-title" data-film="parts">
      <div className="grid parts__grid">
        <figure className="parts__figure">
          <FinishStill kind="exploded" stills={stills} sizes="(min-width: 1024px) 55vw, 100vw" />
          <figcaption className="caption"><Measured text={PARTS.caption} /></figcaption>
        </figure>
        <div className="parts__words" data-film-text="parts">
          <TextReveal as="h2" id="parts-title" className="h2">{PARTS.title}</TextReveal>
          <p className="parts__lead">{PARTS.lead}</p>
          <ol className="parts__list">
            {PARTS.list(partSizes()).map((p) => (
              <li key={p.n} className="parts__row" data-part-row>
                <span className="parts__n">{p.n}</span>
                <h3 className="parts__name">{p.name}</h3>
                <p className="parts__meta">
                  {p.material} · {p.size}
                </p>
              </li>
            ))}
          </ol>
          <Link className="link" href="/care/">{PARTS.link}</Link>
        </div>
      </div>
    </section>
  );
}
