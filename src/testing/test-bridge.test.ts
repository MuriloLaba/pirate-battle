import { describe, expect, it } from 'vitest';

import { createMatchSession } from '../application/match/match-session';
import { defaultGameplayConfig } from '../content/gameplay/default-gameplay-config';
import { IDLE_INTENTS } from '../domain/control/player-intents';
import { spawnEntity } from '../domain/world/world';
import { vec2 } from '../shared/math/vec2';
import {
  createTestBridge,
  installTestBridge,
  isTestBridgeRequested,
  ManualClockNotActiveError,
  TEST_BRIDGE_GLOBAL,
} from './test-bridge';

const step = defaultGameplayConfig.simulation.stepSeconds;

function startSession(bridge: ReturnType<typeof createTestBridge>) {
  const { instrumentation } = bridge;
  const clock = instrumentation.createClock(step);
  if (!clock) throw new Error('expected a manual clock');
  const session = createMatchSession({
    config: defaultGameplayConfig,
    seed: instrumentation.nextSeed() ?? 0,
    clock,
    ruleset: { setUp: () => undefined, createSystems: () => [] },
    readIntents: () => IDLE_INTENTS,
  });
  const stopObserving = instrumentation.observe(session);
  session.start();
  return { session, stopObserving };
}

describe('test bridge', () => {
  it('is requested only by ?test=1', () => {
    expect(isTestBridgeRequested('?test=1')).toBe(true);
    expect(isTestBridgeRequested('?test=0')).toBe(false);
    expect(isTestBridgeRequested('')).toBe(false);
  });

  it('is inert until asked: display clock, fresh seed, no probe', () => {
    const { instrumentation, api } = createTestBridge();

    expect(instrumentation.createClock(step)).toBeUndefined();
    expect(instrumentation.nextSeed()).toBeUndefined();
    expect(api.probe()).toBeNull();
    expect(() => {
      api.advance(100);
    }).toThrow(ManualClockNotActiveError);
  });

  it('fixes the seed, drives the manual clock and probes a frozen copy', () => {
    const bridge = createTestBridge();
    bridge.api.setSeed(42);
    bridge.api.useManualClock();
    const { session, stopObserving } = startSession(bridge);
    spawnEntity(session.world, {
      faction: 'player',
      transform: { position: vec2(10, 20), heading: 0 },
      health: { current: 100, max: 100 },
    });

    bridge.api.advance(1000);
    const probe = bridge.api.probe();

    expect(probe?.seed).toBe(42);
    expect(probe?.stepCount).toBe(60);
    expect(probe?.entities).toEqual([
      {
        id: 1,
        kind: 'other',
        faction: 'player',
        shipType: null,
        x: 10,
        y: 20,
        heading: 0,
        speed: null,
        health: 100,
        maxHealth: 100,
        wrecked: false,
      },
    ]);
    expect(Object.isFrozen(probe?.entities[0])).toBe(true);

    stopObserving();
    expect(bridge.api.probe()).toBeNull();
  });

  it('installs its API on the target object', () => {
    const target: Record<string, unknown> = {};
    installTestBridge(target);
    expect(target[TEST_BRIDGE_GLOBAL]).toHaveProperty('probe');
  });
});
