// The contract of one piece of combat feedback (GP-29, GP-30). Effects run on match time, so a
// pause freezes them and a test's manual clock replays them exactly.
export interface Effect {
  /** Draws the effect at match time `seconds`; returns false once it is over and released. */
  update(seconds: number): boolean;
  /** Ends it now and releases its sprites. Safe to call more than once. */
  finish(): void;
}

/** Where and when an effect starts. */
export interface EffectPlacement {
  readonly x: number;
  readonly y: number;
  /** Radians, clockwise from north (shared/math/heading). */
  readonly rotation: number;
  readonly startSeconds: number;
}

/** Seconds since the effect started, never negative. */
export function effectAge(placement: EffectPlacement, seconds: number): number {
  return Math.max(0, seconds - placement.startSeconds);
}
