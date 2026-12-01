// Enemy catalogue (D11). A new enemy is a new entry here plus a spawn weight; a new behaviour is
// one member of BehaviourConfig plus one registered module. Reasoning: docs/planning/GDD.md §7.
import type { EnemyTypeConfig, EnemyTypeId } from '../../domain/config/gameplay-config';
import { chaserShip, shooterShip } from '../ships/ship-classes';
import { weaponIds } from '../weapons/weapons';

export const enemyTypeIds = {
  chaser: 'chaser' as EnemyTypeId,
  shooter: 'shooter' as EnemyTypeId,
} as const;

export const enemyTypes: Readonly<Record<EnemyTypeId, EnemyTypeConfig>> = {
  [enemyTypeIds.chaser]: {
    ship: chaserShip,
    behaviour: { kind: 'chaser' },
    contactDamage: 25,
    scoreValue: 1,
  },
  [enemyTypeIds.shooter]: {
    ship: shooterShip,
    behaviour: { kind: 'shooter', preferredRange: 300, attackRange: 360, aimToleranceDegrees: 10 },
    weapon: weaponIds.shooterCannon,
    contactDamage: 0,
    scoreValue: 1,
  },
};
