import { describe, expect, it } from 'vitest';

import { enemyTypeIds } from '../../content/enemies/enemy-types';
import { defaultGameplayConfig } from '../../content/gameplay/default-gameplay-config';
import { cellCentre, type Cell } from '../arena/arena-geometry';
import { createIslandGrid } from '../arena/island-grid';
import { islandCollisionSystem } from '../collision/island-collision-system';
import { contactDamageSystem } from '../combat/contact-damage-system';
import { hitsSystem } from '../combat/hits-system';
import { weaponsSystem } from '../combat/weapons-system';
import type { EnemyTypeId } from '../config/gameplay-config';
import { destructionSystem } from '../health/destruction-system';
import { setUpMatch } from '../match/set-up-match';
import { movementSystem } from '../movement/movement-system';
import { createFlowField } from '../navigation/flow-field';
import { createProjectileSystem } from '../projectile/projectile-system';
import { marginCells } from '../spawn/spawn-picker';
import { createWorld, queryEntities, type World } from '../world/world';
import { distance } from '../../shared/math/vec2';
import { vectorToHeading } from '../../shared/math/heading';
import { subtract } from '../../shared/math/vec2';
import { simulate } from '../../testing/simulate';
import { createEnemyBehaviourSystem } from './enemy-behaviour-system';
import { spawnEnemy } from './spawn-enemy';

const config = defaultGameplayConfig;
const { arena } = config;
const stepsPerSecond = 1 / config.simulation.stepSeconds;

function fight(enemyType: EnemyTypeId, from: Cell, playerAt?: Cell) {
  const world: World = createWorld();
  setUpMatch(world, config);
  const [player] = [...queryEntities(world, 'health', 'transform')];
  if (!player) throw new Error('no player');
  if (playerAt) player.transform.position = cellCentre(arena, playerAt);
  const start = cellCentre(arena, from);
  const enemy = spawnEnemy(
    world,
    config,
    enemyType,
    start,
    vectorToHeading(subtract(player.transform.position, start)),
  );
  const systems = [
    createEnemyBehaviourSystem(),
    movementSystem,
    islandCollisionSystem,
    weaponsSystem,
    createProjectileSystem(),
    hitsSystem,
    contactDamageSystem,
    destructionSystem,
  ];
  return { world, player, enemy, simulation: simulate(world, systems, { config }) };
}

/** Every third cell of the arena's outer ring: spawn points on all four sides. */
const ring = marginCells(arena).filter((_, index) => index % 3 === 0);

describe('flow field (D39)', () => {
  it('routes around islands and never cuts a corner', () => {
    const grid = createIslandGrid(arena);
    const field = createFlowField(grid, { column: 15, row: 12 });
    // Straight north of the sand island (columns 14 to 16, rows 5 to 7): the way round is longer
    // than the 8 rows a straight line would take.
    expect(field.stepsAt(15, 3)).toBeGreaterThan(9);
    expect(field.stepsAt(15, 6)).toBe(Infinity);
  });
});

describe('Chaser (GP-07, GP-09)', () => {
  it.each(ring)('reaches and rams a still player from the margin cell %o', (cell) => {
    const { player, simulation } = fight(enemyTypeIds.chaser, cell);
    const steps = simulation.run(30 * stepsPerSecond, () => player.health.current < 100);
    expect(player.health.current).toBe(75);
    expect(steps).toBeLessThan(30 * stepsPerSecond);
  });

  it('finds the player hidden behind the sand island', () => {
    const { player, simulation } = fight(
      enemyTypeIds.chaser,
      { column: 15, row: 16 },
      { column: 15, row: 3 },
    );
    simulation.run(30 * stepsPerSecond, () => player.health.current < 100);
    expect(player.health.current).toBe(75);
  });
});

describe('Shooter (GP-08, GP-09)', () => {
  it.each(ring)('closes in and shoots a still player from the margin cell %o', (cell) => {
    const { player, enemy, simulation } = fight(enemyTypeIds.shooter, cell);
    let closest = Infinity;
    simulation.run(30 * stepsPerSecond, () => {
      if (enemy.transform) {
        closest = Math.min(closest, distance(enemy.transform.position, player.transform.position));
      }
      return player.health.current < 100;
    });
    expect(player.health.current).toBe(90);
    // It stops at its preferred range instead of ramming.
    expect(closest).toBeGreaterThan(200);
  });
});
