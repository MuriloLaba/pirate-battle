// Puts an enemy of a catalogue type in the world: its hull, weapon, pilot and, for rammers, its ram
// (D11). Everything comes from the type's config entry, so a new enemy type needs no code here.
import { getEnemyType } from '../config/config-lookup';
import type { EnemyTypeId } from '../config/gameplay-config';
import type { MatchConfig } from '../config/match-config';
import { spawnShip } from '../ship/spawn-ship';
import type { Entity } from '../world/entity';
import type { World } from '../world/world';
import type { Vec2 } from '../../shared/math/vec2';

/** Mount slot of an enemy's only weapon. */
export const ENEMY_WEAPON_SLOT = 'main';

export function spawnEnemy(
  world: World,
  config: MatchConfig,
  enemyType: EnemyTypeId,
  position: Vec2,
  heading: number,
): Entity {
  const type = getEnemyType(config, enemyType);
  return spawnShip(world, {
    role: { kind: 'enemy', enemyType },
    faction: 'enemy',
    stats: type.ship,
    position,
    heading,
    weapons: type.weapon ? { [ENEMY_WEAPON_SLOT]: type.weapon } : {},
    extra: {
      pilot: { behaviour: type.behaviour },
      ...(type.contactDamage > 0 ? { ram: { damage: type.contactDamage } } : {}),
    },
  });
}
