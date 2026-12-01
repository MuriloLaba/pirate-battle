// Limits of the Options screen. Session time range comes from the challenge (GP-19); the spawn
// interval limits are ours and documented in README and GDD §8 (SC-08).
import type { PlayerOptionLimits } from '../../domain/config/player-options';

export const playerOptionLimits: PlayerOptionLimits = {
  sessionSeconds: { min: 60, max: 180, step: 10 },
  spawnIntervalSeconds: { min: 1, max: 10, step: 0.5 },
};
