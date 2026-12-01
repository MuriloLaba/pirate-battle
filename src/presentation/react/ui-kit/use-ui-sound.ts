// Plays a menu cue (click, back) through the shared sound player.
import { useMemo } from 'react';

import { createCuePlayer } from '../../../application/audio/cue-player';
import { useGameServices } from '../services/use-game-services';

const uiCues = { click: 'uiClick', back: 'uiBack' } as const;

export type UiSound = keyof typeof uiCues;

export function useUiSound(): (cue: UiSound) => void {
  const { soundPlayer } = useGameServices();
  return useMemo(() => {
    const cues = createCuePlayer(soundPlayer);
    return (cue: UiSound) => {
      cues.play(uiCues[cue]);
    };
  }, [soundPlayer]);
}
