// Weapon catalogue (D12). A new weapon or fire pattern is a new entry here; no code changes.
// Numbers and their reasoning: docs/planning/GDD.md §6.
import type { WeaponConfig, WeaponId } from '../../domain/config/gameplay-config';

export const weaponIds = {
  frontCannon: 'front-cannon' as WeaponId,
  broadsideLeft: 'broadside-left' as WeaponId,
  broadsideRight: 'broadside-right' as WeaponId,
  shooterCannon: 'shooter-cannon' as WeaponId,
} as const;

const broadside = {
  projectileCount: 3,
  lateralSpacing: 16,
  muzzleOffset: 18,
  cooldownSeconds: 1.6,
  projectile: { damage: 15, speed: 460, range: 380, radius: 5 },
} as const;

export const weapons: Readonly<Record<WeaponId, WeaponConfig>> = {
  [weaponIds.frontCannon]: {
    projectileCount: 1,
    lateralSpacing: 0,
    angleDegrees: 0,
    muzzleOffset: 56,
    cooldownSeconds: 0.5,
    projectile: { damage: 20, speed: 520, range: 520, radius: 5 },
  },
  [weaponIds.broadsideLeft]: { ...broadside, angleDegrees: -90 },
  [weaponIds.broadsideRight]: { ...broadside, angleDegrees: 90 },
  [weaponIds.shooterCannon]: {
    projectileCount: 1,
    lateralSpacing: 0,
    angleDegrees: 0,
    muzzleOffset: 56,
    cooldownSeconds: 1.8,
    projectile: { damage: 10, speed: 400, range: 420, radius: 5 },
  },
};
