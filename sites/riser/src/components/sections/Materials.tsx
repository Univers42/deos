// 04 Materials up close (contracts/home.md § 04). With the film: two 100svh halves; the glass (text 1–5) as the
// camera rises over the rim, then the handle (text 8–12) with the finish radios repeated in a compact row.
// Without it: the two detail renders, asymmetric 7 + 5 then 5 + 7, no frames. The body copy is the verbatim
// paragraph, split after its second sentence between the halves.
import { MATERIALS } from '@/content/copy';
import { ALT } from '@/content/assets';
import { imageSet } from '@/lib/images';
import { TextReveal } from '../motion/text-reveal/TextReveal';
import { FinishRadios } from '../ui/FinishRadios';
import { Picture } from '../ui/Picture';

export function Materials() {
  const glass = imageSet('detail-glass');
  const handle = imageSet('detail-handle');
  return (
    <section id="materials" className="materials" aria-labelledby="materials-title">
      <div className="grid materials__half materials__half--glass" data-film="glass">
        <div className="materials__text" data-film-text="glass">
          <TextReveal as="h2" id="materials-title" className="h2 materials__title">{MATERIALS.title}</TextReveal>
          <p className="materials__body">{MATERIALS.bodyGlass}</p>
        </div>
        {glass && (
          <figure className="materials__glass">
            <Picture set={glass} alt={ALT['detail-glass']} sizes="(min-width: 1024px) 55vw, 100vw" />
            <figcaption className="caption">{MATERIALS.glassCaption}</figcaption>
          </figure>
        )}
      </div>
      <div className="grid materials__half materials__half--handle" data-film="handle">
        <div className="materials__text materials__text--handle" data-film-text="handle">
          <p className="materials__body">{MATERIALS.bodyHandle}</p>
          <div className="materials__finish">
            <FinishRadios names={{ body: 'body-materials', wood: 'wood-materials' }} />
          </div>
        </div>
        {handle && (
          <figure className="materials__handle">
            <Picture set={handle} alt={ALT['detail-handle']} sizes="(min-width: 1024px) 55vw, 100vw" />
            <figcaption className="caption">{MATERIALS.handleCaption}</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
