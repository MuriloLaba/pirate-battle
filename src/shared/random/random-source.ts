// Seeded randomness. Rules never call Math.random (lint-enforced); they receive a RandomSource.

export interface RandomSource {
  /** Uniform float in [0, 1). */
  next(): number;
}

const UINT32_RANGE = 4294967296;

/**
 * Mulberry32: tiny, fast 32-bit generator with good distribution for gameplay. Same seed, same
 * sequence on every machine, which makes matches and E2E runs reproducible (TE-15).
 */
export function createMulberry32(seed: number): RandomSource {
  let state = seed >>> 0;
  return {
    next() {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / UINT32_RANGE;
    },
  };
}

/** Uniform float in [min, max). */
export function randomRange(random: RandomSource, min: number, max: number): number {
  return min + (max - min) * random.next();
}

/** Uniform integer in [min, max]. */
export function randomInt(random: RandomSource, min: number, max: number): number {
  return min + Math.floor(random.next() * (max - min + 1));
}

/**
 * Picks an item with probability proportional to its weight. Items with weight 0 are never
 * picked. Returns `undefined` for an empty list or when every weight is 0.
 */
export function pickWeighted<T>(
  random: RandomSource,
  items: readonly T[],
  weightOf: (item: T) => number,
): T | undefined {
  const total = items.reduce((sum, item) => sum + Math.max(0, weightOf(item)), 0);
  if (total <= 0) return undefined;
  let roll = random.next() * total;
  let lastPickable: T | undefined;
  for (const item of items) {
    const weight = Math.max(0, weightOf(item));
    if (weight === 0) continue;
    lastPickable = item;
    roll -= weight;
    if (roll < 0) return item;
  }
  // Only reached through floating-point rounding when the roll lands exactly on the total.
  return lastPickable;
}
