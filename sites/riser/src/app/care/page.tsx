// Care and spare parts (PAGE_SPECIFICATIONS.md § Care and spare parts; contracts/pages.md § /care/): the routine,
// the seal (a crop of the exploded still, the same file), every spare part in a real table, the closing band.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { CARE, PH } from '@/content/copy';
import { explodedAlt } from '@/content/assets';
import { DEFAULT_FINISH } from '@/content/finishes';
import { ClosingBand } from '@/components/ui/Shell';
import { Measured } from '@/components/ui/Measured';
import { Picture } from '@/components/ui/Picture';
import { nodeCentre, readGltf } from '@/lib/glb';
import { imageSet } from '@/lib/images';
import { sealOnExploded } from '@/lib/section';
import { partSizes } from '@/lib/sizes';

export const metadata: Metadata = { title: 'Care and spare parts', description: CARE.lede, alternates: { canonical: '/care/' } };

export default function Care() {
  const still = imageSet('exploded-steel-walnut');
  const gltf = readGltf();
  const [sx, sy] = sealOnExploded((name) => nodeCentre(gltf, name));
  return (
    <>
      <section className="page-intro page-intro--text grid" aria-labelledby="care-title">
        <div className="page-intro__text">
          <h1 id="care-title" className="h1">{CARE.title}</h1>
          <p className="deck">{CARE.lede}</p>
        </div>
      </section>

      <section className="method grid" aria-labelledby="routine-title">
        <h2 id="routine-title" className="h2 method__title">{CARE.routineTitle}</h2>
        <ol className="method__list">
          {CARE.routine.map((r, i) => (
            <li key={i} className="method__row">
              <span className="step-n">{i + 1}</span>
              <p><Measured text={r} /></p>
            </li>
          ))}
        </ol>
      </section>

      <section className="seal grid" aria-labelledby="seal-title">
        <div className="seal__text">
          <h2 id="seal-title" className="h2">{CARE.sealTitle}</h2>
          <p><Measured text={CARE.seal} /></p>
        </div>
        {still && (
          <figure className="seal__figure">
            {/* the seal plate's projection on the exploded still centres a 2.5× crop of that file */}
            <div className="crop" style={{ '--cx': sx, '--cy': sy } as CSSProperties}>
              <Picture set={still} alt={explodedAlt(DEFAULT_FINISH)} sizes="(min-width: 1024px) 110vw, 250vw" />
            </div>
            <figcaption className="caption">{CARE.sealCaption}</figcaption>
          </figure>
        )}
      </section>

      <section className="spares grid" aria-labelledby="spares-title">
        <h2 id="spares-title" className="h2 method__title">{CARE.partsTitle}</h2>
        <table className="spares__table">
          <caption className="visually-hidden">{CARE.partsTitle}</caption>
          <thead>
            <tr>
              {CARE.head.map((h) => <th key={h} scope="col">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {CARE.parts(partSizes()).map((p) => (
              <tr key={p.part}>
                <th scope="row">{p.part}</th>
                {/* one child per cell: on phones the cell is a two-column label–value grid */}
                <td data-label={CARE.head[1]}><span>{p.material}</span></td>
                <td data-label={CARE.head[2]}><span><Measured text={p.size} /></span></td>
                <td data-label={CARE.head[3]}><span className="ph">{PH.sparePrice}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <ClosingBand />
    </>
  );
}
