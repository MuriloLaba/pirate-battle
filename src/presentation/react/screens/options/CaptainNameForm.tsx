// The captain's name shown in the ranking (SC-05): checked as typed, saved on this device. Matches
// already recorded keep the name they were played under.
import { useId, useState, useSyncExternalStore } from 'react';

import {
  captainNameLimits,
  validateCaptainName,
  type CaptainNameError,
} from '../../../../application/player/captain-name';
import { useGameServices } from '../../services/use-game-services';
import { GameButton } from '../../ui-kit/GameButton';

const errorText: Readonly<Record<CaptainNameError, string>> = {
  'too-short': `Use at least ${String(captainNameLimits.min)} characters.`,
  'too-long': `Use at most ${String(captainNameLimits.max)} characters.`,
  'bad-characters': 'Use letters, digits, spaces and . ’ - only.',
};

export function CaptainNameForm() {
  const { player } = useGameServices();
  const profile = useSyncExternalStore(player.subscribe, player.getSnapshot);
  const [text, setText] = useState(profile.name);
  const [saved, setSaved] = useState(false);
  const id = useId();
  const validation = validateCaptainName(text);
  const error = validation.ok ? undefined : validation.error;
  const changed = validation.ok && validation.value !== profile.name;

  return (
    <form
      className="options-form captain-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(player.rename(text).ok);
      }}
    >
      <div className="option-field">
        <label className="option-field__label" htmlFor={id}>
          Captain name
        </label>
        <input
          id={id}
          className="option-field__input captain-form__input"
          type="text"
          autoComplete="nickname"
          maxLength={captainNameLimits.max + 10}
          value={text}
          aria-invalid={error !== undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(event) => {
            setText(event.target.value);
            setSaved(false);
          }}
        />
        {error && (
          <p id={`${id}-error`} className="ui-error" role="alert">
            {errorText[error]}
          </p>
        )}
      </div>
      <p className="ui-note options-form__status" role="status">
        {saved ? 'Name saved. Your next matches use it.' : ''}
      </p>
      <div className="options-form__actions">
        <GameButton submit variant="secondary" disabled={!changed}>
          Rename
        </GameButton>
      </div>
    </form>
  );
}
