// How battered a ship looks for its remaining health (GDD §10, GP-29). Thresholds are data
// (content/ships/ship-looks.ts); stage 0 is intact and the last stage is the wreck.

/**
 * The stage for a health fraction in [0, 1]: the index of the first threshold the fraction is above,
 * or `thresholds.length` (the wreck) when it is above none. Thresholds go from high to low.
 */
export function damageStage(healthFraction: number, thresholds: readonly number[]): number {
  const index = thresholds.findIndex((threshold) => healthFraction > threshold);
  return index === -1 ? thresholds.length : index;
}

/** Remaining health as a fraction of the maximum, clamped to [0, 1]. */
export function healthFraction(current: number, max: number): number {
  if (max <= 0) return 0;
  return Math.min(1, Math.max(0, current / max));
}
