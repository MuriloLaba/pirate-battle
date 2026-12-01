// The two settings the player controls on the Options screen (SC-02) and how they are validated.

export interface PlayerOptions {
  /** Game session time, seconds of active play. */
  readonly sessionSeconds: number;
  /** Enemy spawn time, seconds between spawns. */
  readonly spawnIntervalSeconds: number;
}

export type PlayerOptionField = keyof PlayerOptions;

export interface NumericLimit {
  readonly min: number;
  readonly max: number;
  /** Allowed values are `min + k * step`. */
  readonly step: number;
}

export type PlayerOptionLimits = Readonly<Record<PlayerOptionField, NumericLimit>>;

export type OptionErrorCode = 'not-a-number' | 'below-min' | 'above-max' | 'off-step';

export interface OptionError {
  readonly field: PlayerOptionField;
  readonly code: OptionErrorCode;
  readonly limit: NumericLimit;
}

export type OptionsValidation =
  | { readonly ok: true; readonly value: PlayerOptions }
  | { readonly ok: false; readonly errors: readonly OptionError[] };

/**
 * Values are compared as integers of thousandths, so steps such as 0.5 s never fail on
 * floating-point noise (1.5 is 1500 thousandths, an exact multiple of 500).
 */
const PRECISION = 1000;

function toFixedUnits(value: number): number {
  return Math.round(value * PRECISION);
}

function checkField(
  field: PlayerOptionField,
  value: number,
  limit: NumericLimit,
): OptionError | undefined {
  if (!Number.isFinite(value)) return { field, code: 'not-a-number', limit };
  const units = toFixedUnits(value);
  if (Math.abs(value * PRECISION - units) > 1e-6) return { field, code: 'off-step', limit };
  if (units < toFixedUnits(limit.min)) return { field, code: 'below-min', limit };
  if (units > toFixedUnits(limit.max)) return { field, code: 'above-max', limit };
  if ((units - toFixedUnits(limit.min)) % toFixedUnits(limit.step) !== 0) {
    return { field, code: 'off-step', limit };
  }
  return undefined;
}

export function validatePlayerOptions(
  options: PlayerOptions,
  limits: PlayerOptionLimits,
): OptionsValidation {
  const errors = (Object.keys(limits) as PlayerOptionField[])
    .map((field) => checkField(field, options[field], limits[field]))
    .filter((error): error is OptionError => error !== undefined);
  return errors.length === 0 ? { ok: true, value: options } : { ok: false, errors };
}
