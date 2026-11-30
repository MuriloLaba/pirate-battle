// Uniform grid broad phase (D10): circles go into every cell their bounding box touches, and a query
// returns what shares a cell with a rectangle. Rebuilt each step; buckets are reused, so a step
// allocates nothing once the grid has warmed up.
import type { Rect } from '../../shared/math/segment';
import type { Vec2 } from '../../shared/math/vec2';

export interface SpatialHash<Id> {
  clear(): void;
  insert(id: Id, centre: Vec2, radius: number): void;
  /** Ids in the cells the rectangle touches, each once, written into `out` (emptied first). */
  query(rect: Rect, out: Id[]): Id[];
}

/** Cells per axis that keys tell apart, centred on the origin; far beyond any arena. */
const KEY_SPAN = 1 << 16;

export function createSpatialHash<Id>(cellSize: number): SpatialHash<Id> {
  const buckets = new Map<number, Id[]>();
  const seen = new Set<Id>();
  const keyOf = (column: number, row: number) =>
    (column + KEY_SPAN / 2) * KEY_SPAN + (row + KEY_SPAN / 2);
  const cellOf = (value: number) => Math.floor(value / cellSize);

  return {
    clear() {
      for (const bucket of buckets.values()) bucket.length = 0;
    },
    insert(id, centre, radius) {
      for (let row = cellOf(centre.y - radius); row <= cellOf(centre.y + radius); row += 1) {
        for (
          let column = cellOf(centre.x - radius);
          column <= cellOf(centre.x + radius);
          column += 1
        ) {
          const key = keyOf(column, row);
          let bucket = buckets.get(key);
          if (!bucket) {
            bucket = [];
            buckets.set(key, bucket);
          }
          bucket.push(id);
        }
      }
    },
    query(rect, out) {
      out.length = 0;
      seen.clear();
      for (let row = cellOf(rect.y); row <= cellOf(rect.y + rect.height); row += 1) {
        for (let column = cellOf(rect.x); column <= cellOf(rect.x + rect.width); column += 1) {
          for (const id of buckets.get(keyOf(column, row)) ?? []) {
            if (seen.has(id)) continue;
            seen.add(id);
            out.push(id);
          }
        }
      }
      return out;
    },
  };
}
