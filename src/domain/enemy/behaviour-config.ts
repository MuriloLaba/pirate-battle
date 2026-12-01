// Parameters of each enemy behaviour. A new behaviour adds one member here and one module in the
// behaviour registry (CODE_STANDARDS §4); the compiler then points at every place to handle it.

/** Steers straight at the player and rams; explodes on contact. */
export interface ChaserBehaviourConfig {
  readonly kind: 'chaser';
}

/** Closes in, holds a preferred distance, turns to aim and fires when the player is in range. */
export interface ShooterBehaviourConfig {
  readonly kind: 'shooter';
  /** Distance it tries to keep from the player, in world px. */
  readonly preferredRange: number;
  /** Fires only when the player is closer than this, in world px. */
  readonly attackRange: number;
  /** Fires only when the player is within this angle of its bow, in degrees. */
  readonly aimToleranceDegrees: number;
}

export type BehaviourConfig = ChaserBehaviourConfig | ShooterBehaviourConfig;

export type BehaviourKind = BehaviourConfig['kind'];
