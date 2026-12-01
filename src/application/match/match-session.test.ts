import { describe, expect, it } from 'vitest';

import { defaultGameplayConfig } from '../../content/gameplay/default-gameplay-config';
import { IDLE_INTENTS } from '../../domain/control/player-intents';
import type { System } from '../../domain/world/system';
import { spawnEntity } from '../../domain/world/world';
import { vec2 } from '../../shared/math/vec2';
import { createManualFrameClock } from '../../testing/manual-frame-clock';
import { createMatchSession } from './match-session';

/** Spawns an entity at a random x every second, so the seed shows in the world. */
const randomSpawner: System = {
  id: 'spawning',
  phases: ['running'],
  step(world, { random }) {
    if (world.stepCount % 60 !== 0) return;
    spawnEntity(world, { transform: { position: vec2(random.next() * 1000, 0), heading: 0 } });
  },
};

function playSeconds(seed: number, seconds: number) {
  const clock = createManualFrameClock(defaultGameplayConfig.simulation.stepSeconds);
  const session = createMatchSession({
    config: defaultGameplayConfig,
    seed,
    clock,
    ruleset: { setUp: () => undefined, createSystems: () => [randomSpawner] },
    readIntents: () => IDLE_INTENTS,
  });
  session.start();
  clock.advance(seconds * 1000);
  return session;
}

function positions(seed: number): number[] {
  return [...playSeconds(seed, 5).world.entities.values()].map(
    (entity) => entity.transform?.position.x ?? Number.NaN,
  );
}

describe('createMatchSession', () => {
  it('replays the same match from the same seed', () => {
    expect(positions(7)).toEqual(positions(7));
    expect(positions(7)).not.toEqual(positions(8));
  });

  it('steps from its clock until disposed, and cannot be restarted', () => {
    const clock = createManualFrameClock(defaultGameplayConfig.simulation.stepSeconds);
    const session = createMatchSession({
      config: defaultGameplayConfig,
      seed: 1,
      clock,
      ruleset: { setUp: () => undefined, createSystems: () => [] },
      readIntents: () => IDLE_INTENTS,
    });
    session.start();
    clock.advance(1000);
    session.dispose();
    session.dispose();
    session.start();
    clock.advance(1000);

    expect(session.world.stepCount).toBe(60);
    expect(session.disposed).toBe(true);
  });

  it("fans each step's events out by type until disposed (D08)", () => {
    const clock = createManualFrameClock(defaultGameplayConfig.simulation.stepSeconds);
    const session = createMatchSession({
      config: defaultGameplayConfig,
      seed: 3,
      clock,
      ruleset: { setUp: () => undefined, createSystems: () => [randomSpawner] },
      readIntents: () => IDLE_INTENTS,
    });
    const spawned: number[] = [];
    session.events.on('entity-spawned', (event) => spawned.push(event.entityId));
    session.start();
    clock.advance(2000);
    expect(spawned).toHaveLength(2);

    session.dispose();
    clock.advance(2000);
    expect(spawned).toHaveLength(2);
  });
});
