// Where the projectiles of one shot start and which way they fly (GP-02, GP-03). Everything comes
// from the weapon's data (D12): a new pattern is a new weapon entry, never new code.
import type { WeaponConfig } from '../config/gameplay-config';
import { degreesToRadians, headingRight, headingToVector } from '../../shared/math/heading';
import { addScaled, type Vec2 } from '../../shared/math/vec2';

export interface ProjectileLaunch {
  /** World px. */
  readonly position: Vec2;
  /** Radians (shared/math/heading). */
  readonly heading: number;
}

/**
 * One launch per projectile: all fly in the firing direction (ship heading plus the weapon's
 * angle), start `muzzleOffset` px from the ship's centre and sit `lateralSpacing` px apart,
 * centred on the firing line, so a broadside's three balls fly parallel.
 */
export function projectileLaunches(
  weapon: WeaponConfig,
  shipPosition: Vec2,
  shipHeading: number,
): readonly ProjectileLaunch[] {
  const heading = shipHeading + degreesToRadians(weapon.angleDegrees);
  const muzzle = addScaled(shipPosition, headingToVector(heading), weapon.muzzleOffset);
  const across = headingRight(heading);
  const middle = (weapon.projectileCount - 1) / 2;
  return Array.from({ length: weapon.projectileCount }, (_, index) => ({
    position: addScaled(muzzle, across, (index - middle) * weapon.lateralSpacing),
    heading,
  }));
}
