import { describe, expect, it } from 'vitest';

import { tileSprites } from '../../../content/assets/sprite-bundles';
import { arenaDecorations } from '../../../content/arena/arena-decorations';
import { terrainIds } from '../../../content/arena/arena-map';
import { terrainTiles, waterTile } from '../../../content/arena/terrain-tiles';
import { defaultGameplayConfig } from '../../../content/gameplay/default-gameplay-config';
import type { IslandConfig, TerrainId } from '../../../domain/config/gameplay-config';
import { createIslandGrid } from '../../../domain/arena/island-grid';
import { seriesAlias, UnknownSpriteError } from '../assets/resolve-sprite-bundle';
import { fitsTerrain, islandTileLayout, TerrainSizeError } from './island-tile-layout';

function island(terrain: TerrainId, widthTiles: number, heightTiles: number): IslandConfig {
  return { column: 2, row: 1, widthTiles, heightTiles, terrain };
}

function tiles(terrain: TerrainId) {
  const art = terrainTiles[terrain];
  if (!art) throw new Error(`no art for ${terrain}`);
  return art;
}

function grid(placed: readonly { tile: number }[], width: number): number[][] {
  const rows: number[][] = [];
  placed.forEach((cell, index) => {
    const row = Math.floor(index / width);
    (rows[row] ??= []).push(cell.tile);
  });
  return rows;
}

describe('island tile layout (P3.1)', () => {
  it('draws the 3 × 3 sand island exactly as the sheet does and refuses other sizes', () => {
    const placed = islandTileLayout(island(terrainIds.sand, 3, 3), tiles(terrainIds.sand));
    expect(grid(placed, 3)).toEqual([
      [1, 2, 3],
      [17, 18, 19],
      [33, 34, 35],
    ]);
    expect(placed[0]).toEqual({ column: 2, row: 1, tile: 1 });
    expect(() => islandTileLayout(island(terrainIds.sand, 5, 3), tiles(terrainIds.sand))).toThrow(
      TerrainSizeError,
    );
  });

  it('draws the grass island as the 4 × 4 block of the sheet and refuses other sizes', () => {
    const placed = islandTileLayout(island(terrainIds.grass, 4, 4), tiles(terrainIds.grass));
    expect(grid(placed, 4)).toEqual([
      [6, 7, 8, 9],
      [22, 23, 24, 25],
      [38, 39, 40, 41],
      [54, 55, 56, 57],
    ]);
    expect(() => islandTileLayout(island(terrainIds.grass, 5, 4), tiles(terrainIds.grass))).toThrow(
      TerrainSizeError,
    );
  });
});

describe('default arena art', () => {
  const { arena } = defaultGameplayConfig;

  it('has tile art for every island, at a size the art supports', () => {
    for (const each of arena.islands) {
      expect(fitsTerrain(each, tiles(each.terrain))).toBe(true);
    }
  });

  it('puts every decoration on an island', () => {
    const islands = createIslandGrid(arena);
    for (const decoration of arenaDecorations) {
      expect(islands.isIsland(decoration.column, decoration.row)).toBe(true);
    }
  });

  it('uses only tiles that exist in the tile series', () => {
    const used = [
      waterTile,
      ...arenaDecorations.map((decoration) => decoration.tile),
      ...Object.values(terrainTiles).flatMap((art) => [
        ...Object.values(art.corners),
        ...Object.values(art.edges).flat(),
        ...art.centre.flat(),
      ]),
    ];
    for (const tile of used) expect(() => seriesAlias(tileSprites, tile)).not.toThrow();
    expect(() => seriesAlias(tileSprites, 97)).toThrow(UnknownSpriteError);
  });
});
