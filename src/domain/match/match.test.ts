import { describe, expect, it } from 'vitest';

import { enemyTypeIds } from '../../content/enemies/enemy-types';
import { defaultGameplayConfig } from '../../content/gameplay/default-gameplay-config';
import { createMatchConfig } from '../config/match-config';
import { spawnEnemy } from '../enemy/spawn-enemy';
import { applyDamage } from '../health/apply-damage';
import { destructionSystem } from '../health/destruction-system';
import { movementSystem } from '../movement/movement-system';
import { createSpawningSystem } from '../spawn/spawning-system';
import { hasComponents } from '../world/entity';
import { createWorld, drainEvents, queryEntities, type World } from '../world/world';
import { simulate } from '../../testing/simulate';
import { remainingSeconds } from './match-clock';
import { matchRulesSystem } from './match-rules-system';
import { setUpMatch } from './set-up-match';

const config = createMatchConfig(defaultGameplayConfig, {
  sessionSeconds: 60,
  spawnIntervalSeconds: 1,
});

function match() {
  const world: World = createWorld();
  setUpMatch(world, config);
  drainEvents(world);
  const [player] = [...queryEntities(world, 'health', 'transform', 'helm')];
  if (!player) throw new Error('no player');
  const simulation = simulate(
    world,
    [movementSystem, destructionSystem, createSpawningSystem(), matchRulesSystem],
    { config, intents: { sailForward: true } },
  );
  return { world, player, simulation };
}

describe('match time (GP-19, GP-21)', () => {
  it('ends with time-up after exactly the session length in steps', () => {
    const { world, simulation } = match();
    simulation.run(3599);
    expect(world.phase).toBe('running');
    expect(remainingSeconds(world, config)).toBeCloseTo(1 / 60);

    simulation.run(1);
    expect(world.phase).toBe('ended');
    expect(world.match.endReason).toBe('time-up');
    expect(remainingSeconds(world, config)).toBe(0);
    expect(drainEvents(world)).toContainEqual({ type: 'match-ended', reason: 'time-up', score: 0 });
  });

  it('freezes everything once over: clock, movement, spawns (GP-22)', () => {
    const { world, player, simulation } = match();
    simulation.run(3600);
    const frozen = {
      steps: world.stepCount,
      elapsed: world.elapsedSeconds,
      position: player.transform.position,
      entities: world.entities.size,
    };
    simulation.run(600);
    expect(world.stepCount).toBe(frozen.steps);
    expect(world.elapsedSeconds).toBe(frozen.elapsed);
    expect(player.transform.position).toEqual(frozen.position);
    expect(world.entities.size).toBe(frozen.entities);
  });
});

describe('player destroyed (GP-21)', () => {
  it('ends the match in the step the ship sinks', () => {
    const { world, player, simulation } = match();
    simulation.run(10);
    applyDamage(world, player, 100, { kind: 'self-destruct' });
    simulation.run(1);
    expect(world.phase).toBe('ended');
    expect(world.match.endReason).toBe('destroyed');
    const steps = world.stepCount;
    simulation.run(60);
    expect(world.stepCount).toBe(steps);
  });
});

describe('score (GP-20)', () => {
  it('includes sinkings of the step the player sinks in the final score', () => {
    const { world, player, simulation } = match();
    const shooter = spawnEnemy(world, config, enemyTypeIds.shooter, { x: 200, y: 200 }, 0);
    if (!hasComponents(shooter, 'health')) throw new Error('enemy needs health');
    applyDamage(world, player, 100, { kind: 'self-destruct' });
    applyDamage(world, shooter, 50, { kind: 'projectile', faction: 'player', sourceId: player.id });
    drainEvents(world);
    simulation.run(1);

    expect(world.match.score).toBe(1);
    expect(drainEvents(world)).toContainEqual({
      type: 'match-ended',
      reason: 'destroyed',
      score: 1,
    });
  });

  it('adds a point per enemy sunk by the player and none for a self-destruct', () => {
    const { world, player, simulation } = match();
    const sunkByPlayer = spawnEnemy(world, config, enemyTypeIds.shooter, { x: 200, y: 200 }, 0);
    const rammer = spawnEnemy(world, config, enemyTypeIds.chaser, { x: 400, y: 200 }, 0);
    if (!hasComponents(sunkByPlayer, 'health') || !hasComponents(rammer, 'health')) {
      throw new Error('enemies need health');
    }
    applyDamage(world, sunkByPlayer, 50, {
      kind: 'projectile',
      faction: 'player',
      sourceId: player.id,
    });
    applyDamage(world, rammer, 30, { kind: 'self-destruct' });
    simulation.run(1);
    expect(world.match.score).toBe(1);
  });
});
