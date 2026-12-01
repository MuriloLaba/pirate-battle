import { describe, expect, it } from 'vitest';

import { enemyTypeIds } from '../../content/enemies/enemy-types';
import { defaultGameplayConfig } from '../../content/gameplay/default-gameplay-config';
import { cellAt } from '../arena/arena-geometry';
import { createIslandGrid } from '../arena/island-grid';
import { createMatchConfig } from '../config/match-config';
import { spawnEnemy } from '../enemy/spawn-enemy';
import { setUpMatch } from '../match/set-up-match';
import { createWorld, drainEvents, queryEntities, type World } from '../world/world';
import { distance } from '../../shared/math/vec2';
import { createMulberry32 } from '../../shared/random/random-source';
import { simulate } from '../../testing/simulate';
import { freeSpawnCells, marginCells, pickSpawnPoint } from './spawn-picker';
import { nextEnemyType } from './spawn-schedule';
import { createSpawningSystem } from './spawning-system';

const config = defaultGameplayConfig;
const { arena, spawn } = config;
const grid = createIslandGrid(arena);
const player = { x: 992, y: 800 };

function enemies(world: World) {
  return [...queryEntities(world, 'ship')].filter((ship) => ship.ship.role.kind === 'enemy');
}

describe('spawn picker (GP-12)', () => {
  it('only offers margin cells clear of islands and ships, far from the player', () => {
    const ships = [
      { position: player, radius: 28 },
      { position: { x: 32, y: 32 }, radius: 28 },
    ];
    const cells = freeSpawnCells({
      arena,
      grid,
      player,
      minDistanceFromPlayer: spawn.minDistanceFromPlayer,
      ships,
    });
    const ring = marginCells(arena);
    expect(cells.length).toBeGreaterThan(20);
    for (const cell of cells) {
      expect(ring).toContainEqual(cell);
      for (let row = cell.row - 1; row <= cell.row + 1; row += 1) {
        for (let column = cell.column - 1; column <= cell.column + 1; column += 1) {
          expect(grid.isIsland(column, row)).toBe(false);
        }
      }
      expect(
        distance({ x: (cell.column + 0.5) * 64, y: (cell.row + 0.5) * 64 }, player),
      ).toBeGreaterThanOrEqual(450);
    }
    // The corner ship blocks its own cell and the neighbours whose 3 × 3 block reaches it.
    expect(cells).not.toContainEqual({ column: 0, row: 0 });
    expect(cells).not.toContainEqual({ column: 1, row: 0 });
  });

  it('returns nothing when no cell is far enough', () => {
    expect(
      pickSpawnPoint({
        arena,
        grid,
        player,
        minDistanceFromPlayer: 5000,
        ships: [],
        random: createMulberry32(1),
      }),
    ).toBeUndefined();
  });
});

describe('spawn schedule (GP-10)', () => {
  it('opens with one of each type, then draws by weight', () => {
    const random = createMulberry32(7);
    expect(nextEnemyType(0, spawn, random)).toBe(enemyTypeIds.chaser);
    expect(nextEnemyType(1, spawn, random)).toBe(enemyTypeIds.shooter);
    const draws = Array.from({ length: 1000 }, () => nextEnemyType(2, spawn, random));
    const chasers = draws.filter((type) => type === enemyTypeIds.chaser).length;
    expect(chasers).toBeGreaterThan(540);
    expect(chasers).toBeLessThan(660);
  });
});

describe('spawning system (GP-11)', () => {
  function match(intervalSeconds = spawn.intervalSeconds) {
    const matchConfig = createMatchConfig(config, {
      sessionSeconds: 120,
      spawnIntervalSeconds: intervalSeconds,
    });
    const world = createWorld();
    setUpMatch(world, matchConfig);
    drainEvents(world);
    return {
      world,
      simulation: simulate(world, [createSpawningSystem()], { config: matchConfig }),
    };
  }

  it('brings an enemy every interval, on the margin, facing the player', () => {
    const { world, simulation } = match(2);
    simulation.run(119);
    expect(enemies(world)).toHaveLength(0);
    simulation.run(1);
    expect(enemies(world)).toHaveLength(1);
    simulation.run(120);
    expect(enemies(world).map((ship) => ship.ship.role)).toEqual([
      { kind: 'enemy', enemyType: enemyTypeIds.chaser },
      { kind: 'enemy', enemyType: enemyTypeIds.shooter },
    ]);
    for (const ship of enemies(world)) {
      const cell = cellAt(arena, ship.transform?.position ?? player);
      expect(marginCells(arena)).toContainEqual(cell);
    }
  });

  it('waits at the cap and spawns as soon as a place frees up (D40)', () => {
    const { world, simulation } = match(1);
    for (let index = 0; index < spawn.maxAlive; index += 1) {
      spawnEnemy(world, config, enemyTypeIds.shooter, { x: 100 + index * 50, y: 500 }, 0);
    }
    simulation.run(180);
    expect(enemies(world)).toHaveLength(spawn.maxAlive);
    const first = enemies(world)[0];
    if (first) world.entities.delete(first.id);
    simulation.run(1);
    expect(enemies(world)).toHaveLength(spawn.maxAlive);
  });

  it('replays the same spawns for the same seed', () => {
    const positions = () => {
      const { world, simulation } = match(1);
      simulation.run(600);
      return enemies(world).map((ship) => ship.transform?.position);
    };
    expect(positions()).toEqual(positions());
  });
});
