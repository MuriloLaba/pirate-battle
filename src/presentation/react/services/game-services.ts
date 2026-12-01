// What the composition root (src/app) hands to screens: implementations of application ports, so
// presentation never imports infrastructure or testing (D22).
import { createContext } from 'react';

import type { AttachKeyboard } from '../../../application/ports/keyboard-input';
import type { MatchInstrumentation } from '../../../application/ports/match-instrumentation';
import type { AttachPageFocus } from '../../../application/ports/page-focus';

export interface GameServices {
  /** Seeds, clock and observation for matches; inert in production (D19). */
  readonly matchInstrumentation: MatchInstrumentation;
  /** A fresh seed for a match nobody asked to replay. */
  readonly createSeed: () => number;
  /** Keyboard for combat, attached only while a match is played. */
  readonly attachKeyboard: AttachKeyboard;
  /** Reports focus loss and hidden tabs, which pause the match (GP-26). */
  readonly attachPageFocus: AttachPageFocus;
}

export const GameServicesContext = createContext<GameServices | undefined>(undefined);
