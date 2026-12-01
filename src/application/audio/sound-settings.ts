// Whether the game is muted (GP-30), shared by every match and screen and read by React through
// `useSyncExternalStore`. Applying it to the player is this store's job; screens only toggle it.
import { createSnapshotStore, type Listener } from '../../shared/store/snapshot-store';
import type { SoundPlayer } from '../ports/sound-player';

export interface SoundSettings {
  readonly muted: boolean;
}

export interface SoundSettingsStore {
  /** Properties, not methods: React calls them unbound. */
  readonly getSnapshot: () => SoundSettings;
  readonly subscribe: (listener: Listener) => () => void;
  setMuted(muted: boolean): void;
  toggleMuted(): void;
}

export function createSoundSettings(
  player: SoundPlayer,
  initial: SoundSettings,
): SoundSettingsStore {
  const store = createSnapshotStore(initial, (a, b) => a.muted === b.muted);
  player.setMuted(initial.muted);
  const setMuted = (muted: boolean) => {
    player.setMuted(muted);
    store.set({ muted });
  };
  return {
    getSnapshot: () => store.getSnapshot(),
    subscribe: (listener) => store.subscribe(listener),
    setMuted,
    toggleMuted() {
      setMuted(!store.getSnapshot().muted);
    },
  };
}
