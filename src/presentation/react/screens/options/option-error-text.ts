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

export function optionErrorText({ code, limit }: OptionError): string {
  switch (code) {
    case 'not-a-number':
      return 'Enter a number of seconds.';
    case 'below-min':
      return `Use at least ${formatSeconds(limit.min)}.`;
    case 'above-max':
      return `Use at most ${formatSeconds(limit.max)}.`;
    case 'off-step':
      return `Use steps of ${formatSeconds(limit.step)} from ${formatSeconds(limit.min)}.`;
  }
}
