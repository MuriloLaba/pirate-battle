// Takes ships with no health left out of the fight, once each (GP-18), and credits the player's
// points (GP-20, D41). Enemies are removed at the end of the step; the player's ship stays as a
// wreck with its helm and triggers released, and its sinking ends the match (GP-21).
import { setTrigger } from '../combat/armament';
import { endMatch } from '../match/end-match';
import { killPoints } from '../match/kill-points';
import type { System } from '../world/system';
import { emitEvent, markForRemoval, queryEntities } from '../world/world';

export const destructionSystem: System = {
  id: 'destruction',
  phases: ['running'],
  step(world, { config }) {
    let playerSunk = false;
    for (const ship of queryEntities(world, 'ship', 'health', 'transform')) {
      if (ship.wreck || ship.health.current > 0) continue;
      const cause = ship.health.lastDamage;
      const points = killPoints(ship.ship.role, cause, config);
      ship.wreck = { sinceSeconds: world.elapsedSeconds };
      world.match.score += points;
      emitEvent(world, {
        type: 'ship-destroyed',
        entityId: ship.id,
        role: ship.ship.role,
        position: ship.transform.position,
        heading: ship.transform.heading,
        cause,
        points,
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
      playerSunk = true;
    }
    // The player's ship sinking ends the match in this step, after every sinking of the step is
    // credited, so the final score includes them; nothing after this system moves (GP-21).
    if (playerSunk) endMatch(world, 'destroyed');
  },
};
