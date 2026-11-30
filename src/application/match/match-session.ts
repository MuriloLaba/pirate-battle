// One match from start to end: its world, seeded random source, system pipeline and the runner
// that steps them from a single frame clock (ARCHITECTURE §4, D28). Restart creates a new session.
import type { MatchConfig } from '../../domain/config/match-config';
import type { PlayerIntents } from '../../domain/control/player-intents';
import type { DomainEvent } from '../../domain/world/domain-event';
import { createPipeline } from '../../domain/world/pipeline';
import { createWorld, type World } from '../../domain/world/world';
import { createMulberry32 } from '../../shared/random/random-source';
import type { FrameClock } from '../ports/frame-clock';
import type { MatchRuleset } from './match-ruleset';
import { createSimulationRunner } from './simulation-runner';

export interface MatchSessionOptions {
  readonly config: MatchConfig;
  /** Seed of the match's only random source: the same seed and inputs replay the same match. */
  readonly seed: number;
  readonly clock: FrameClock;
  /** Initial world and systems; the pipeline sorts the systems (domain/world/pipeline). */
  readonly ruleset: MatchRuleset;
  readonly readIntents: () => PlayerIntents;
  readonly onEvents?: (events: readonly DomainEvent[]) => void;
}

export interface MatchSession {
  readonly config: MatchConfig;
  readonly seed: number;
  /** Live simulation state. Read it; only systems write it. */
  readonly world: Readonly<World>;
  start(): void;
  pause(): void;
  resume(): void;
  readonly paused: boolean;
  /** Stops the clock for good. Safe to call more than once. */
  dispose(): void;
  readonly disposed: boolean;
}

export function createMatchSession(options: MatchSessionOptions): MatchSession {
  const { config, seed, clock, ruleset, readIntents, onEvents } = options;
  const world = createWorld();
  ruleset.setUp(world, config);
  const runner = createSimulationRunner({
    world,
    pipeline: createPipeline(ruleset.createSystems()),
    config,
    random: createMulberry32(seed),
    clock,
    readIntents,
    onEvents: onEvents ?? (() => undefined),
  });
  let disposed = false;

  return {
    config,
    seed,
    world,
    start() {
      if (!disposed) runner.start();
    },
    pause() {
      runner.pause();
    },
    resume() {
      runner.resume();
    },
    get paused() {
      return runner.paused;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      runner.stop();
    },
    get disposed() {
      return disposed;
    },
  };
}
