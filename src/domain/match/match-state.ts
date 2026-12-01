// The match's own state beside its entities: the score and, once it is over, why it ended
// (GP-20, GP-21). Remaining time is not stored: it follows from the step count (match-clock.ts).

export type EndReason = 'time-up' | 'destroyed';

export interface MatchState {
  /** Points earned by the player (GP-20). */
  score: number;
  endReason: EndReason | null;
}

export function createMatchState(): MatchState {
  return { score: 0, endReason: null };
}
