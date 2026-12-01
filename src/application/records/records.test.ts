import { describe, expect, it } from 'vitest';

import type { MatchRecord } from '../../contracts/match-record';
import { ApiFailure, isRetryable } from '../ports/match-records-api';
import { validateCaptainName } from '../player/captain-name';
import { createPlayerProfileStore, defaultCaptainName } from '../player/player-profile';
import { createMemoryKeyValueStorage } from '../storage/memory-key-value-storage';
import { storageKeys } from '../storage/storage-keys';
import { createLastResultStore } from './last-result';
import { createRecordOutbox } from './record-outbox';

const record = (matchId: string): MatchRecord => ({
  matchId,
  playerId: '00000000-0000-4000-8000-0000000000aa',
  playerName: 'Captain Test',
  playedAt: '2026-11-20T10:00:00.000Z',
  score: 7,
  durationSeconds: 120,
  endReason: 'time-up',
  setup: { sessionSeconds: 120, spawnIntervalSeconds: 3 },
});

const idA = '00000000-0000-4000-8000-000000000001';
const idB = '00000000-0000-4000-8000-000000000002';

describe('record outbox (DA-08 to DA-10)', () => {
  it('keeps a record until the API confirms it, and only once', () => {
    const outbox = createRecordOutbox(createMemoryKeyValueStorage());
    outbox.add(record(idA));
    outbox.add(record(idA));
    expect(outbox.toSend().map((entry) => entry.matchId)).toEqual([idA]);

    outbox.markSending(idA);
    expect(outbox.toSend()).toEqual([]);
    expect(outbox.stateOf(idA)).toBe('sending');

    outbox.markSaved(idA);
    expect(outbox.stateOf(idA)).toBe('saved');
    expect(outbox.getSnapshot().entries).toEqual([]);
    outbox.add(record(idA));
    expect(outbox.toSend()).toEqual([]);
  });

  it('survives a reload: what was pending or sending is pending again (DA-09)', () => {
    const storage = createMemoryKeyValueStorage();
    const before = createRecordOutbox(storage);
    before.add(record(idA));
    before.add(record(idB));
    before.markSending(idA);
    before.markFailed(idB, 'offline');

    const after = createRecordOutbox(storage);
    expect(after.toSend().map((entry) => entry.matchId)).toEqual([idA, idB]);
  });

  it('puts failed records back in line on retry', () => {
    const outbox = createRecordOutbox(createMemoryKeyValueStorage());
    outbox.add(record(idA));
    outbox.markSending(idA);
    outbox.markFailed(idA, 'timeout');
    expect(outbox.getSnapshot().entries[0]).toMatchObject({ state: 'failed', failure: 'timeout' });
    expect(outbox.toSend()).toEqual([]);

    outbox.retryFailed();
    expect(outbox.toSend().map((entry) => entry.matchId)).toEqual([idA]);
  });

  it('reads a corrupt pending list as empty', () => {
    const storage = createMemoryKeyValueStorage();
    storage.write(storageKeys.pendingRecords, '{not json');
    expect(createRecordOutbox(storage).toSend()).toEqual([]);
  });
});

describe('player profile (DA-02)', () => {
  it('makes an id and a name once, then keeps them', () => {
    const storage = createMemoryKeyValueStorage();
    let made = 0;
    const createId = () => {
      made += 1;
      return '7f3a0000-0000-4000-8000-000000000000';
    };
    const first = createPlayerProfileStore({ storage, createId }).getSnapshot();
    const again = createPlayerProfileStore({ storage, createId }).getSnapshot();
    expect(first).toEqual({ id: '7f3a0000-0000-4000-8000-000000000000', name: 'Captain 7F3A' });
    expect(again).toEqual(first);
    expect(made).toBe(1);
    expect(defaultCaptainName(first.id)).toBe('Captain 7F3A');
  });

  it('renames only to a valid name', () => {
    const storage = createMemoryKeyValueStorage();
    const profile = createPlayerProfileStore({ storage, createId: () => idA });
    expect(profile.rename('  Red   Sparrow ')).toEqual({ ok: true, value: 'Red Sparrow' });
    expect(profile.rename('X').ok).toBe(false);
    expect(profile.getSnapshot().name).toBe('Red Sparrow');
    expect(createPlayerProfileStore({ storage, createId: () => idB }).getSnapshot().name).toBe(
      'Red Sparrow',
    );
  });

  it('checks the captain name rules', () => {
    expect(validateCaptainName('Anne Bonny')).toEqual({ ok: true, value: 'Anne Bonny' });
    expect(validateCaptainName('a')).toEqual({ ok: false, error: 'too-short' });
    expect(validateCaptainName('x'.repeat(21))).toEqual({ ok: false, error: 'too-long' });
    expect(validateCaptainName('<script>')).toEqual({ ok: false, error: 'bad-characters' });
  });
});

describe('last result (SC-11)', () => {
  it('keeps the last completed match across reloads', () => {
    const storage = createMemoryKeyValueStorage();
    expect(createLastResultStore(storage).getSnapshot()).toBeNull();
    createLastResultStore(storage).save(record(idA));
    expect(createLastResultStore(storage).getSnapshot()?.matchId).toBe(idA);
  });
});

describe('retry policy', () => {
  it('retries the network and the server, never a rejected request', () => {
    expect(isRetryable(new ApiFailure('timeout'))).toBe(true);
    expect(isRetryable(new ApiFailure('offline'))).toBe(true);
    expect(isRetryable(new ApiFailure('server', 503))).toBe(true);
    expect(isRetryable(new ApiFailure('client', 400))).toBe(false);
    expect(isRetryable(new ApiFailure('invalid-response'))).toBe(false);
    expect(isRetryable(new Error('other'))).toBe(false);
  });
});
