// Where the next enemy may appear (GP-12, GDD §8): a water cell on the arena's outer ring whose
// 3 × 3 block holds no island and no ship, far enough from the player. One of the free cells is
// picked with the match's random source, so a seed replays the same spawns.
import { cellCentre, cellRect, type Cell } from '../arena/arena-geometry';
import type { IslandGrid } from '../arena/island-grid';
import type { ArenaConfig } from '../config/gameplay-config';
import { randomInt, type RandomSource } from '../../shared/random/random-source';
import { distance, type Vec2 } from '../../shared/math/vec2';

export interface ShipFootprint {
  readonly position: Vec2;
  readonly radius: number;
}

export interface SpawnPickerInput {
  readonly arena: ArenaConfig;
  readonly grid: IslandGrid;
  /** The player's ship; spawns keep `minDistanceFromPlayer` away from it. */
  readonly player: Vec2 | undefined;
  readonly minDistanceFromPlayer: number;
  /** Every ship in the arena, the player's included. */
  readonly ships: readonly ShipFootprint[];
  readonly random: RandomSource;
}

/** Cells of the outer ring, clockwise from the top-left corner. */
export function marginCells(arena: ArenaConfig): Cell[] {
  const { widthTiles: columns, heightTiles: rows } = arena;
  const cells: Cell[] = [];
  for (let column = 0; column < columns; column += 1) cells.push({ column, row: 0 });
  for (let row = 1; row < rows; row += 1) cells.push({ column: columns - 1, row });
  for (let column = columns - 2; column >= 0; column -= 1) cells.push({ column, row: rows - 1 });
  for (let row = rows - 2; row >= 1; row -= 1) cells.push({ column: 0, row });
  return cells;
}

function blockTouchesShip(
  arena: ArenaConfig,
  cell: Cell,
  ships: readonly ShipFootprint[],
): boolean {
  const { x, y, width } = cellRect(arena, cell.column - 1, cell.row - 1);
  const size = width * 3;
  return ships.some(({ position, radius }) => {
    const nearestX = Math.min(Math.max(position.x, x), x + size);
    const nearestY = Math.min(Math.max(position.y, y), y + size);
    return distance(position, { x: nearestX, y: nearestY }) < radius;
  });
}

function blockHasIsland(grid: IslandGrid, cell: Cell): boolean {
  for (let row = cell.row - 1; row <= cell.row + 1; row += 1) {
    for (let column = cell.column - 1; column <= cell.column + 1; column += 1) {
      if (grid.isIsland(column, row)) return true;
    }
  }
  return false;
}

/** Every margin cell an enemy may appear on now. */
export function freeSpawnCells(input: Omit<SpawnPickerInput, 'random'>): Cell[] {
  const { arena, grid, player, minDistanceFromPlayer, ships } = input;
  return marginCells(arena).filter(
    (cell) =>
      !blockHasIsland(grid, cell) &&
      !blockTouchesShip(arena, cell, ships) &&
      (player === undefined || distance(cellCentre(arena, cell), player) >= minDistanceFromPlayer),
  );
}

/** Centre of a random free margin cell, or `undefined` when none is free right now. */
export function pickSpawnPoint(input: SpawnPickerInput): Vec2 | undefined {
  const cells = freeSpawnCells(input);
  if (cells.length === 0) return undefined;
  const cell = cells[randomInt(input.random, 0, cells.length - 1)];
  return cell && cellCentre(input.arena, cell);
}
