// Which tile art goes on each cell of a rectangular island (P3.1, D32): corners, repeated edges and
// a repeated centre pattern. Pure, so the tiling is unit-tested without Pixi.
import type { TerrainTiles } from '../../../content/arena/terrain-tiles';
import type { IslandConfig } from '../../../domain/config/gameplay-config';

export interface PlacedTile {
  readonly column: number;
  readonly row: number;
  /** File number in the tile series. */
  readonly tile: number;
}

export class EmptyTilePatternError extends Error {
  constructor() {
    super('A terrain edge or centre pattern has no tiles.');
    this.name = 'EmptyTilePatternError';
  }
}

export class TerrainSizeError extends Error {
  constructor(island: IslandConfig) {
    super(
      `Island at (${island.column}, ${island.row}) is ${island.widthTiles} × ${island.heightTiles}; its terrain art ` +
        `"${island.terrain}" only fits one size.`,
    );
    this.name = 'TerrainSizeError';
  }
}

/** Whether the terrain art can draw an island of this size without seams. */
export function fitsTerrain(island: IslandConfig, tiles: TerrainTiles): boolean {
  const size = tiles.fixedSize;
  return (
    size === undefined ||
    (size.widthTiles === island.widthTiles && size.heightTiles === island.heightTiles)
  );
}

function cycle<Item>(items: readonly Item[], index: number): Item {
  const item = items[index % items.length];
  if (item === undefined) throw new EmptyTilePatternError();
  return item;
}

function tileAt(tiles: TerrainTiles, x: number, y: number, width: number, height: number): number {
  const top = y === 0;
  const bottom = y === height - 1;
  const left = x === 0;
  const right = x === width - 1;
  const { corners, edges } = tiles;
  if (top && left) return corners.topLeft;
  if (top && right) return corners.topRight;
  if (bottom && left) return corners.bottomLeft;
  if (bottom && right) return corners.bottomRight;
  if (top) return cycle(edges.top, x - 1);
  if (bottom) return cycle(edges.bottom, x - 1);
  if (left) return cycle(edges.left, y - 1);
  if (right) return cycle(edges.right, y - 1);
  return cycle(cycle(tiles.centre, y - 1), x - 1);
}

/** One tile per island cell, row by row. */
export function islandTileLayout(island: IslandConfig, tiles: TerrainTiles): readonly PlacedTile[] {
  if (!fitsTerrain(island, tiles)) throw new TerrainSizeError(island);
  const placed: PlacedTile[] = [];
  for (let y = 0; y < island.heightTiles; y += 1) {
    for (let x = 0; x < island.widthTiles; x += 1) {
      placed.push({
        column: island.column + x,
        row: island.row + y,
        tile: tileAt(tiles, x, y, island.widthTiles, island.heightTiles),
      });
    }
  }
  return placed;
}
