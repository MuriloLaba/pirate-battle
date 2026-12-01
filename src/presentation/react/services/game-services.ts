// What the composition root (src/app) hands to screens: implementations of application ports, so
// presentation never imports infrastructure or testing (D22).
import { createContext } from 'react';

import type { AttachKeyboard } from '../../../application/ports/keyboard-input';
import type { MatchInstrumentation } from '../../../application/ports/match-instrumentation';
import type { SoundSettingsStore } from '../../../application/audio/sound-settings';
import type { OptionsStore } from '../../../application/options/options-store';
import type { AttachPageFocus } from '../../../application/ports/page-focus';
import type { SoundPlayer } from '../../../application/ports/sound-player';

export interface GameServices {
  /** Seeds, clock and observation for matches; inert in production (D19). */
  readonly matchInstrumentation: MatchInstrumentation;
  /** A fresh seed for a match nobody asked to replay. */
  readonly createSeed: () => number;
  /** Keyboard for combat, attached only while a match is played. */
  readonly attachKeyboard: AttachKeyboard;
  /** Reports focus loss and hidden tabs, which pause the match (GP-26). */
  readonly attachPageFocus: AttachPageFocus;
  /** Plays the game's sounds (GP-30); silent and recording in test mode. */
  readonly soundPlayer: SoundPlayer;
  /** Mute, shared by every screen. */
  readonly soundSettings: SoundSettingsStore;
  /** The player's saved options; Play snapshots them into the match config (SC-09). */
  readonly options: OptionsStore;
}

export const GameServicesContext = createContext<GameServices | undefined>(undefined);
