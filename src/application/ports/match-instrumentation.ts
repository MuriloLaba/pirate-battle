// Lets a test harness observe matches and drive their clock without touching game state (D19).
// Production uses `noMatchInstrumentation`; src/testing provides the real one behind `?test=1`.
import type { Cleanup } from '../../shared/lifecycle/disposer';
import type { MatchSession } from '../match/match-session';
import type { FrameClock } from './frame-clock';

export interface MatchInstrumentation {
  /** Seed for the next match, or `undefined` to use a fresh one. */
  nextSeed(): number | undefined;
  /** Clock for the next match instead of the display's, or `undefined` to use the display. */
  createClock(stepSeconds: number): FrameClock | undefined;
  /** Called when a match session starts; the returned cleanup runs when it is disposed. */
  observe(session: MatchSession): Cleanup;
}

export const noMatchInstrumentation: MatchInstrumentation = {
  nextSeed: () => undefined,
  createClock: () => undefined,
  observe: () => () => undefined,
};
