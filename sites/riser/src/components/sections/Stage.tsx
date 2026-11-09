// The film root (contracts/home.md § 00b) wraps chapters 01–04. 01 The stage's markup order is the focus order:
// h1 + deck → stage (+ controls) → finish → price → actions. The stage is one grid item that becomes the sticky
// film canvas once `.is-film` is set (RiserStage); every chapter keeps its own section, heading and text.
import Link from 'next/link';
import { HERO } from '@/content/copy';
import { ALL_FINISHES } from '@/content/finishes';
import { explodedId, posterId } from '@/content/assets';
import { imageSet, imageSets } from '@/lib/images';
import { nodeCentre, readGltf } from '@/lib/glb';
import { GRADUATIONS } from '@/lib/model';
import { heroOverlay } from '@/lib/stage';
import { RiserStage } from '../motion/RiserStage';
import { FinishRadios } from '../ui/FinishRadios';
import { Measured } from '../ui/Measured';
import { RegisterLink } from '../ui/RegisterLink';
import { Materials } from './Materials';
import { Parts } from './Parts';
import { WatchItRise } from './WatchItRise';

export function ScrollFilm() {
  const exploded = imageSets(ALL_FINISHES.map(explodedId));
  const stills = { ...imageSets(ALL_FINISHES.map(posterId)), ...exploded };
  const gltf = readGltf();
  const overlay = heroOverlay(Object.fromEntries(GRADUATIONS.map((g) => [g.ml, nodeCentre(gltf, `tick_${g.ml}`)])));

  return (
    <div className="film" data-film-root>
      <div className="hero__intro">
        <h1 className="h1">{HERO.title}</h1>
        <p className="deck">{HERO.deck}</p>
      </div>
      <RiserStage stills={stills} overlay={overlay} />
      <div className="hero__config">
        <FinishRadios />
        <p className="price">
          <span className="price__item">{HERO.price.label} <Measured text={HERO.price.value} /></span>
          <span aria-hidden="true"> · </span>
          <span className="price__item">{HERO.price.availLabel} <Measured text={HERO.price.avail} /></span>
        </p>
        <div className="actions">
          <RegisterLink className="button">{HERO.cta}</RegisterLink>
          <Link className="link" href="/brew/">{HERO.link}</Link>
        </div>
      </div>
      <WatchItRise brew={imageSet('brew-150')} overlay={overlay} />
      <Parts stills={exploded} />
      <Materials />
    </div>
  );
}
