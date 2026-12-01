// Match time counted in whole fixed steps, so a 120 s match lasts exactly 7200 steps of 1/60 s and
// never ends a step early or late through float error (GP-19).
import type { MatchConfig } from '../config/match-config';
import type { World } from '../world/world';

/** Steps the match lasts. */
export function matchLengthInSteps(config: MatchConfig): number {
  return Math.round(config.match.sessionSeconds / config.simulation.stepSeconds);
}

/** Active play time left, seconds; 0 once the time is up. */
export function remainingSeconds(world: Pick<World, 'stepCount'>, config: MatchConfig): number {
  const stepsLeft = Math.max(0, matchLengthInSteps(config) - world.stepCount);
  return stepsLeft * config.simulation.stepSeconds;
}
