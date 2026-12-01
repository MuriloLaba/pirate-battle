// The one way health goes down (GP-04). Damage to a ship that is already out of the fight is
// ignored, so a projectile and a ram in the same step cannot destroy it twice (GP-18).
import type { EntityWith } from '../world/entity';
import { emitEvent, type World } from '../world/world';
import { isAlive } from './alive';
import type { DamageCause } from './damage-cause';

export function applyDamage(
  world: World,
  target: EntityWith<'health'>,
  amount: number,
  cause: DamageCause,
): void {
  if (!isAlive(target) || amount <= 0) return;
  const { health } = target;
  health.current = Math.max(0, health.current - amount);
  health.lastDamage = cause;
  emitEvent(world, {
    type: 'ship-damaged',
    entityId: target.id,
    amount,
    remaining: health.current,
    cause,
  });
}
