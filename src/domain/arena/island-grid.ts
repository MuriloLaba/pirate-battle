// Which arena cells are island (GP-13). Built once per arena config and shared by every system that
// collides with islands; the config is frozen for the whole match (SC-09), so caching it is safe.
import type { ArenaConfig, IslandConfig } from '../config/gameplay-config';

export interface IslandGrid {
  readonly columns: number;
  readonly rows: number;
  /** True for island cells. Cells outside the arena are never island (the edge is handled apart). */
  isIsland(column: number, row: number): boolean;
}

/** Cells covered by one island, row by row. */
export function* islandCells(island: IslandConfig): Generator<{ column: number; row: number }> {
  for (let row = island.row; row < island.row + island.heightTiles; row += 1) {
    for (let column = island.column; column < island.column + island.widthTiles; column += 1) {
      yield { column, row };
    }
  }
}

export function createIslandGrid(arena: ArenaConfig): IslandGrid {
  const columns = arena.widthTiles;
  const rows = arena.heightTiles;
  const cells = new Uint8Array(columns * rows);
  for (const island of arena.islands) {
    for (const { column, row } of islandCells(island)) {
      if (column >= 0 && row >= 0 && column < columns && row < rows) {
        cells[row * columns + column] = 1;
      }
    }
  }
  return {
    columns,
    rows,
    isIsland(column, row) {
      if (column < 0 || row < 0 || column >= columns || row >= rows) return false;
      return cells[row * columns + column] === 1;
    },
  };
}

const gridByArena = new WeakMap<ArenaConfig, IslandGrid>();

/** The island grid of an arena, built on first use. */
export function getIslandGrid(arena: ArenaConfig): IslandGrid {
  let grid = gridByArena.get(arena);
  if (!grid) {
    grid = createIslandGrid(arena);
    gridByArena.set(arena, grid);
  }
  return grid;
}
