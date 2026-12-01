// Records of completed matches on their way to the API (DA-08 to DA-10, ARCHITECTURE §8). A record
// is stored here before any request, so a failure or a reload never loses it; it leaves only once
// the API confirms it. Sending is someone else's job (a TanStack mutation): the outbox says what to
// send and remembers how each attempt went. The idempotent PUT makes every resend safe.
import { z } from 'zod';

import { matchRecordSchema, type MatchRecord } from '../../contracts/match-record';
import { createSnapshotStore, type Listener } from '../../shared/store/snapshot-store';
import type { ApiFailureKind } from '../ports/match-records-api';
import type { KeyValueStorage } from '../ports/key-value-storage';
import { storageKeys } from '../storage/storage-keys';
import { createStoredRecord } from '../storage/stored-record';

/** pending: waits to be sent · sending: a request is out · failed: gave up until a retry · saved */
export type RecordState = 'pending' | 'sending' | 'failed' | 'saved';

export interface OutboxEntry {
  readonly record: MatchRecord;
  readonly state: Exclude<RecordState, 'saved'>;
  readonly failure: ApiFailureKind | null;
}

export interface OutboxSnapshot {
  /** Records not yet confirmed, oldest first. */
  readonly entries: readonly OutboxEntry[];
  /** Matches confirmed since the app started. */
  readonly saved: ReadonlySet<string>;
}

export interface RecordOutbox {
  readonly getSnapshot: () => OutboxSnapshot;
  readonly subscribe: (listener: Listener) => () => void;
  /** Keeps a completed match until the API confirms it. Adding the same match twice is a no-op. */
  add(record: MatchRecord): void;
  /** Records waiting for a request. */
  toSend(): readonly MatchRecord[];
  markSending(matchId: string): void;
  markSaved(matchId: string): void;
  markFailed(matchId: string, failure: ApiFailureKind): void;
  /** Puts every failed record back in line. */
  retryFailed(): void;
  stateOf(matchId: string): RecordState | undefined;
}

const storedSchema = z.array(matchRecordSchema);

export function createRecordOutbox(storage: KeyValueStorage): RecordOutbox {
  const stored = createStoredRecord<MatchRecord[]>({
    storage,
    key: storageKeys.pendingRecords,
    schema: storedSchema,
    defaults: [],
  });
  // Whatever was out when the page closed is simply pending again.
  const store = createSnapshotStore<OutboxSnapshot>({
    entries: stored.load().map((record) => ({ record, state: 'pending', failure: null })),
    saved: new Set(),
  });

  const update = (entries: readonly OutboxEntry[], saved = store.getSnapshot().saved) => {
    stored.save(entries.map((entry) => entry.record));
    store.set({ entries, saved });
  };
  const change = (matchId: string, patch: Partial<Omit<OutboxEntry, 'record'>>) => {
    const { entries } = store.getSnapshot();
    if (!entries.some((entry) => entry.record.matchId === matchId)) return;
    update(
      entries.map((entry) => (entry.record.matchId === matchId ? { ...entry, ...patch } : entry)),
    );
  };

  return {
    getSnapshot: () => store.getSnapshot(),
    subscribe: (listener) => store.subscribe(listener),
    add(record) {
      const { entries, saved } = store.getSnapshot();
      if (saved.has(record.matchId)) return;
      if (entries.some((entry) => entry.record.matchId === record.matchId)) return;
      update([...entries, { record, state: 'pending', failure: null }]);
    },
    toSend: () =>
      store
        .getSnapshot()
        .entries.filter((entry) => entry.state === 'pending')
        .map((entry) => entry.record),
    markSending(matchId) {
      change(matchId, { state: 'sending' });
    },
    markSaved(matchId) {
      const { entries, saved } = store.getSnapshot();
      update(
        entries.filter((entry) => entry.record.matchId !== matchId),
        new Set([...saved, matchId]),
      );
    },
    markFailed(matchId, failure) {
      change(matchId, { state: 'failed', failure });
    },
    retryFailed() {
      const { entries } = store.getSnapshot();
      if (!entries.some((entry) => entry.state === 'failed')) return;
      update(
        entries.map((entry) =>
          entry.state === 'failed' ? { ...entry, state: 'pending', failure: null } : entry,
        ),
      );
    },
    stateOf(matchId) {
      const { entries, saved } = store.getSnapshot();
      if (saved.has(matchId)) return 'saved';
      return entries.find((entry) => entry.record.matchId === matchId)?.state;
    },
  };
}
