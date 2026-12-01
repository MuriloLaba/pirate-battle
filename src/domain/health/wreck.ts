// Marks a ship the destruction system has already handled. Enemies are removed in the same step;
// the player's ship stays as a wreck, so the match can still see it and show it sinking.

export interface Wreck {
  /** Match time when the ship was destroyed, seconds. */
  readonly sinceSeconds: number;
}
