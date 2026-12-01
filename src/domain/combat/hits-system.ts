// Applies what projectiles struck this step and consumes them, so each projectile damages once
// (GP-16). The damage is credited to the shooter's faction, which decides the score (GP-20).
import { applyDamage } from '../health/apply-damage';
import { hasComponents } from '../world/entity';
import type { System } from '../world/system';
import { emitEvent, markForRemoval, queryEntities } from '../world/world';

export const hitsSystem: System = {
  id: 'hits',
  phases: ['running'],
  step(world) {
    for (const entity of queryEntities(world, 'transform', 'projectile', 'faction')) {
      const { hitTargetId, damage, sourceId } = entity.projectile;
      if (hitTargetId === undefined) continue;
      markForRemoval(world, entity.id);
      emitEvent(world, {
        type: 'projectile-hit',
        projectileId: entity.id,
        targetId: hitTargetId,
        position: entity.transform.position,
        damage,
      });
      const target = world.entities.get(hitTargetId);
      if (target && hasComponents(target, 'health')) {
        applyDamage(world, target, damage, {
          kind: 'projectile',
          faction: entity.faction,
          sourceId,
        });
      }
    }
  },
};
