import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import { playerOptionLimits } from '../../content/gameplay/option-limits';
import { createStoredSoundSettings } from '../audio/stored-sound-settings';
import { createOptionsStore } from '../options/options-store';
import { createRecordingSoundPlayer } from '../../testing/recording-sound-player';
import { createMemoryKeyValueStorage } from './memory-key-value-storage';
import { storageKeys } from './storage-keys';
import { createStoredRecord } from './stored-record';

const schema = z.object({ count: z.number() });

describe('stored record (ARCHITECTURE §7)', () => {
  it('reads back what it saved', () => {
    const storage = createMemoryKeyValueStorage();
    const record = createStoredRecord({ storage, key: 'k', schema, defaults: { count: 0 } });
    record.save({ count: 3 });
    expect(record.load()).toEqual({ count: 3 });
    record.clear();
    expect(record.load()).toEqual({ count: 0 });
  });

  it('reads corrupt JSON and values of the wrong shape as the defaults', () => {
    for (const stored of ['{not json', '{"count":"three"}', 'null', '[]']) {
      const storage = createMemoryKeyValueStorage({ k: stored });
      const record = createStoredRecord({ storage, key: 'k', schema, defaults: { count: 0 } });
      expect(record.load()).toEqual({ count: 0 });
    }
  });

  it('migrates a value from an older key when the current one is empty', () => {
    const storage = createMemoryKeyValueStorage({ old: '{"total":7}' });
    const record = createStoredRecord({
      storage,
      key: 'k',
      schema,
      defaults: { count: 0 },
      migrateFrom: { key: 'old', migrate: (old) => ({ count: (old as { total: number }).total }) },
    });
    expect(record.load()).toEqual({ count: 7 });
  });
});

describe('options store (SC-02, SC-11)', () => {
  const defaults = { sessionSeconds: 120, spawnIntervalSeconds: 3 };

  it('saves valid options and refuses invalid ones', () => {
    const storage = createMemoryKeyValueStorage();
    const options = createOptionsStore({ storage, defaults, limits: playerOptionLimits });
    expect(options.save({ sessionSeconds: 90, spawnIntervalSeconds: 2.5 }).ok).toBe(true);
    const refused = options.save({ sessionSeconds: 95, spawnIntervalSeconds: 0 });
    expect(refused.ok).toBe(false);
    expect(options.getSnapshot()).toEqual({ sessionSeconds: 90, spawnIntervalSeconds: 2.5 });

    const reloaded = createOptionsStore({ storage, defaults, limits: playerOptionLimits });
    expect(reloaded.getSnapshot()).toEqual({ sessionSeconds: 90, spawnIntervalSeconds: 2.5 });
  });

  it('starts from the defaults when the stored options break the limits', () => {
    const storage = createMemoryKeyValueStorage({
      [storageKeys.options]: '{"sessionSeconds":5000,"spawnIntervalSeconds":3}',
    });
    const options = createOptionsStore({ storage, defaults, limits: playerOptionLimits });
    expect(options.getSnapshot()).toEqual(defaults);
  });
});

describe('stored sound settings', () => {
  it('remembers mute across visits', () => {
    const storage = createMemoryKeyValueStorage();
    createStoredSoundSettings(createRecordingSoundPlayer(), storage).toggleMuted();
    const player = createRecordingSoundPlayer();
    const again = createStoredSoundSettings(player, storage);
    expect(again.getSnapshot()).toEqual({ muted: true });
    expect(player.muted).toBe(true);
  });
});
