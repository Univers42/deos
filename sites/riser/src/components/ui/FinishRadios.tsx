'use client';
// Finish: two native radio groups in fieldsets, styled as 28 px material swatches with a text label
// (DESIGN_SYSTEM.md § Components, never colour alone). Changing one updates the stage, the URL and every
// "Register interest" link, and is announced as "Graphite and ash".
import { useState } from 'react';
import { HERO } from '@/content/copy';
import { BODIES, finishWords, WOODS, type Finish } from '@/content/finishes';
import { useFinish } from '../FinishProvider';

export function FinishRadios({ names = { body: 'body', wood: 'wood' } }: { names?: { body: string; wood: string } }) {
  const { finish, setFinish } = useFinish();
  const [said, setSaid] = useState('');
  const choose = (next: Finish) => {
    setFinish(next);
    setSaid(finishWords(next));
  };

  return (
    <div className="finish">
      <fieldset className="finish__group">
        <legend className="finish__legend">{HERO.finish.body}</legend>
        <div className="finish__options">
          {BODIES.map((b) => (
            <label key={b.id} className="swatch">
              <input className="swatch__input" type="radio" name={names.body} value={b.id} checked={finish.body === b.id} onChange={() => choose({ ...finish, body: b.id })} />
              <span className="swatch__chip" data-material={b.id} aria-hidden="true" />
              <span className="swatch__label">{b.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="finish__group">
        <legend className="finish__legend">{HERO.finish.wood}</legend>
        <div className="finish__options">
          {WOODS.map((w) => (
            <label key={w.id} className="swatch">
              <input className="swatch__input" type="radio" name={names.wood} value={w.id} checked={finish.wood === w.id} onChange={() => choose({ ...finish, wood: w.id })} />
              <span className="swatch__chip" data-material={w.id} aria-hidden="true" />
              <span className="swatch__label">{w.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <p className="visually-hidden" aria-live="polite">{said}</p>
    </div>
  );
}
