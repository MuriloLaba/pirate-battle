// Default gameplay configuration: the catalogues of each system assembled into the one typed config.
import type { GameplayConfig } from '../../domain/config/gameplay-config';
import { arenaMap } from '../arena/arena-map';
import { enemyTypes } from '../enemies/enemy-types';
import { spawnTable } from '../enemies/spawn-table';
import { playerShip } from '../ships/ship-classes';
import { weaponIds, weapons } from '../weapons/weapons';

export const defaultGameplayConfig: GameplayConfig = {
  simulation: { stepSeconds: 1 / 60, maxFrameSeconds: 0.25 },
  arena: arenaMap,
  match: { sessionSeconds: 120 },
  player: {
    ship: playerShip,
    loadout: {
      front: weaponIds.frontCannon,
      left: weaponIds.broadsideLeft,
      right: weaponIds.broadsideRight,
    },
    spawnTile: { column: 15, row: 12 },
    spawnHeadingDegrees: 0,
  },
  weapons,
  enemies: enemyTypes,
  spawn: spawnTable,
};
