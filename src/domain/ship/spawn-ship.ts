// Puts a ship in the world with every component the ship systems expect, so the player and each
// enemy type are assembled the same way.
import { createArmament } from '../combat/armament';
import type { ShipStats, WeaponId } from '../config/gameplay-config';
import { createHelm } from '../movement/helm';
import type { Faction } from '../world/components';
import type { Entity, EntityComponents } from '../world/entity';
import { spawnEntity, type World } from '../world/world';
import type { Vec2 } from '../../shared/math/vec2';
import type { ShipRole } from './ship';

export interface SpawnShipOptions {
  readonly role: ShipRole;
  readonly faction: Faction;
  readonly stats: ShipStats;
  /** World px. */
  readonly position: Vec2;
  /** Radians. */
  readonly heading: number;
  /** Weapon in each mount slot. */
  readonly weapons: Readonly<Record<string, WeaponId>>;
  /** Components only this kind of ship has (an enemy's pilot, a ram). */
  readonly extra?: EntityComponents;
}

export function spawnShip(world: World, options: SpawnShipOptions): Entity {
  const { role, faction, stats, position, heading, weapons, extra } = options;
  return spawnEntity(world, {
    ...extra,
    transform: { position, heading },
    faction,
    health: { current: stats.maxHealth, max: stats.maxHealth },
    collider: { radius: stats.collisionRadius },
    ship: { role, stats },
    motion: { speed: 0 },
    helm: createHelm(),
    armament: createArmament(weapons),
  });
}
