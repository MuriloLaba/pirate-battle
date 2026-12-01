// Swept test of a moving circle against island cells (D10): a fast projectile cannot pass a corner or
// a thin island between two steps. Each cell grows by the radius (the circle's Minkowski sum with
// square corners: slightly generous at cell corners, never missing a hit).
import type { IslandGrid } from '../arena/island-grid';
import { segmentRectEntry } from '../../shared/math/segment';
import type { Vec2 } from '../../shared/math/vec2';

/** Fraction t in [0, 1] along [start, end] where the circle first touches an island, or `null`. */
export function sweepCircleAgainstIslands(
  start: Vec2,
  end: Vec2,
  radius: number,
  grid: IslandGrid,
  tileSize: number,
): number | null {
  const firstColumn = Math.floor((Math.min(start.x, end.x) - radius) / tileSize);
  const lastColumn = Math.floor((Math.max(start.x, end.x) + radius) / tileSize);
  const firstRow = Math.floor((Math.min(start.y, end.y) - radius) / tileSize);
  const lastRow = Math.floor((Math.max(start.y, end.y) + radius) / tileSize);
  let earliest: number | null = null;
  for (let row = firstRow; row <= lastRow; row += 1) {
    for (let column = firstColumn; column <= lastColumn; column += 1) {
      if (!grid.isIsland(column, row)) continue;
      const t = segmentRectEntry(start, end, {
        x: column * tileSize - radius,
        y: row * tileSize - radius,
        width: tileSize + 2 * radius,
        height: tileSize + 2 * radius,
      });
      if (t !== null && (earliest === null || t < earliest)) earliest = t;
    }
  }
  return earliest;
}
