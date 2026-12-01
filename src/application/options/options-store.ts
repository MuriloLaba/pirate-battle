// The player's options (SC-02, SC-11): loaded once from storage, saved only when valid, and read by
// the Options screen and by Play, which snapshots them into the next match's config (SC-09).
import { z } from 'zod';

import {
  validatePlayerOptions,
  type OptionsValidation,
  type PlayerOptionLimits,
  type PlayerOptions,
} from '../../domain/config/player-options';
import {
  createSnapshotStore,
  shallowEqual,
  type Listener,
} from '../../shared/store/snapshot-store';
import type { KeyValueStorage } from '../ports/key-value-storage';
import { storageKeys } from '../storage/storage-keys';
import { createStoredRecord } from '../storage/stored-record';

const playerOptionsSchema = z.object({
  sessionSeconds: z.number(),
  spawnIntervalSeconds: z.number(),
});

export interface OptionsStore {
  /** Properties, not methods: React calls them unbound. */
  readonly getSnapshot: () => PlayerOptions;
  readonly subscribe: (listener: Listener) => () => void;
  /** Stores the options if they are valid; the result says which fields are not. */
  save(options: PlayerOptions): OptionsValidation;
  readonly defaults: PlayerOptions;
  readonly limits: PlayerOptionLimits;
}

export interface OptionsStoreOptions {
  readonly storage: KeyValueStorage;
  readonly defaults: PlayerOptions;
  readonly limits: PlayerOptionLimits;
}

export function createOptionsStore({
  storage,
  defaults,
  limits,
}: OptionsStoreOptions): OptionsStore {
  const record = createStoredRecord({
    storage,
    key: storageKeys.options,
    schema: playerOptionsSchema,
    defaults,
  });
  // Stored options that the limits no longer allow (they changed, or the value was edited by hand)
  // fall back to the defaults rather than starting a match the Options screen could not produce.
  const stored = validatePlayerOptions(record.load(), limits);
  const store = createSnapshotStore<PlayerOptions>(
    stored.ok ? stored.value : defaults,
    shallowEqual,
  );

  return {
    getSnapshot: () => store.getSnapshot(),
    subscribe: (listener) => store.subscribe(listener),
    save(options) {
      const result = validatePlayerOptions(options, limits);
      if (result.ok) {
        record.save(result.value);
        store.set(result.value);
      }
      return result;
    },
    defaults,
    limits,
  };
}
