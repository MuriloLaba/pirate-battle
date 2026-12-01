import { describe, expect, it } from 'vitest';

import { defaultGameplayConfig } from '../../content/gameplay/default-gameplay-config';
import { IDLE_INTENTS } from '../../domain/control/player-intents';
import { createPipeline } from '../../domain/world/pipeline';
import { createWorld, spawnEntity } from '../../domain/world/world';
import { createMulberry32 } from '../../shared/random/random-source';
import { createManualFrameClock } from '../../testing/manual-frame-clock';
import type { FrameCallback, FrameClock } from '../ports/frame-clock';
import { createFixedStepLoop } from './fixed-step-loop';
import { createSimulationRunner } from './simulation-runner';

const STEP = defaultGameplayConfig.simulation.stepSeconds;

function countingLoop(maxFrameSeconds = 0.25) {
  let steps = 0;
  const loop = createFixedStepLoop({
    stepSeconds: STEP,
    maxFrameSeconds,
    onStep: () => (steps += 1),
  });
  return { loop, steps: () => steps };
}

describe('createFixedStepLoop', () => {
  it('runs the same number of steps at 30, 60 and 144 Hz (AR-03)', () => {
    for (const hz of [30, 60, 144]) {
      const { loop, steps } = countingLoop();
      for (let frame = 0; frame < hz * 2; frame += 1) loop.advance(1 / hz);
      expect(steps()).toBeGreaterThanOrEqual(119);
      expect(steps()).toBeLessThanOrEqual(120);
    }
  });

  it('clamps one long frame to the maximum', () => {
    const { loop, steps } = countingLoop();
    loop.advance(5);
    expect(steps()).toBe(15);
  });

  it('drops leftover time on reset', () => {
    const { loop, steps } = countingLoop();
    loop.advance(STEP * 0.9);
    loop.reset();
    loop.advance(STEP * 0.2);
    expect(steps()).toBe(0);
  });
});

describe('manual clock', () => {
  it('simulates exactly 3600 steps for advance(60 000 ms), never clamped (D28)', () => {
    const { loop, steps } = countingLoop();
    const clock = createManualFrameClock(STEP);
    clock.start((seconds) => loop.advance(seconds));

    clock.advance(60_000);

    expect(steps()).toBe(3600);
  });

  it('stops feeding after stop()', () => {
    const { loop, steps } = countingLoop();
    const clock = createManualFrameClock(STEP);
    clock.start((seconds) => loop.advance(seconds));
    clock.stop();

    clock.advance(1000);

    expect(steps()).toBe(0);
  });
});

describe('createSimulationRunner', () => {
  function setup() {
    const world = createWorld();
    spawnEntity(world, { faction: 'player' });
    const clock = createManualFrameClock(STEP);
    const eventBatches: number[] = [];
    let intentReads = 0;
    const runner = createSimulationRunner({
      world,
      pipeline: createPipeline([]),
      config: defaultGameplayConfig,
      random: createMulberry32(1),
      clock,
      readIntents: () => {
        intentReads += 1;
        return IDLE_INTENTS;
      },
      onEvents: (events) => eventBatches.push(events.length),
    });
    return { world, clock, runner, eventBatches, intentReads: () => intentReads };
  }

  it('steps the world from the clock and forwards events', () => {
    const { world, clock, runner, eventBatches, intentReads } = setup();
    runner.start();

    clock.advance(1000);

    expect(world.stepCount).toBe(60);
    expect(intentReads()).toBe(60);
    expect(eventBatches).toEqual([1]);
  });

  it('does not step while paused and does not replay paused time (GP-27, GP-28)', () => {
    const { world, clock, runner } = setup();
    runner.start();
    clock.advance(500);

    runner.pause();
    clock.advance(10_000);
    expect(world.stepCount).toBe(30);

    runner.resume();
    clock.advance(500);
    expect(world.stepCount).toBe(60);
    expect(world.elapsedSeconds).toBeCloseTo(1);
  });

  it('starts the clock once and stops it once', () => {
    let starts = 0;
    let stops = 0;
    let frame: FrameCallback | undefined;
    const clock: FrameClock = {
      start: (callback) => {
        starts += 1;
        frame = callback;
      },
      stop: () => (stops += 1),
    };
    const runner = createSimulationRunner({
      world: createWorld(),
      pipeline: createPipeline([]),
      config: defaultGameplayConfig,
      random: createMulberry32(1),
      clock,
      readIntents: () => IDLE_INTENTS,
      onEvents: () => undefined,
    });

    runner.start();
    runner.start();
    frame?.(STEP);
    runner.stop();
    runner.stop();

    expect([starts, stops]).toEqual([1, 1]);
  });
});
