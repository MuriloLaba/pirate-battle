// Facts the simulation reports to the rest of the game (D08). Systems append them during a step;
// the match session drains them after the step and fans them out to effects, audio, HUD, records.
// A system adds its events as new entries of DomainEventMap.
import type { Vec2 } from '../../shared/math/vec2';
import type { ProjectileLaunch } from '../combat/fire-pattern';
import type { WeaponId } from '../config/gameplay-config';
import type { DamageCause } from '../health/damage-cause';
import type { EndReason } from '../match/match-state';
import type { ShipRole } from '../ship/ship';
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
  /** A ship lost health (GP-04); `remaining` is its health after the damage. */
  'ship-damaged': {
    readonly entityId: EntityId;
    readonly amount: number;
    readonly remaining: number;
    readonly cause: DamageCause;
  };
  /**
   * A ship reached 0 health and left the fight (GP-18); `points` is what the player earns (GP-20).
   * Where it lay and which way it pointed let feedback draw it sinking after its entity is gone.
   */
  'ship-destroyed': {
    readonly entityId: EntityId;
    readonly role: ShipRole;
    readonly position: Vec2;
    /** Radians (shared/math/heading). */
    readonly heading: number;
    readonly cause: DamageCause | undefined;
    readonly points: number;
  };
  /** The match is over (GP-21); `score` is final. */
  'match-ended': MatchEndedEvent;
  /** A projectile ended without hitting a ship (GP-16). */
  'projectile-expired': {
    readonly projectileId: EntityId;
    readonly position: Vec2;
    readonly reason: ProjectileExpiry;
  };
}

export interface MatchEndedEvent {
  readonly reason: EndReason;
  readonly score: number;
}

export type DomainEventType = keyof DomainEventMap;

export type DomainEvent = {
  [Type in DomainEventType]: { readonly type: Type } & DomainEventMap[Type];
}[DomainEventType];

/** Every event keyed by its type, so a listener can subscribe to one kind (D08). */
export type DomainEventsByType = {
  [Type in DomainEventType]: Extract<DomainEvent, { readonly type: Type }>;
};
