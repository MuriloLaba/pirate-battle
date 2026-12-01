// A ship with no health left takes no further part in the fight: it stops steering, firing,
// ramming and being hit from the step its health reaches 0 (GP-18).
import type { Entity } from '../world/entity';

export function isAlive(entity: Entity): boolean {
  return entity.health === undefined || entity.health.current > 0;
}
