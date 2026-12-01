// The arena edge blocks ships (GP-05): a circle is kept fully inside the arena. Clamping each axis on
// its own lets a ship that sails into the edge at an angle slide along it.
import type { Rect } from '../../shared/math/segment';
import type { Vec2 } from '../../shared/math/vec2';

function clampAxis(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value));
}

/** The closest position to `position` where a circle of `radius` lies inside `bounds`. */
export function clampCircleInside(position: Vec2, radius: number, bounds: Rect): Vec2 {
  const x = clampAxis(position.x, bounds.x + radius, bounds.x + bounds.width - radius);
  const y = clampAxis(position.y, bounds.y + radius, bounds.y + bounds.height - radius);
  return x === position.x && y === position.y ? position : { x, y };
}
