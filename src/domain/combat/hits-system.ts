// Applies what projectiles struck this step and consumes them, so each projectile counts once
// (GP-16). Damage joins here with health (P2.6); until then a hit is reported and the ball removed.
import type { System } from '../world/system';
import { emitEvent, markForRemoval, queryEntities } from '../world/world';

export const hitsSystem: System = {
  id: 'hits',
  phases: ['running'],
  step(world) {
    for (const entity of queryEntities(world, 'transform', 'projectile')) {
      const { hitTargetId } = entity.projectile;
      if (hitTargetId === undefined) continue;
      markForRemoval(world, entity.id);
      emitEvent(world, {
        type: 'projectile-hit',
        projectileId: entity.id,
        targetId: hitTargetId,
        position: entity.transform.position,
        damage: entity.projectile.damage,
      });
    }
  },
};
