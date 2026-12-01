// Ends the match when its time is up (GP-19, GP-21). It runs last, so the final step is played in
// full. The other end reason, the player's ship sinking, is decided where the sinking happens
// (domain/health/destruction-system.ts), so nothing else moves in that step.
import type { System } from '../world/system';
import { endMatch } from './end-match';
import { matchLengthInSteps } from './match-clock';

export const matchRulesSystem: System = {
  id: 'match-rules',
  phases: ['running'],
  step(world, { config }) {
    // stepCount still counts the steps before this one.
    if (world.stepCount + 1 >= matchLengthInSteps(config)) endMatch(world, 'time-up');
  },
};
