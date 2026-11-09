// How to brew (PAGE_SPECIFICATIONS.md § How to brew; contracts/pages.md § /brew/): the cutaway with its four
// labels, six steps, what to do when it goes wrong, the closing band. No WebGL, no scroll moments.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BREW } from '@/content/copy';
import { ALT } from '@/content/assets';
import { ClosingBand } from '@/components/ui/Shell';
import { Measured } from '@/components/ui/Measured';
import { Picture } from '@/components/ui/Picture';
import { nodeCentre, readGltf } from '@/lib/glb';
import { imageSets } from '@/lib/images';
import { callouts } from '@/lib/section';

export const metadata: Metadata = { title: 'How to brew', description: BREW.lede, alternates: { canonical: '/brew/' } };

export default function Brew() {
  const still = imageSets(['section']).section ?? null; // imageSets logs a still that is not rendered yet
  const gltf = readGltf();
  const labels = callouts((name) => nodeCentre(gltf, name)[1]);
  return (
    <>
      <section className={still ? 'page-intro grid' : 'page-intro page-intro--text grid'} aria-labelledby="brew-title">
        <div className="page-intro__text">
          <h1 id="brew-title" className="h1">{BREW.title}</h1>
          <p className="deck">{BREW.lede}</p>
        </div>
        {still && (
          <figure className="page-intro__figure">
            <div className="cutaway">
              <Picture set={still} alt={ALT.section} sizes="(min-width: 1024px) 50vw, 100vw" />
              <div className="callouts" aria-hidden="true">
                {labels.map((l) => (
                  <span key={l.key} className="callout" data-side={l.side} style={{ '--x': l.at[0], '--y': l.at[1] } as CSSProperties}>
                    <span className="callout__marker">{l.n}</span>
                    <span className="callout__text">{l.text}</span>
                  </span>
                ))}
              </div>
            </div>
            {/* phone: the labels as a key to the numbered markers */}
            <ol className="callout-key">
              {labels.map((l) => (
                <li key={l.key}>
                  <span className="callout-key__n">{l.n}</span> <Measured text={l.text} />
                </li>
              ))}
            </ol>
            <figcaption className="caption">{BREW.caption}</figcaption>
          </figure>
        )}
      </section>

      <section className="method grid" aria-labelledby="steps-title">
        <h2 id="steps-title" className="h2 method__title">{BREW.stepsTitle}</h2>
        <ol className="method__list">
          {BREW.steps.map((s) => (
            <li key={s.n} className="method__row">
              <span className="step-n">{s.n}</span>
              <h3 className="h3">{s.name}</h3>
              <p><Measured text={s.body} /></p>
            </li>
          ))}
        </ol>
      </section>

      <section className="method grid" aria-labelledby="trouble-title">
        <h2 id="trouble-title" className="h2 method__title">{BREW.troubleTitle}</h2>
        <dl className="method__list">
          {BREW.trouble.map((t) => (
            <div key={t.q} className="method__row method__row--dl">
              <dt className="h3">{t.q}</dt>
              <dd>{t.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ClosingBand>
        <Link className="link" href="/care/">{BREW.closingLink}</Link>
      </ClosingBand>
    </>
  );
}
