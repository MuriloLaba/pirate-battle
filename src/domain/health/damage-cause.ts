// What took a ship's health. The ship keeps the cause of its last damage, so the destruction system
// can tell a player kill (scores) from a Chaser's self-destruct (scores 0, GP-20) without reading
// the event queue.
import type { Faction } from '../world/components';
import type { EntityId } from '../world/entity';

export type DamageCause =
  /** A projectile fired by a ship of `faction`. */
  | { readonly kind: 'projectile'; readonly faction: Faction; readonly sourceId: EntityId }
  /** Rammed by the ship `sourceId`. */
  | { readonly kind: 'ram'; readonly sourceId: EntityId }
  /** The rammer itself, which explodes on contact (GDD §7). */
  | { readonly kind: 'self-destruct' };
