// Reads the shared mute setting (GP-30); renders only when it changes.
import { useSyncExternalStore } from 'react';

import type { SoundSettings } from '../../../application/audio/sound-settings';
import { useGameServices } from '../services/use-game-services';

export function useSoundSettings(): SoundSettings & { readonly toggleMuted: () => void } {
  const { soundSettings } = useGameServices();
  const settings = useSyncExternalStore(soundSettings.subscribe, soundSettings.getSnapshot);
  return {
    ...settings,
    toggleMuted: () => {
      soundSettings.toggleMuted();
    },
  };
}
