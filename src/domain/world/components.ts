// Components every system may rely on. A system that owns a new kind of state adds its component
// type in its own folder and one optional field on Entity (CODE_STANDARDS §4).
import type { Vec2 } from '../../shared/math/vec2';
import type { DamageCause } from '../health/damage-cause';

/** Where an entity is and where it faces. */
export interface Transform {
  /** Centre, world px. */
  position: Vec2;
  /** Radians, 0 = up, clockwise positive (shared/math/heading). */
  heading: number;
}

/** Side an entity fights for; projectiles only hit the other side (GP-15). */
export type Faction = 'player' | 'enemy';

export interface Health {
  current: number;
  readonly max: number;
  /** Cause of the last damage taken; decides who is credited when the ship is destroyed. */
  lastDamage?: DamageCause;
}

export interface CircleCollider {
  /** World px. */
  readonly radius: number;
}
