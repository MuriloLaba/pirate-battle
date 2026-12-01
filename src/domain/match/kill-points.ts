// Points the player earns for a destroyed ship (GP-20): an enemy's score value when a player
// projectile dealt the last damage; nothing for a Chaser's self-destruct or any other cause.
import { getEnemyType } from '../config/config-lookup';
import type { MatchConfig } from '../config/match-config';
import type { DamageCause } from '../health/damage-cause';
import type { ShipRole } from '../ship/ship';

export function killPoints(
  role: ShipRole,
  cause: DamageCause | undefined,
  config: MatchConfig,
): number {
  if (role.kind !== 'enemy') return 0;
  if (cause?.kind !== 'projectile' || cause.faction !== 'player') return 0;
  return getEnemyType(config, role.enemyType).scoreValue;
}
