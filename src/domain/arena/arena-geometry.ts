// Conversions between arena tiles and world pixels. The arena's top-left corner is the world origin.
import type { ArenaConfig } from '../config/gameplay-config';
import type { Rect } from '../../shared/math/segment';
import type { Vec2 } from '../../shared/math/vec2';

/** A cell of the arena grid, in tiles from the top-left corner. */
export interface Cell {
  readonly column: number;
  readonly row: number;
}

/** The whole arena in world px. */
export function arenaRect(arena: ArenaConfig): Rect {
  return {
    x: 0,
    y: 0,
    width: arena.widthTiles * arena.tileSize,
    height: arena.heightTiles * arena.tileSize,
  };
}

/** Centre of a cell, world px. */
export function cellCentre(arena: Pick<ArenaConfig, 'tileSize'>, cell: Cell): Vec2 {
  return {
    x: (cell.column + 0.5) * arena.tileSize,
    y: (cell.row + 0.5) * arena.tileSize,
  };
}

/** Area covered by a cell, world px. */
export function cellRect(arena: Pick<ArenaConfig, 'tileSize'>, column: number, row: number): Rect {
  return {
    x: column * arena.tileSize,
    y: row * arena.tileSize,
    width: arena.tileSize,
    height: arena.tileSize,
  };
}

/** Cell containing a world position (may lie outside the arena). */
export function cellAt(arena: Pick<ArenaConfig, 'tileSize'>, position: Vec2): Cell {
  return {
    column: Math.floor(position.x / arena.tileSize),
    row: Math.floor(position.y / arena.tileSize),
  };
}

/** Whether a point lies inside the arena (edges included). */
export function isInsideArena(arena: ArenaConfig, position: Vec2): boolean {
  const rect = arenaRect(arena);
  return (
    position.x >= rect.x &&
    position.y >= rect.y &&
    position.x <= rect.x + rect.width &&
    position.y <= rect.y + rect.height
  );
}
