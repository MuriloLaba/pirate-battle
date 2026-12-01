// Immutable 2D vectors in world pixels. Screen convention: x grows right, y grows down.

export interface Vec2 {
  readonly x: number;
  readonly y: number;
}

export const ZERO_VEC2: Vec2 = Object.freeze({ x: 0, y: 0 });

export function vec2(x: number, y: number): Vec2 {
  return { x, y };
}

export function add(a: Vec2, b: Vec2): Vec2 {
  return { x: a.x + b.x, y: a.y + b.y };
}

export function subtract(a: Vec2, b: Vec2): Vec2 {
  return { x: a.x - b.x, y: a.y - b.y };
}

export function scale(v: Vec2, factor: number): Vec2 {
  return { x: v.x * factor, y: v.y * factor };
}

/** `a + b * factor`, the common "move along a direction" step, in one allocation. */
export function addScaled(a: Vec2, b: Vec2, factor: number): Vec2 {
  return { x: a.x + b.x * factor, y: a.y + b.y * factor };
}

export function dot(a: Vec2, b: Vec2): number {
  return a.x * b.x + a.y * b.y;
}

/** z component of the 3D cross product; positive when `b` is clockwise from `a` on screen. */
export function cross(a: Vec2, b: Vec2): number {
  return a.x * b.y - a.y * b.x;
}

export function lengthSquared(v: Vec2): number {
  return v.x * v.x + v.y * v.y;
}

export function length(v: Vec2): number {
  return Math.sqrt(lengthSquared(v));
}

export function distanceSquared(a: Vec2, b: Vec2): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return dx * dx + dy * dy;
}

export function distance(a: Vec2, b: Vec2): number {
  return Math.sqrt(distanceSquared(a, b));
}

/** Unit vector in the direction of `v`; the zero vector stays zero. */
export function normalize(v: Vec2): Vec2 {
  const len = length(v);
  return len === 0 ? ZERO_VEC2 : { x: v.x / len, y: v.y / len };
}

/** Same direction, length at most `maxLength`. */
export function clampLength(v: Vec2, maxLength: number): Vec2 {
  const lenSq = lengthSquared(v);
  if (lenSq <= maxLength * maxLength) return v;
  return scale(v, maxLength / Math.sqrt(lenSq));
}

export function lerp(a: Vec2, b: Vec2, t: number): Vec2 {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

export function equals(a: Vec2, b: Vec2, epsilon = 0): boolean {
  return Math.abs(a.x - b.x) <= epsilon && Math.abs(a.y - b.y) <= epsilon;
}
