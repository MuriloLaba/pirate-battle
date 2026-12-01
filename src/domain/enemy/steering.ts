// Turns a helm toward a heading. The helm turns at the ship's full rate, so inside one step's turn
// it holds steady instead of swinging past the target and back.
import { angleDelta, degreesToRadians } from '../../shared/math/heading';
import type { ShipStats } from '../config/gameplay-config';
import type { Helm } from '../movement/helm';

export function steerToward(
  helm: Helm,
  heading: number,
  desired: number,
  stats: ShipStats,
  dt: number,
): void {
  const delta = angleDelta(heading, desired);
  const stepTurn = degreesToRadians(stats.turnRateDegrees) * dt;
  helm.turn = Math.abs(delta) <= stepTurn ? 0 : delta > 0 ? 1 : -1;
}
