// Who plays on this device (DA-02): an id made once and kept, and the captain's name shown in the
// ranking. Stored locally; there is no account.
import { z } from 'zod';

import {
  createSnapshotStore,
  shallowEqual,
  type Listener,
} from '../../shared/store/snapshot-store';
import type { KeyValueStorage } from '../ports/key-value-storage';
import { storageKeys } from '../storage/storage-keys';
import { createStoredRecord } from '../storage/stored-record';
import { validateCaptainName, type CaptainNameValidation } from './captain-name';

export interface PlayerProfile {
  readonly id: string;
  readonly name: string;
}

export interface PlayerProfileStore {
  readonly getSnapshot: () => PlayerProfile;
  readonly subscribe: (listener: Listener) => () => void;
  /** Renames the captain if the name is valid. */
  rename(name: string): CaptainNameValidation;
}

export interface PlayerProfileStoreOptions {
  readonly storage: KeyValueStorage;
  /** A new unique id, for a device that has none yet. */
  readonly createId: () => string;
}

const profileSchema = z.object({ id: z.uuid(), name: z.string() });

/** A first name from the id, so two new players rarely share one: "Captain 7F3A". */
export function defaultCaptainName(id: string): string {
  return `Captain ${id.replace(/-/g, '').slice(0, 4).toUpperCase()}`;
}

export function createPlayerProfileStore({
  storage,
  createId,
}: PlayerProfileStoreOptions): PlayerProfileStore {
  const record = createStoredRecord<PlayerProfile | null>({
    storage,
    key: storageKeys.player,
    schema: profileSchema.nullable(),
    defaults: null,
  });
  let profile = record.load();
  if (!profile || !validateCaptainName(profile.name).ok) {
    const id = profile?.id ?? createId();
    profile = { id, name: defaultCaptainName(id) };
    record.save(profile);
  }
  const store = createSnapshotStore<PlayerProfile>(profile, shallowEqual);

  return {
    getSnapshot: () => store.getSnapshot(),
    subscribe: (listener) => store.subscribe(listener),
    rename(name) {
      const validation = validateCaptainName(name);
      if (validation.ok) {
        const next = { ...store.getSnapshot(), name: validation.value };
        record.save(next);
        store.set(next);
      }
      return validation;
    },
  };
}
