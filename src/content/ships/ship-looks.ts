// How each ship role looks: its sail colour in the ship sheet and when its sprite shows damage
// (GDD §10, D13). A new enemy type adds its look here.
import type { EnemyTypeId } from '../../domain/config/gameplay-config';
import { enemyTypeIds } from '../enemies/enemy-types';
import { enemyHealthBar, playerHealthBar, type HealthBarLook } from '../overlay/health-bars';

/** sailColour is a column of the ship sheet: 0 white, 1 black (skull), 2 red (cross), 3 green, 4 blue, 5 yellow. */
export interface ShipLook {
  readonly sailColour: number;
  /** Bar drawn over the ship (GP-24). */
  readonly healthBar: HealthBarLook;
}

export interface ShipSheet {
  /** Colours per damage stage in the ship series (ship_N = stage × colours + colour + 1). */
  readonly colours: number;
  /** Health fractions, high to low, below which the next damage stage shows; stage 3 is the wreck. */
  readonly stageThresholds: readonly number[];
  /** Turn from heading 0 (north) to the art as drawn, degrees: the ship art has its bow at the bottom. */
  readonly artRotationDegrees: number;
}

export const shipSheet: ShipSheet = {
  colours: 6,
  // Above 66% intact, 34 to 66% damaged, 1 to 33% heavily damaged, 0 wreck.
  stageThresholds: [0.66, 0.33, 0],
  artRotationDegrees: 180,
};

export const playerShipLook: ShipLook = { sailColour: 0, healthBar: playerHealthBar };

export const enemyShipLooks: Readonly<Record<EnemyTypeId, ShipLook>> = {
  [enemyTypeIds.chaser]: { sailColour: 2, healthBar: enemyHealthBar },
  [enemyTypeIds.shooter]: { sailColour: 1, healthBar: enemyHealthBar },
};
