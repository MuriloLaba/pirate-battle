// Rams (GP-07): a ship with a ram that touches a living ship of the other faction deals its ram
// damage once and explodes. The self-destruct scores nothing (GP-20, domain/match/kill-points.ts).
import { applyDamage } from '../health/apply-damage';
import { isAlive } from '../health/alive';
import type { System } from '../world/system';
import { queryEntities } from '../world/world';
import { distance } from '../../shared/math/vec2';

export const contactDamageSystem: System = {
  id: 'contact-damage',
  phases: ['running'],
  step(world) {
    const targets = [...queryEntities(world, 'transform', 'collider', 'faction', 'health', 'ship')];
    for (const rammer of queryEntities(
      world,
      'ram',
      'transform',
      'collider',
      'faction',
      'health',
    )) {
      if (!isAlive(rammer)) continue;
      const struck = targets.find(
        (target) =>
          target.faction !== rammer.faction &&
          isAlive(target) &&
          distance(target.transform.position, rammer.transform.position) <=
            target.collider.radius + rammer.collider.radius,
      );
      if (!struck) continue;
      applyDamage(world, struck, rammer.ram.damage, { kind: 'ram', sourceId: rammer.id });
      applyDamage(world, rammer, rammer.health.current, { kind: 'self-destruct' });
    }
  },
};
