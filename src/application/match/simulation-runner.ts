// Drives a world with a pipeline from one frame clock, honouring pause (ARCHITECTURE §4).
import type { MatchConfig } from '../../domain/config/match-config';
import type { PlayerIntents } from '../../domain/control/player-intents';
import type { DomainEvent } from '../../domain/world/domain-event';
import { stepWorld, type Pipeline } from '../../domain/world/pipeline';
import { drainEvents, type World } from '../../domain/world/world';
import type { RandomSource } from '../../shared/random/random-source';
import type { FrameClock } from '../ports/frame-clock';
import { createFixedStepLoop } from './fixed-step-loop';

export interface SimulationRunnerOptions {
  readonly world: World;
  readonly pipeline: Pipeline;
  readonly config: MatchConfig;
  readonly random: RandomSource;
  readonly clock: FrameClock;
  /** Called once per step; latched taps are consumed by the read. */
  readonly readIntents: () => PlayerIntents;
  /** Receives the domain events of each step, in order. */
  readonly onEvents: (events: readonly DomainEvent[]) => void;
  /** Called after each clock tick, once its steps have run (screens refresh from here). */
  readonly onFrame?: () => void;
}

export interface SimulationRunner {
  start(): void;
  /** Freezes the simulation: timer, cooldowns and movement stop with it (GP-27). */
  pause(): void;
  /** Continues from the paused state; time that passed while paused is discarded (GP-28). */
  resume(): void;
  /** Stops the clock for good. */
  stop(): void;
  readonly paused: boolean;
}

export function createSimulationRunner(options: SimulationRunnerOptions): SimulationRunner {
  const { world, pipeline, config, random, clock, readIntents, onEvents, onFrame } = options;
  let paused = false;
  let running = false;

  const loop = createFixedStepLoop({
    stepSeconds: config.simulation.stepSeconds,
    maxFrameSeconds: config.simulation.maxFrameSeconds,
    onStep(dt) {
      stepWorld(pipeline, world, { dt, config, random, intents: readIntents() });
      const events = drainEvents(world);
      if (events.length > 0) onEvents(events);
    },
  });

  return {
    start() {
      if (running) return;
      running = true;
      clock.start((elapsedSeconds) => {
        if (!paused) loop.advance(elapsedSeconds);
        onFrame?.();
      });
    },
    pause() {
      paused = true;
    },
    resume() {
      if (!paused) return;
      loop.reset();
      paused = false;
    },
    stop() {
      if (!running) return;
      running = false;
      clock.stop();
    },
    get paused() {
      return paused;
    },
  };
}
