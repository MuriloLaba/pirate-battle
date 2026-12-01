// Headings in radians. 0 points up the screen (the ship sprites face up) and angles grow clockwise,
// so +π/2 points right. Every rotation in the game uses this one convention.
import type { Vec2 } from './vec2';

const TWO_PI = Math.PI * 2;

/** Wraps any angle into (-π, π]. */
export function wrapAngle(angle: number): number {
  const wrapped = ((((angle + Math.PI) % TWO_PI) + TWO_PI) % TWO_PI) - Math.PI;
  return wrapped === -Math.PI ? Math.PI : wrapped;
}

/** Signed smallest rotation from `from` to `to`, in (-π, π]; positive is clockwise. */
export function angleDelta(from: number, to: number): number {
  return wrapAngle(to - from);
}

/** Rotates `current` toward `target` by at most `maxStep` radians, never overshooting. */
export function turnToward(current: number, target: number, maxStep: number): number {
  const delta = angleDelta(current, target);
  if (Math.abs(delta) <= maxStep) return wrapAngle(target);
  return wrapAngle(current + Math.sign(delta) * maxStep);
}

/** Unit vector pointing along `heading`. */
export function headingToVector(heading: number): Vec2 {
  return { x: Math.sin(heading), y: -Math.cos(heading) };
}

/** Unit vector pointing to the right-hand side (starboard) of `heading`. */
export function headingRight(heading: number): Vec2 {
  return { x: Math.cos(heading), y: Math.sin(heading) };
}

/** Heading of a direction vector; the zero vector maps to 0. */
export function vectorToHeading(direction: Vec2): number {
  if (direction.x === 0 && direction.y === 0) return 0;
  return Math.atan2(direction.x, -direction.y);
}

export function degreesToRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}
