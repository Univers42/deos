// 02 Watch it rise (contracts/home.md § 02), the film's chapter 02. With the film: the camera comes down to the
// printed lines over steps 01–03, and step 04 owns a 140svh track whose progress fills the glass (RiserCanvas).
// Without it (no JS, reduced motion, Save-Data, no WebGL2, or before the first frame): no pin, no track; the
// 150 ml still with its four line labels and the steps in flow.
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { RISE } from '@/content/copy';
import { ALT } from '@/content/assets';
import type { ImageSet } from '@/lib/images';
import { readout, RISE_MAX_ML } from '@/lib/model';
import { overlayVars, type Overlay } from '@/lib/stage';
import { TextReveal } from '../motion/text-reveal/TextReveal';
import { Measured } from '../ui/Measured';
import { Picture } from '../ui/Picture';

export function WatchItRise({ brew, overlay }: { brew: ImageSet | null; overlay: Overlay }) {
  const steps = RISE.steps.slice(0, 3);
  const last = RISE.steps[3];
  return (
    <section id="rise" className="rise" aria-labelledby="rise-title">
      <div className="grid rise__grid">
        {brew && (
          <figure className="rise__still">
            <div className="still-frame" style={overlayVars(overlay) as CSSProperties}>
              <Picture set={brew} alt={ALT['brew-150']} sizes="(min-width: 1024px) 57vw, 100vw" className="still-frame__img" />
              <div className="ticks" aria-hidden="true">
                <p className="readout">{readout(RISE_MAX_ML)}</p>
                {overlay.ticks.map((t) => (
                  <span key={t.ml} className="tick" data-passed={t.ml <= RISE_MAX_ML ? '' : undefined} style={{ '--x': `var(--tick-${t.ml}-x)`, '--y': `var(--tick-${t.ml}-y)` } as CSSProperties}>
                    <span className="tick__label">{t.ml} ml</span>
                  </span>
                ))}
              </div>
            </div>
          </figure>
        )}
        <div className="rise__text" data-film-text="rise">
          <TextReveal as="h2" id="rise-title" className="h2 rise__title">{RISE.title}</TextReveal>
          <ol className="rise__steps">
            {steps.map((s) => (
              <li key={s.n} className="rise__step" data-film-step>
                <span className="step-n">{s.n}</span>
                <h3 className="h3">{s.name}</h3>
                <p><Measured text={s.body} /></p>
              </li>
            ))}
            <li id="rise-track" className="rise__step rise__step--track">
              <div className="rise__sticky" data-rise-sticky>
                <span className="step-n">{last.n}</span>
                <h3 className="h3">{last.name}</h3>
                <p>{last.body}</p>
              </div>
            </li>
          </ol>
          <div className="rise__after">
            <p className="note">
              <Measured text={RISE.note[0]} /> {RISE.note[1]} <span className="ph">{RISE.noteYield}</span>.
            </p>
            <Link className="link" href="/brew/">{RISE.link}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
