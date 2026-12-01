// The time effects and animated views run on. While the match runs it is match time, so a pause
// freezes every flame and explosion and a test's manual clock replays them exactly. Once the match
// is over match time stops (D42); the display's time then carries on, so the last explosion ends.
import type { World } from '../../../domain/world/world';

export interface FeedbackClock {
  /** Seconds: match time, plus display time since the match ended. */
  now(): number;
  /** Called once per drawn frame with the display time since the previous one. */
  frame(displaySeconds: number): void;
}

export function createFeedbackClock(world: Readonly<World>): FeedbackClock {
  let sinceEnd = 0;
  return {
    now: () => world.elapsedSeconds + sinceEnd,
    frame(displaySeconds) {
      if (world.phase === 'ended') sinceEnd += displaySeconds;
    },
  };
}
