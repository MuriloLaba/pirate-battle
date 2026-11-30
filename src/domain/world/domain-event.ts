// Facts the simulation reports to the rest of the game (D08). Systems append them during a step;
// the match session drains them after the step and fans them out to effects, audio, HUD, records.
// A system adds its events as new entries of DomainEventMap.
import type { Vec2 } from '../../shared/math/vec2';
import type { ProjectileLaunch } from '../combat/fire-pattern';
import type { WeaponId } from '../config/gameplay-config';
import type { ProjectileExpiry } from '../projectile/projectile-expiry';
import type { EntityId } from './entity';

export interface DomainEventMap {
  'entity-spawned': { readonly entityId: EntityId };
  'entity-removed': { readonly entityId: EntityId };
  /** A ship fired one weapon; one launch per projectile (muzzle flash, sound). */
  'weapon-fired': {
    readonly entityId: EntityId;
    readonly weaponId: WeaponId;
    readonly slot: string;
    readonly launches: readonly ProjectileLaunch[];
  };
  /** A projectile struck a ship of the other faction and was consumed (GP-15, GP-16). */
  'projectile-hit': {
    readonly projectileId: EntityId;
    readonly targetId: EntityId;
    readonly position: Vec2;
    readonly damage: number;
  };
  /** A projectile ended without hitting a ship (GP-16). */
  'projectile-expired': {
    readonly projectileId: EntityId;
    readonly position: Vec2;
    readonly reason: ProjectileExpiry;
  };
}

export type DomainEventType = keyof DomainEventMap;

export type DomainEvent = {
  [Type in DomainEventType]: { readonly type: Type } & DomainEventMap[Type];
}[DomainEventType];
