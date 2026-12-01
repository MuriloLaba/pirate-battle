// When a match may pause and resume (GP-26 to GP-28). Any reason pauses a running match; only the
// player resumes it, never the window regaining focus. Input is cleared both ways, so nothing
// pressed before or during the pause fires afterwards. A match that has ended, or is gone, ignores
// both.
import type { MatchSession } from '../match/match-session';
import type { PauseReason } from './pause-reason';

export interface PauseController {
  /** Pauses for `reason`; keeps the first reason if already paused. */
  pause(reason: PauseReason): void;
  /** Resumes after a player action (button, key). */
  resume(): void;
  /** The pause key: pauses a running match, resumes a paused one. */
  toggle(): void;
}

export interface PauseControllerOptions {
  readonly session: MatchSession;
  /** Releases held actions and drops latched taps. */
  readonly clearInput: () => void;
}

export function createPauseController({
  session,
  clearInput,
}: PauseControllerOptions): PauseController {
  const playable = () => !session.disposed && session.world.phase === 'running';

  const controller: PauseController = {
    pause(reason) {
      if (!playable() || session.paused) return;
      clearInput();
      session.pause(reason);
    },
    resume() {
      if (!playable() || !session.paused) return;
      clearInput();
      session.resume();
    },
    toggle() {
      if (session.paused) controller.resume();
      else controller.pause('manual');
    },
  };
  return controller;
}
