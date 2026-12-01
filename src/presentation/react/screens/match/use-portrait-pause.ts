// Pauses a played match while a touch screen is upright (UI-03, D15): the arena is laid out for
// landscape, so portrait shows the pause dialog asking to turn the device. Resuming while still
// upright pauses again at once.
import { useEffect } from 'react';

import type { PauseController } from '../../../../application/pause/pause-controller';

/** Upright on a touch screen; a narrow desktop window is not asked to rotate. */
export const portraitQuery = '(orientation: portrait) and (pointer: coarse)';

export function usePortraitPause(pause: PauseController | undefined, playing: boolean): void {
  useEffect(() => {
    if (!pause || !playing) return;
    const query = window.matchMedia(portraitQuery);
    const check = () => {
      if (query.matches) pause.pause('portrait');
    };
    check();
    query.addEventListener('change', check);
    return () => {
      query.removeEventListener('change', check);
    };
  }, [pause, playing]);
}
