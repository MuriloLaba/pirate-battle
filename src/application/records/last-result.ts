// The last completed match, kept on this device (SC-11): the result can be shown again after a
// reload. Abandoned matches never get here (SC-10).
import type { MatchRecord } from '../../contracts/match-record';
import { matchRecordSchema } from '../../contracts/match-record';
import { createSnapshotStore, type Listener } from '../../shared/store/snapshot-store';
import type { KeyValueStorage } from '../ports/key-value-storage';
import { storageKeys } from '../storage/storage-keys';
import { createStoredRecord } from '../storage/stored-record';

export interface LastResultStore {
  readonly getSnapshot: () => MatchRecord | null;
  readonly subscribe: (listener: Listener) => () => void;
  save(record: MatchRecord): void;
}

export function createLastResultStore(storage: KeyValueStorage): LastResultStore {
  const stored = createStoredRecord<MatchRecord | null>({
    storage,
    key: storageKeys.lastResult,
    schema: matchRecordSchema.nullable(),
    defaults: null,
  });
  const store = createSnapshotStore(stored.load());
  return {
    getSnapshot: () => store.getSnapshot(),
    subscribe: (listener) => store.subscribe(listener),
    save(record) {
      stored.save(record);
      store.set(record);
    },
  };
}
