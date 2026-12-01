// The Options form (P4.4, SC-02): what the player typed, checked as they type against the same
// rules the store saves with, the −/+ steps, and saving.
import { useState } from 'react';

import type { OptionsStore } from '../../../../application/options/options-store';
import {
  validatePlayerOptions,
  type OptionError,
  type PlayerOptionField,
  type PlayerOptions,
} from '../../../../domain/config/player-options';
import { stepOption } from './option-step';

type FieldTexts = Readonly<Record<PlayerOptionField, string>>;

export type SaveState = 'idle' | 'saved';

export interface OptionsForm {
  readonly texts: FieldTexts;
  readonly errors: Readonly<Partial<Record<PlayerOptionField, OptionError>>>;
  readonly valid: boolean;
  readonly saveState: SaveState;
  setText(field: PlayerOptionField, text: string): void;
  /** One step down (-1) or up (+1), kept within the limits. */
  step(field: PlayerOptionField, direction: -1 | 1): void;
  save(): void;
}

const fields = (options: PlayerOptions): FieldTexts => ({
  sessionSeconds: String(options.sessionSeconds),
  spawnIntervalSeconds: String(options.spawnIntervalSeconds),
});

/** A typed text as a number; an empty field is not zero. */
function parse(text: string): number {
  return text.trim() === '' ? Number.NaN : Number(text);
}

export function useOptionsForm(store: OptionsStore): OptionsForm {
  const [texts, setTexts] = useState<FieldTexts>(() => fields(store.getSnapshot()));
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const values: PlayerOptions = {
    sessionSeconds: parse(texts.sessionSeconds),
    spawnIntervalSeconds: parse(texts.spawnIntervalSeconds),
  };
  const validation = validatePlayerOptions(values, store.limits);
  const errors = validation.ok
    ? {}
    : Object.fromEntries(validation.errors.map((error) => [error.field, error]));

  const setText = (field: PlayerOptionField, text: string) => {
    setTexts((current) => ({ ...current, [field]: text }));
    setSaveState('idle');
  };

  return {
    texts,
    errors,
    valid: validation.ok,
    saveState,
    setText,
    step(field, direction) {
      const current = values[field];
      // A field that holds no number steps from the saved value.
      const base = Number.isFinite(current) ? current : store.getSnapshot()[field];
      setText(field, String(stepOption(base, store.limits[field], direction)));
    },
    save() {
      if (store.save(values).ok) setSaveState('saved');
    },
  };
}
