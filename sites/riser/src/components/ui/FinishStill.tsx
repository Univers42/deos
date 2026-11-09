'use client';
// A still that follows the chosen finish: the parts band (exploded-{body}-{wood}) and the register page
// (poster-{body}-{wood}). The swap is instant: a new <picture>, no transition.
import { explodedAlt, explodedId, posterAlt, posterId, type StillId } from '@/content/assets';
import type { ImageSet } from '@/lib/images';
import { useFinish } from '../FinishProvider';
import { Picture } from './Picture';

type Props = { kind: 'poster' | 'exploded'; stills: Partial<Record<StillId, ImageSet>>; sizes: string; className?: string; priority?: boolean; eager?: boolean };

export function FinishStill({ kind, stills, sizes, className, priority, eager }: Props) {
  const { finish } = useFinish();
  const id = kind === 'poster' ? posterId(finish) : explodedId(finish);
  const set = stills[id];
  if (!set) return null;
  return <Picture set={set} alt={kind === 'poster' ? posterAlt(finish) : explodedAlt(finish)} sizes={sizes} className={className} priority={priority} eager={eager} />;
}
