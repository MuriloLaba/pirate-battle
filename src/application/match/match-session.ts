// One match from start to end: its world, seeded random source, system pipeline and the runner
// that steps them from a single frame clock (ARCHITECTURE §4, D28). Restart creates a new session.
import type { MatchConfig } from '../../domain/config/match-config';
import type { PlayerIntents } from '../../domain/control/player-intents';
import type { DomainEvent } from '../../domain/world/domain-event';
import { createPipeline } from '../../domain/world/pipeline';
import { createWorld, type World } from '../../domain/world/world';
import { createMulberry32 } from '../../shared/random/random-source';
import type { PauseReason } from '../pause/pause-reason';
import type { FrameClock } from '../ports/frame-clock';
import { createMatchEventHub, type MatchEvents } from './match-events';
import type { MatchRuleset } from './match-ruleset';
import { createMatchStatusStore, readMatchStatus, type MatchStatusStore } from './match-status';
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
  /** What screens show; refreshed after every frame and on pause and resume. */
  readonly status: MatchStatusStore;
  /** Domain events of every step, by type (effects, audio). Cleared when the match is disposed. */
  readonly events: MatchEvents;
  start(): void;
  /** Freezes the simulation; the reason is kept for the screens. Policy lives in the PauseController. */
  pause(reason: PauseReason): void;
  resume(): void;
  readonly paused: boolean;
  readonly pauseReason: PauseReason | null;
  /** Stops the clock for good. Safe to call more than once. */
  dispose(): void;
  readonly disposed: boolean;
}

export function createMatchSession(options: MatchSessionOptions): MatchSession {
  const { config, seed, clock, ruleset, readIntents, onEvents } = options;
  const world = createWorld();
  ruleset.setUp(world, config);
  let pauseReason: PauseReason | null = null;
  const events = createMatchEventHub();
  const status = createMatchStatusStore(() => readMatchStatus(world, config, pauseReason));
  const runner = createSimulationRunner({
    world,
    pipeline: createPipeline(ruleset.createSystems()),
    config,
    random: createMulberry32(seed),
    clock,
    readIntents,
    onEvents: (stepEvents) => {
      events.publish(stepEvents);
      onEvents?.(stepEvents);
    },
    onFrame: () => {
      status.refresh();
    },
  });
  let disposed = false;

  return {
    config,
    seed,
    world,
    status,
    events,
    start() {
      if (!disposed) runner.start();
    },
    pause(reason) {
      runner.pause();
      pauseReason = reason;
      status.refresh();
    },
    resume() {
      runner.resume();
      pauseReason = null;
      status.refresh();
    },
    get paused() {
      return runner.paused;
    },
    get pauseReason() {
      return pauseReason;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      runner.stop();
      events.clear();
    },
    get disposed() {
      return disposed;
    },
  };
}
