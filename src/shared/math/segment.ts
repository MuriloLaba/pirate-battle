// Segment queries used by swept collision (a projectile moving from `start` to `end` in one step).
import { add, dot, lengthSquared, scale, subtract, type Vec2 } from './vec2';

/** Point of the segment [start, end] closest to `point`. */
export function closestPointOnSegment(start: Vec2, end: Vec2, point: Vec2): Vec2 {
  const segment = subtract(end, start);
  const lenSq = lengthSquared(segment);
  if (lenSq === 0) return start;
  const t = Math.min(1, Math.max(0, dot(subtract(point, start), segment) / lenSq));
  return add(start, scale(segment, t));
}

/**
 * Fraction t in [0, 1] along [start, end] where the segment first touches the circle, or `null`
 * when it never does. A segment starting inside the circle touches it at t = 0.
 */
export function segmentCircleEntry(
  start: Vec2,
  end: Vec2,
  center: Vec2,
  radius: number,
): number | null {
  const direction = subtract(end, start);
  const fromCenter = subtract(start, center);
  const c = lengthSquared(fromCenter) - radius * radius;
  if (c <= 0) return 0;

  const a = lengthSquared(direction);
  if (a === 0) return null;
  const b = 2 * dot(fromCenter, direction);
  const discriminant = b * b - 4 * a * c;
  if (discriminant < 0) return null;

  const t = (-b - Math.sqrt(discriminant)) / (2 * a);
  return t >= 0 && t <= 1 ? t : null;
}

/** Axis-aligned rectangle in world pixels. */
export interface Rect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/**
 * Fraction t in [0, 1] where the segment first enters the rectangle (slab method), or `null`.
 * A segment starting inside the rectangle enters at t = 0.
 */
export function segmentRectEntry(start: Vec2, end: Vec2, rect: Rect): number | null {
  let tMin = 0;
  let tMax = 1;
  const axes: readonly [number, number, number, number][] = [
    [start.x, end.x - start.x, rect.x, rect.x + rect.width],
    [start.y, end.y - start.y, rect.y, rect.y + rect.height],
  ];
  for (const [origin, delta, low, high] of axes) {
    if (delta === 0) {
      if (origin < low || origin > high) return null;
      continue;
    }
    const t1 = (low - origin) / delta;
    const t2 = (high - origin) / delta;
    tMin = Math.max(tMin, Math.min(t1, t2));
    tMax = Math.min(tMax, Math.max(t1, t2));
    if (tMin > tMax) return null;
  }
  return tMin;
}
