// Ends the match once (GP-21). The phase change stops every later system in the same step and
// every system from the next step on (GP-22); the pipeline also stops the clock.
import { emitEvent, type World } from '../world/world';
import type { EndReason } from './match-state';

export function endMatch(world: World, reason: EndReason): void {
  if (world.phase === 'ended') return;
  world.phase = 'ended';
  world.match.endReason = reason;
  emitEvent(world, { type: 'match-ended', reason, score: world.match.score });
}
