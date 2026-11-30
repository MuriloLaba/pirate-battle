import { describe, expect, it } from 'vitest';

import { createMulberry32 } from '../../shared/random/random-source';
import { defaultGameplayConfig } from '../../content/gameplay/default-gameplay-config';
import { IDLE_INTENTS } from '../control/player-intents';
import { createPipeline, DuplicateSystemError, stepWorld, UnknownSystemError } from './pipeline';
import type { StepContext, System } from './system';
import {
  createWorld,
  drainEvents,
  markForRemoval,
  queryEntities,
  spawnEntity,
  type World,
} from './world';

const context: StepContext = {
  dt: 1 / 60,
  config: defaultGameplayConfig,
  random: createMulberry32(1),
  intents: IDLE_INTENTS,
};

function system(id: string, step: (world: World) => void, phases: System['phases'] = ['running']) {
  return { id, phases, step } satisfies System;
}

describe('world', () => {
  it('assigns increasing ids and reports spawns', () => {
    const world = createWorld();
    const a = spawnEntity(world, { faction: 'player' });
    const b = spawnEntity(world, { faction: 'enemy' });

    expect(b.id).toBeGreaterThan(a.id);
    expect(drainEvents(world).map((event) => event.type)).toEqual([
      'entity-spawned',
      'entity-spawned',
    ]);
    expect(drainEvents(world)).toEqual([]);
  });

  it('queries by component and hides entities scheduled for removal', () => {
    const world = createWorld();
    const ship = spawnEntity(world, { faction: 'player', health: { current: 10, max: 10 } });
    spawnEntity(world, { faction: 'enemy' });

    expect([...queryEntities(world, 'health')].map((entity) => entity.id)).toEqual([ship.id]);
    markForRemoval(world, ship.id);
    expect([...queryEntities(world, 'health')]).toEqual([]);
    expect(world.entities.has(ship.id)).toBe(true);
  });
});

describe('pipeline', () => {
  it('runs systems in pipelineOrder, not registration order', () => {
    const calls: string[] = [];
    const pipeline = createPipeline([
      system('match-rules', () => calls.push('match-rules')),
      system('movement', () => calls.push('movement')),
    ]);

    stepWorld(pipeline, createWorld(), context);

    expect(calls).toEqual(['movement', 'match-rules']);
  });

  it('rejects unknown and duplicated systems', () => {
    expect(() => createPipeline([system('teleport', () => undefined)])).toThrow(UnknownSystemError);
    expect(() =>
      createPipeline([system('movement', () => undefined), system('movement', () => undefined)]),
    ).toThrow(DuplicateSystemError);
  });

  it('stops later systems in the same step once the match ends (GP-22)', () => {
    const calls: string[] = [];
    const pipeline = createPipeline([
      system('movement', (world) => {
        calls.push('movement');
        world.phase = 'ended';
      }),
      system('spawning', () => calls.push('spawning')),
      system('match-rules', () => calls.push('match-rules'), ['running', 'ended']),
    ]);

    stepWorld(pipeline, createWorld(), context);

    expect(calls).toEqual(['movement', 'match-rules']);
  });

  it('removes scheduled entities at the end of the step and advances time', () => {
    const world = createWorld();
    const doomed = spawnEntity(world, { faction: 'enemy' });
    const seenBySecond: boolean[] = [];
    const pipeline = createPipeline([
      system('hits', (w) => {
        markForRemoval(w, doomed.id);
      }),
      system('destruction', (w) => seenBySecond.push(w.entities.has(doomed.id))),
    ]);
    drainEvents(world);

    stepWorld(pipeline, world, context);

    expect(seenBySecond).toEqual([true]);
    expect(world.entities.has(doomed.id)).toBe(false);
    expect(drainEvents(world)).toEqual([{ type: 'entity-removed', entityId: doomed.id }]);
    expect(world.stepCount).toBe(1);
    expect(world.elapsedSeconds).toBeCloseTo(1 / 60);
  });
});
