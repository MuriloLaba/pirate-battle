// Pushes a ship's circle out of island cells along the contact normal, so a ship that sails into an
// island slides along its shore instead of stopping dead (GP-05, GP-09, ARCHITECTURE §5).
import { cellRect } from '../arena/arena-geometry';
import type { IslandGrid } from '../arena/island-grid';
import type { Rect } from '../../shared/math/segment';
import type { Vec2 } from '../../shared/math/vec2';

/** Overlaps resolved per call, deepest first; an inside corner of an island needs two. */
const MAX_PASSES = 4;

function clamp(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value));
}

interface Exit {
  readonly distance: number;
  readonly to: Vec2;
  readonly open: boolean;
}

/** Moves a centre lying inside an island cell to the nearest side that opens onto water. */
function pushOutOfCell(
  position: Vec2,
  radius: number,
  rect: Rect,
  isOpen: (columnStep: number, rowStep: number) => boolean,
): Vec2 {
  const right = rect.x + rect.width;
  const bottom = rect.y + rect.height;
  const exits: readonly Exit[] = [
    {
      distance: position.x - rect.x,
      to: { x: rect.x - radius, y: position.y },
      open: isOpen(-1, 0),
    },
    { distance: right - position.x, to: { x: right + radius, y: position.y }, open: isOpen(1, 0) },
    {
      distance: position.y - rect.y,
      to: { x: position.x, y: rect.y - radius },
      open: isOpen(0, -1),
    },
    {
      distance: bottom - position.y,
      to: { x: position.x, y: bottom + radius },
      open: isOpen(0, 1),
    },
  ];
  const openExits = exits.filter((exit) => exit.open);
  const choices = openExits.length > 0 ? openExits : exits;
  return choices.reduce((best, exit) => (exit.distance < best.distance ? exit : best)).to;
}

interface Contact {
  readonly column: number;
  readonly row: number;
  /** Distance from the centre to the cell, px; 0 when the centre is inside it. */
  readonly distance: number;
  readonly dx: number;
  readonly dy: number;
}

/** The island cell the circle overlaps most, or `null`. */
function deepestContact(position: Vec2, radius: number, grid: IslandGrid, tileSize: number) {
  let deepest: Contact | null = null;
  const firstColumn = Math.floor((position.x - radius) / tileSize);
  const lastColumn = Math.floor((position.x + radius) / tileSize);
  const firstRow = Math.floor((position.y - radius) / tileSize);
  const lastRow = Math.floor((position.y + radius) / tileSize);
  for (let row = firstRow; row <= lastRow; row += 1) {
    for (let column = firstColumn; column <= lastColumn; column += 1) {
      if (!grid.isIsland(column, row)) continue;
      const rect = cellRect({ tileSize }, column, row);
      const dx = position.x - clamp(position.x, rect.x, rect.x + rect.width);
      const dy = position.y - clamp(position.y, rect.y, rect.y + rect.height);
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance >= radius) continue;
      if (deepest === null || distance < deepest.distance) {
        deepest = { column, row, distance, dx, dy };
      }
    }
  }
  return deepest;
}

/**
 * Where a circle of `radius` at `position` ends up once it no longer overlaps any island cell.
 * The deepest overlap is resolved first: along a straight shore that is the cell the ship faces,
 * so the seam between two cells never nudges the ship sideways.
 */
export function pushCircleOutOfIslands(
  position: Vec2,
  radius: number,
  grid: IslandGrid,
  tileSize: number,
): Vec2 {
  let current = position;
  for (let pass = 0; pass < MAX_PASSES; pass += 1) {
    const contact = deepestContact(current, radius, grid, tileSize);
    if (contact === null) break;
    const { column, row, distance, dx, dy } = contact;
    if (distance > 0) {
      const push = (radius - distance) / distance;
      current = { x: current.x + dx * push, y: current.y + dy * push };
    } else {
      current = pushOutOfCell(
        current,
        radius,
        cellRect({ tileSize }, column, row),
        (columnStep, rowStep) => !grid.isIsland(column + columnStep, row + rowStep),
      );
    }
  }
  return current;
}
