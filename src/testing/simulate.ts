// Steps a world with a chosen set of systems, for unit tests of rules that need several systems
// together. Production steps through the simulation runner (application/match).
import type { MatchConfig } from '../domain/config/match-config';
import { IDLE_INTENTS, type PlayerIntents } from '../domain/control/player-intents';
import { createPipeline, stepWorld } from '../domain/world/pipeline';
import type { System } from '../domain/world/system';
import type { World } from '../domain/world/world';
import { createMulberry32 } from '../shared/random/random-source';

export interface Simulation {
  /** Runs `steps` fixed steps, stopping early once `until` holds after a step. Returns steps run. */
  run(steps: number, until?: () => boolean): number;
}

export interface SimulateOptions {
  readonly config: MatchConfig;
  readonly seed?: number;
  readonly intents?: Partial<PlayerIntents>;
}

export function simulate(
  world: World,
  systems: readonly System[],
  options: SimulateOptions,
): Simulation {
  const { config } = options;
  const pipeline = createPipeline(systems);
  const random = createMulberry32(options.seed ?? 1);
  const intents = { ...IDLE_INTENTS, ...options.intents };
  return {
    run(steps, until) {
      for (let index = 0; index < steps; index += 1) {
        stepWorld(pipeline, world, { dt: config.simulation.stepSeconds, config, random, intents });
        if (until?.()) return index + 1;
      }
      return steps;
    },
  };
}
