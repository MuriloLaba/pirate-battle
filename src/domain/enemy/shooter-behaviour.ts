// Shooter (GDD §7, GP-08): closes in around islands until it is within its preferred range and can
// see the player, then stops sailing and turns to aim. It fires when the player is within attack
// range, roughly ahead and not behind an island, so it does not waste shots on the shore.
import { getIslandGrid } from '../arena/island-grid';
import { sweepCircleAgainstIslands } from '../collision/sweep-islands';
import { angleDelta, degreesToRadians, vectorToHeading } from '../../shared/math/heading';
import { distance, subtract } from '../../shared/math/vec2';
import type { BehaviourModule, BehaviourOf } from './behaviour-module';
import { steerToward } from './steering';

export const shooterBehaviour: BehaviourModule<BehaviourOf<'shooter'>> = {
  pilot(ship, behaviour, { dt, config, navigator, target }) {
    const { helm, transform, armament } = ship;
    const pullTriggers = (fire: boolean) => {
      for (const mount of armament.mounts) mount.triggered = fire;
    };
    if (!target) {
      helm.sailForward = false;
      helm.turn = 0;
      pullTriggers(false);
      return;
    }
    const from = transform.position;
    const to = target.transform.position;
    const range = distance(from, to);
    const bearing = vectorToHeading(subtract(to, from));
    const clearShot =
      sweepCircleAgainstIslands(from, to, 0, getIslandGrid(config.arena), config.arena.tileSize) ===
      null;
    const holding = clearShot && range <= behaviour.preferredRange;

    const aimAt = holding
      ? bearing
      : vectorToHeading(subtract(navigator.waypoint(from, ship.collider.radius, to), from));
    steerToward(helm, transform.heading, aimAt, ship.ship.stats, dt);
    helm.sailForward = !holding;

    const onTarget =
      Math.abs(angleDelta(transform.heading, bearing)) <=
      degreesToRadians(behaviour.aimToleranceDegrees);
    pullTriggers(clearShot && onTarget && range <= behaviour.attackRange);
  },
};
