import type {
  EnemyTypeConfig,
  EnemyTypeId,
  GameplayConfig,
  WeaponConfig,
  WeaponId,
} from './gameplay-config';

export class UnknownConfigEntryError extends Error {
  constructor(section: string, id: string) {
    super(`Gameplay config has no ${section} entry "${id}".`);
    this.name = 'UnknownConfigEntryError';
  }
}

function lookup<Id extends string, Entry>(
  section: string,
  table: Readonly<Record<Id, Entry>>,
  id: Id,
): Entry {
  if (!Object.hasOwn(table, id)) throw new UnknownConfigEntryError(section, id);
  return table[id];
}

export function getWeapon(config: GameplayConfig, id: WeaponId): WeaponConfig {
  return lookup('weapons', config.weapons, id);
}

export function getEnemyType(config: GameplayConfig, id: EnemyTypeId): EnemyTypeConfig {
  return lookup('enemies', config.enemies, id);
}

export function enemyTypeIds(config: GameplayConfig): readonly EnemyTypeId[] {
  return Object.keys(config.enemies) as EnemyTypeId[];
}
