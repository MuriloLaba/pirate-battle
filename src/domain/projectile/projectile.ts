// A projectile in flight. It belongs to its shooter's faction and only hits the other one (GP-15).
import type { Vec2 } from '../../shared/math/vec2';
import type { EntityId } from '../world/entity';

export interface Projectile {
  /** px/s, constant for its whole flight. */
  readonly velocity: Vec2;
  readonly damage: number;
  /** Collision radius, px. */
  readonly radius: number;
  /** Distance it may still travel before it expires, px. */
  remainingRange: number;
  /** The ship that fired it. */
  readonly sourceId: EntityId;
  /** Ship it struck this step; the hits system applies the hit and removes it (GP-16). */
  hitTargetId: EntityId | undefined;
}
