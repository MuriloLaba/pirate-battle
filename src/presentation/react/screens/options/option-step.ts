// The −/+ buttons of an option (SC-02): one step along the allowed grid, within the limits. A value
// between steps moves to the neighbouring step in that direction (95 goes down to 90, up to 100).
import type { NumericLimit } from '../../../../domain/config/player-options';

/** Forgives float noise such as 2.9999999 steps. */
const EPSILON = 1e-9;

export function stepOption(
  value: number,
  { min, max, step }: NumericLimit,
  direction: -1 | 1,
): number {
  const position = (value - min) / step;
  const index =
    direction > 0 ? Math.floor(position + EPSILON) + 1 : Math.ceil(position - EPSILON) - 1;
  const next = Math.min(max, Math.max(min, min + index * step));
  return Number(next.toFixed(3));
}
