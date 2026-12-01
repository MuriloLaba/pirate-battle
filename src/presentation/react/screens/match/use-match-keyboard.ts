// Attaches the keyboard only while the match is being played (UI-08): it detaches on pause and at
// the end, so Space and Enter work on the dialog's buttons and no game key is captured there.
import { useEffect } from 'react';

import type { GameCommand } from '../../../../domain/control/control-action';
import type { GameServices } from '../../services/game-services';
import { useGameServices } from '../../services/use-game-services';
import type { MatchRun } from './use-match-session';

/** What each keyboard command does to the match; a new command fails to compile until handled. */
const commandHandlers: Readonly<
  Record<GameCommand, (run: MatchRun, services: GameServices) => void>
> = {
  pause: (run) => {
    run.pause.toggle();
  },
  mute: (_run, services) => {
    services.soundSettings.toggleMuted();
  },
};

export function useMatchKeyboard(run: MatchRun | undefined, playing: boolean): void {
  const services = useGameServices();
  const { attachKeyboard } = services;

  useEffect(() => {
    if (!run || !playing) return;
    return attachKeyboard({
      sink: run.actions,
      onCommand: (command) => {
        commandHandlers[command](run, services);
      },
    });
  }, [run, playing, attachKeyboard, services]);
}
