// The mute setting, remembered on this device (SC-11): loaded at start and saved on every change.
import { z } from 'zod';

import type { KeyValueStorage } from '../ports/key-value-storage';
import type { SoundPlayer } from '../ports/sound-player';
import { storageKeys } from '../storage/storage-keys';
import { createStoredRecord } from '../storage/stored-record';
import { createSoundSettings, type SoundSettingsStore } from './sound-settings';

const soundSettingsSchema = z.object({ muted: z.boolean() });

export function createStoredSoundSettings(
  player: SoundPlayer,
  storage: KeyValueStorage,
): SoundSettingsStore {
  const record = createStoredRecord({
    storage,
    key: storageKeys.sound,
    schema: soundSettingsSchema,
    defaults: { muted: false },
  });
  const settings = createSoundSettings(player, record.load());
  settings.subscribe(() => {
    record.save(settings.getSnapshot());
  });
  return settings;
}
