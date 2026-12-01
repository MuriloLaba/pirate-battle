// Brings in an enemy every spawn interval until the match ends (GP-11). While the arena is at its
// enemy cap, or no margin cell is free, the timer waits full and the spawn happens as soon as it
// can, instead of the interval restarting (D40). Created per match: it owns the timer.
import { getIslandGrid } from '../arena/island-grid';
import { spawnEnemy } from '../enemy/spawn-enemy';
import { isAlive } from '../health/alive';
import type { System } from '../world/system';
import { queryEntities } from '../world/world';
import { subtract } from '../../shared/math/vec2';
import { vectorToHeading } from '../../shared/math/heading';
import { pickSpawnPoint, type ShipFootprint } from './spawn-picker';
import { nextEnemyType } from './spawn-schedule';

/** Seconds of float error forgiven when the interval runs out (same reason as weapon cooldowns). */
const INTERVAL_TOLERANCE_SECONDS = 1e-9;

export function createSpawningSystem(): System {
  let timer = 0;
  let spawned = 0;

  return {
    id: 'spawning',
    phases: ['running'],
    step(world, { dt, config, random }) {
      const { spawn, arena } = config;
      timer = Math.min(timer + dt, spawn.intervalSeconds);
      if (timer < spawn.intervalSeconds - INTERVAL_TOLERANCE_SECONDS) return;

      const ships: ShipFootprint[] = [];
      let player: ShipFootprint | undefined;
      let enemiesAlive = 0;
      for (const ship of queryEntities(world, 'ship', 'transform', 'collider')) {
        const footprint = { position: ship.transform.position, radius: ship.collider.radius };
        ships.push(footprint);
        if (ship.ship.role.kind === 'player') player = footprint;
        else if (isAlive(ship)) enemiesAlive += 1;
      }
      if (enemiesAlive >= spawn.maxAlive) return;

      const enemyType = nextEnemyType(spawned, spawn, random);
      const position = pickSpawnPoint({
        arena,
        grid: getIslandGrid(arena),
        player: player?.position,
        minDistanceFromPlayer: spawn.minDistanceFromPlayer,
        ships,
        random,
      });
      if (enemyType === undefined || position === undefined) return;

      const facing = player ? vectorToHeading(subtract(player.position, position)) : 0;
      spawnEnemy(world, config, enemyType, position, facing);
      spawned += 1;
      timer = 0;
    },
  };
}
