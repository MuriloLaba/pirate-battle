// A match runs on a frozen snapshot of the config taken when it starts (SC-09): changing options
// later only affects new matches.
import { deepFreeze } from '../../shared/object/deep-freeze';
import type { GameplayConfig } from './gameplay-config';
import type { PlayerOptions } from './player-options';

/** The config of one running match. Frozen: no system can change balancing mid-match. */
export type MatchConfig = GameplayConfig;

/** Applies validated player options on top of the defaults and freezes the result. */
export function createMatchConfig(defaults: GameplayConfig, options: PlayerOptions): MatchConfig {
  return deepFreeze(
    structuredClone({
      ...defaults,
      match: { ...defaults.match, sessionSeconds: options.sessionSeconds },
      spawn: { ...defaults.spawn, intervalSeconds: options.spawnIntervalSeconds },
    }),
  );
}

/** The options a config implies, used as Options screen defaults. */
export function optionsFromConfig(config: GameplayConfig): PlayerOptions {
  return {
    sessionSeconds: config.match.sessionSeconds,
    spawnIntervalSeconds: config.spawn.intervalSeconds,
  };
}
