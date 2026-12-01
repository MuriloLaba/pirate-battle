// The moments a match warns the player about, by sound (GP-30) and by the screen-reader
// announcer (UI-07): little time left and a badly damaged hull. Each fires once, on crossing.

export interface MatchAlerts {
  /** Time left at which the warning fires, seconds. */
  readonly timeWarningSeconds: number;
  /** Fraction of the player's health at which the low-health alert fires. */
  readonly lowHealthFraction: number;
}

export const matchAlerts: MatchAlerts = { timeWarningSeconds: 10, lowHealthFraction: 0.33 };
