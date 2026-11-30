import { describe, expect, it } from 'vitest';

import { defaultGameplayConfig } from '../../content/gameplay/default-gameplay-config';
import type { GameplayConfig, IslandConfig, TerrainId } from '../config/gameplay-config';
import { validateGameplayConfig } from '../config/validate-gameplay-config';
import { arenaRect, cellAt, cellCentre, cellRect, isInsideArena } from './arena-geometry';
import { createIslandGrid, getIslandGrid } from './island-grid';

const sand = 'sand' as TerrainId;

function island(column: number, row: number, widthTiles = 2, heightTiles = 2): IslandConfig {
  return { column, row, widthTiles, heightTiles, terrain: sand };
}

function withIslands(islands: readonly IslandConfig[]): GameplayConfig {
  return {
    ...defaultGameplayConfig,
    arena: { ...defaultGameplayConfig.arena, islands },
  };
}

function arenaProblems(config: GameplayConfig): string[] {
  return validateGameplayConfig(config)
    .filter((problem) => problem.path.startsWith('arena') || problem.path === 'player.spawnTile')
    .map((problem) => `${problem.path}: ${problem.message}`);
}

describe('arena geometry', () => {
  const arena = { tileSize: 64, widthTiles: 30, heightTiles: 17, islands: [] };

  it('maps cells to world px and back', () => {
    expect(arenaRect(arena)).toEqual({ x: 0, y: 0, width: 1920, height: 1088 });
    expect(cellCentre(arena, { column: 15, row: 12 })).toEqual({ x: 992, y: 800 });
    expect(cellRect(arena, 2, 1)).toEqual({ x: 128, y: 64, width: 64, height: 64 });
    expect(cellAt(arena, { x: 992, y: 800 })).toEqual({ column: 15, row: 12 });
    expect(cellAt(arena, { x: -1, y: 0 })).toEqual({ column: -1, row: 0 });
  });

  it('knows whether a point is inside the arena, edges included', () => {
    expect(isInsideArena(arena, { x: 0, y: 1088 })).toBe(true);
    expect(isInsideArena(arena, { x: 1920.5, y: 10 })).toBe(false);
  });
});

describe('island grid', () => {
  it('marks exactly the island cells and nothing outside the arena', () => {
    const grid = createIslandGrid({
      tileSize: 64,
      widthTiles: 6,
      heightTiles: 5,
      islands: [island(1, 1, 3, 2)],
    });

    expect(grid.isIsland(1, 1)).toBe(true);
    expect(grid.isIsland(3, 2)).toBe(true);
    expect(grid.isIsland(4, 2)).toBe(false);
    expect(grid.isIsland(1, 3)).toBe(false);
    expect(grid.isIsland(-1, 1)).toBe(false);
    expect(grid.isIsland(1, 99)).toBe(false);
  });

  it('is built once per arena config', () => {
    expect(getIslandGrid(defaultGameplayConfig.arena)).toBe(
      getIslandGrid(defaultGameplayConfig.arena),
    );
  });
});

describe('arena validation', () => {
  it('accepts the default map, which has water, islands and a free spawn (GP-13)', () => {
    expect(arenaProblems(defaultGameplayConfig)).toEqual([]);
    expect(defaultGameplayConfig.arena.islands.length).toBeGreaterThanOrEqual(2);
  });

  it('needs at least one island', () => {
    expect(arenaProblems(withIslands([]))).toEqual([
      'arena.islands: needs at least one island (GP-13)',
    ]);
  });

  it('rejects overlapping, tiny, fractional and edge-touching islands', () => {
    expect(arenaProblems(withIslands([island(2, 2, 3, 3), island(4, 4)]))).toEqual([
      'arena.islands.1: overlaps arena.islands.0',
    ]);
    expect(arenaProblems(withIslands([island(2, 2, 1, 3)]))).toEqual([
      'arena.islands.0: must be at least 2 × 2 tiles',
    ]);
    expect(arenaProblems(withIslands([island(2.5, 2)]))).toEqual([
      'arena.islands.0: position and size must be whole tiles',
    ]);
    expect(arenaProblems(withIslands([island(0, 3)]))).toEqual([
      'arena.islands.0: must leave one tile of water to the arena edge',
    ]);
    expect(arenaProblems(withIslands([island(28, 3)]))).toEqual([
      'arena.islands.0: must leave one tile of water to the arena edge',
    ]);
  });

  it('keeps the player spawn and its neighbours in open water', () => {
    const { column, row } = defaultGameplayConfig.player.spawnTile;
    expect(arenaProblems(withIslands([island(column + 1, row + 1)]))).toEqual([
      'player.spawnTile: the spawn cell and its neighbours must be open water',
    ]);
  });
});
