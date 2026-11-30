// Ship movement rule (GP-01): turn at the hull's turn rate, gain speed with sails set, lose it to
// drag otherwise, then move along the new heading. Every rate is per second and multiplied by the
// fixed step, so the result does not depend on the frame rate (AR-03).
import type { ShipStats } from '../config/gameplay-config';
import { degreesToRadians, headingToVector, wrapAngle } from '../../shared/math/heading';
import { addScaled, type Vec2 } from '../../shared/math/vec2';
import type { Helm } from './helm';

export interface KinematicState {
  /** World px. */
  readonly position: Vec2;
  /** Radians (shared/math/heading). */
  readonly heading: number;
  /** px/s along the heading. */
  readonly speed: number;
}

export function stepShipKinematics(
  state: KinematicState,
  helm: Readonly<Helm>,
  stats: ShipStats,
  dt: number,
): KinematicState {
  const heading = wrapAngle(
    state.heading + helm.turn * degreesToRadians(stats.turnRateDegrees) * dt,
  );
  const speed = helm.sailForward
    ? Math.min(stats.maxSpeed, state.speed + stats.acceleration * dt)
    : // Exponential decay: the same fraction is lost per second whatever the step length.
      state.speed * Math.exp(-stats.drag * dt);
  return {
    position: addScaled(state.position, headingToVector(heading), speed * dt),
    heading,
    speed,
  };
}
