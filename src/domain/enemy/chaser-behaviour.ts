// Chaser (GDD §7, GP-07): sails at full speed toward the player, around islands, to ram it. The ram
// itself is the contact damage system's job.
import { vectorToHeading } from '../../shared/math/heading';
import { subtract } from '../../shared/math/vec2';
import type { BehaviourModule, BehaviourOf } from './behaviour-module';
import { steerToward } from './steering';

export const chaserBehaviour: BehaviourModule<BehaviourOf<'chaser'>> = {
  pilot(ship, _behaviour, { dt, navigator, target }) {
    const { helm, transform } = ship;
    if (!target) {
      helm.sailForward = false;
      helm.turn = 0;
      return;
    }
    const waypoint = navigator.waypoint(
      transform.position,
      ship.collider.radius,
      target.transform.position,
    );
    steerToward(
      helm,
      transform.heading,
      vectorToHeading(subtract(waypoint, transform.position)),
      ship.ship.stats,
      dt,
    );
    helm.sailForward = true;
  },
};
