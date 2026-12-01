// What the composition root (src/app) hands to screens: implementations of application ports, so
// presentation never imports infrastructure or testing (D22).
import { createContext } from 'react';

import type { MatchInstrumentation } from '../../../application/ports/match-instrumentation';

export interface GameServices {
  /** Seeds, clock and observation for matches; inert in production (D19). */
  readonly matchInstrumentation: MatchInstrumentation;
  /** A fresh seed for a match nobody asked to replay. */
  readonly createSeed: () => number;
}

export const GameServicesContext = createContext<GameServices | undefined>(undefined);
