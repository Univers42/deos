// The stage's shared, mutable state. RiserStage writes the visitor's intent here (turn, take apart, finish)
// and calls invalidate(); RiserCanvas reads it every frame. No React state changes per frame.
import type { Finish } from '@/content/finishes';

export type Rig = {
  /** Target turn in degrees, unbounded (the turn wraps; the readout shows it modulo 360). */
  angle: number;
  exploded: boolean;
  finish: Finish;
  /** Set by the canvas once it exists: asks for one more frame (frameloop "demand"). */
  invalidate: () => void;
  /** The stage element: the canvas writes the projected overlay positions into its style. */
  stage: HTMLElement | null;
  /** The visual ml readout and its polite live region (settled values only). */
  readout: HTMLElement | null;
  readoutLive: HTMLElement | null;
  /** Set by the stage: the canvas has drawn its first frame with the model. */
  onReady: () => void;
  /** Set by the stage: true while chapter 01 holds the hero (its controls work), false once the film takes over. */
  onHero: (holding: boolean) => void;
};

export const createRig = (finish: Finish): Rig => ({
  angle: 0,
  exploded: false,
  finish,
  invalidate: () => {},
  stage: null,
  readout: null,
  readoutLive: null,
  onReady: () => {},
  onHero: () => {},
});
