// What a ship is: who sails it and its hull stats. Systems read the stats from here, so the player
// and every enemy type share one set of movement and collision rules.
import type { EnemyTypeId, ShipStats } from '../config/gameplay-config';

/** Who sails the ship; presentation picks its look from this (content/ships/ship-looks.ts). */
export type ShipRole =
  { readonly kind: 'player' } | { readonly kind: 'enemy'; readonly enemyType: EnemyTypeId };

export interface Ship {
  readonly role: ShipRole;
  /** From the frozen match config; never changed during a match. */
  readonly stats: ShipStats;
}
