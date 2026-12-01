import type { RandomSource } from '../../shared/random/random-source';
import type { MatchConfig } from '../config/match-config';
import type { PlayerIntents } from '../control/player-intents';
import type { MatchPhase } from '../match/match-phase';
import type { World } from './world';

/** Everything a system may read besides the world. Nothing here touches I/O. */
export interface StepContext {
  /** Fixed step length, seconds. */
  readonly dt: number;
  readonly config: MatchConfig;
  readonly random: RandomSource;
  readonly intents: PlayerIntents;
}

/** One rule of the game, run once per fixed step in pipeline order. */
export interface System {
  /** Stable id; its position in the pipeline comes from `pipelineOrder`. */
  readonly id: string;
  /** Phases in which the system runs; it is skipped in every other phase (GP-22). */
  readonly phases: readonly MatchPhase[];
  step(world: World, context: StepContext): void;
}
