// One option (SC-02): its label, −/+ buttons around a number field, the allowed values, and an
// error tied to the field so screen readers read it with the value (UI-06).
import { useId } from 'react';

import type { NumericLimit, OptionError } from '../../../../domain/config/player-options';
import { RoundButton } from '../../ui-kit/RoundButton';
import { describeLimit, optionErrorText } from './option-error-text';

export interface OptionFieldProps {
  readonly label: string;
  readonly text: string;
  readonly limit: NumericLimit;
  readonly error: OptionError | undefined;
  readonly onText: (text: string) => void;
  readonly onStep: (direction: -1 | 1) => void;
}

export function OptionField({ label, text, limit, error, onText, onStep }: OptionFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  return (
    <div className="option-field">
      <label className="option-field__label" htmlFor={id}>
        {label}
      </label>
      <div className="option-field__control">
        <RoundButton
          icon="minus"
          label={`Less ${label.toLowerCase()}`}
          onClick={() => {
            onStep(-1);
          }}
        />
        <span className="option-field__value">
          <input
            id={id}
            className="option-field__input"
            type="number"
            inputMode="decimal"
            min={limit.min}
            max={limit.max}
            step={limit.step}
            value={text}
            aria-invalid={error !== undefined}
            aria-describedby={error ? `${errorId} ${hintId}` : hintId}
            onChange={(event) => {
              onText(event.target.value);
            }}
          />
          <span aria-hidden="true">s</span>
        </span>
        <RoundButton
          icon="plus"
          label={`More ${label.toLowerCase()}`}
          onClick={() => {
            onStep(1);
          }}
        />
      </div>
      <p id={hintId} className="ui-note">
        {describeLimit(limit)}
      </p>
      {error && (
        <p id={errorId} className="ui-error" role="alert">
          {optionErrorText(error)}
        </p>
      )}
    </div>
  );
}
