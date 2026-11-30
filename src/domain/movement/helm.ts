// The ship's controls for the current step. Player control writes it from the player's intents and
// enemy behaviours write it from their decisions; movement only reads it, so a new pilot never
// touches the kinematics.

export interface Helm {
  /** Sails set: accelerate along the heading. Otherwise the ship coasts and slows down. */
  sailForward: boolean;
  /** -1 turns left (counter-clockwise), 1 turns right (clockwise), 0 keeps the heading. */
  turn: -1 | 0 | 1;
}

export function createHelm(): Helm {
  return { sailForward: false, turn: 0 };
}
