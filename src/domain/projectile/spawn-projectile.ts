import type { ProjectileConfig } from '../config/gameplay-config';
import { headingToVector } from '../../shared/math/heading';
import { scale } from '../../shared/math/vec2';
import type { Faction } from '../world/components';
import type { Entity, EntityId } from '../world/entity';
import { spawnEntity, type World } from '../world/world';
import type { ProjectileLaunch } from '../combat/fire-pattern';

export interface SpawnProjectileOptions {
  readonly launch: ProjectileLaunch;
  readonly projectile: ProjectileConfig;
  readonly faction: Faction;
  readonly sourceId: EntityId;
}

export function spawnProjectile(
  world: World,
  { launch, projectile, faction, sourceId }: SpawnProjectileOptions,
): Entity {
  return spawnEntity(world, {
    transform: { position: launch.position, heading: launch.heading },
    faction,
    projectile: {
      velocity: scale(headingToVector(launch.heading), projectile.speed),
      damage: projectile.damage,
      radius: projectile.radius,
      remainingRange: projectile.range,
      sourceId,
      hitTargetId: undefined,
    },
  });
}
