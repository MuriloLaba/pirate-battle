// Takes ships with no health left out of the fight, once each (GP-18). Enemies are removed at the
// end of the step; the player's ship stays as a wreck with its helm and triggers released, so the
// match rules can end the match and the view can show it sinking.
import { setTrigger } from '../combat/armament';
import { killPoints } from '../match/kill-points';
import type { System } from '../world/system';
import { emitEvent, markForRemoval, queryEntities } from '../world/world';

export const destructionSystem: System = {
  id: 'destruction',
  phases: ['running'],
  step(world, { config }) {
    for (const ship of queryEntities(world, 'ship', 'health', 'transform')) {
      if (ship.wreck || ship.health.current > 0) continue;
      const cause = ship.health.lastDamage;
      ship.wreck = { sinceSeconds: world.elapsedSeconds };
      emitEvent(world, {
        type: 'ship-destroyed',
        entityId: ship.id,
        role: ship.ship.role,
        position: ship.transform.position,
        cause,
        points: killPoints(ship.ship.role, cause, config),
      });
      if (ship.ship.role.kind === 'enemy') {
        markForRemoval(world, ship.id);
        continue;
      }
      if (ship.helm) {
        ship.helm.sailForward = false;
        ship.helm.turn = 0;
      }
      if (ship.armament) {
        for (const mount of ship.armament.mounts) setTrigger(ship.armament, mount.slot, false);
      }
    }
  },
};
