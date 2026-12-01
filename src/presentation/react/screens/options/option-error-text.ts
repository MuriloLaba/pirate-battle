// What the Options screen says about a value it cannot accept (SC-02, UI-06): the rule broken and
// the allowed values, never just "invalid".
import type { NumericLimit, OptionError } from '../../../../domain/config/player-options';

/** Seconds as people write them: 3, 2.5. */
export function formatSeconds(value: number): string {
  return `${String(Number(value.toFixed(3)))} s`;
}

export function describeLimit({ min, max, step }: NumericLimit): string {
  return `${formatSeconds(min)} to ${formatSeconds(max)}, in steps of ${formatSeconds(step)}`;
}

/** The allowed range in a few words: "60 s to 180 s". */
function rangeText({ min, max }: NumericLimit): string {
  return `${formatSeconds(min)} to ${formatSeconds(max)}`;
}

/** Every message names the allowed values, so the player knows what to type without the hint. */
export function optionErrorText({ code, limit }: OptionError): string {
  switch (code) {
    case 'not-a-number':
      return `Enter a number of seconds, ${rangeText(limit)}.`;
    case 'below-min':
      return `Too low. Allowed: ${rangeText(limit)}.`;
    case 'above-max':
      return `Too high. Allowed: ${rangeText(limit)}.`;
    case 'off-step': {
      const stepFromMin = (k: number) => formatSeconds(limit.min + k * limit.step);
      return `Use steps of ${formatSeconds(limit.step)}, such as ${stepFromMin(0)}, ${stepFromMin(1)} or ${stepFromMin(2)}.`;
    }
  }
}
