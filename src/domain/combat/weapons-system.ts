// Fires triggered weapons whose cooldown has run out (GP-02, GP-03, GP-17). Cooldowns count down in
// simulation time, so pause freezes them (GP-27).
import { getWeapon } from '../config/config-lookup';
import { isAlive } from '../health/alive';
import { spawnProjectile } from '../projectile/spawn-projectile';
import type { System } from '../world/system';
import { emitEvent, queryEntities } from '../world/world';
import { projectileLaunches } from './fire-pattern';

/**
 * Seconds of float error forgiven when a cooldown runs out: 30 steps of 1/60 s add up to slightly
 * more or less than 0.5, and a 0.5 s cooldown must fire on exactly the 30th step.
 */
const COOLDOWN_TOLERANCE_SECONDS = 1e-9;

export const weaponsSystem: System = {
  id: 'weapons',
  phases: ['running'],
  step(world, { dt, config }) {
    for (const ship of queryEntities(world, 'transform', 'armament', 'faction')) {
      if (!isAlive(ship)) continue;
      for (const mount of ship.armament.mounts) {
        mount.cooldownRemaining = Math.max(0, mount.cooldownRemaining - dt);
        if (!mount.triggered || mount.cooldownRemaining > COOLDOWN_TOLERANCE_SECONDS) continue;

        const weapon = getWeapon(config, mount.weapon);
        const launches = projectileLaunches(
          weapon,
          ship.transform.position,
          ship.transform.heading,
        );
        for (const launch of launches) {
          spawnProjectile(world, {
            launch,
            projectile: weapon.projectile,
            faction: ship.faction,
            sourceId: ship.id,
          });
        }
        mount.cooldownRemaining = weapon.cooldownSeconds;
        emitEvent(world, {
          type: 'weapon-fired',
          entityId: ship.id,
          weaponId: mount.weapon,
          slot: mount.slot,
          launches,
        });
      }
    }
  },
};
