// Moves every ship by its helm and keeps it inside the arena (GP-01, GP-05). Island collision runs
// next in the pipeline (domain/collision/island-collision-system.ts).
import { arenaRect } from '../arena/arena-geometry';
import type { System } from '../world/system';
import { queryEntities } from '../world/world';
import { clampCircleInside } from './arena-bounds';
import { stepShipKinematics } from './ship-kinematics';

export const movementSystem: System = {
  id: 'movement',
  phases: ['running'],
  step(world, { dt, config }) {
    const bounds = arenaRect(config.arena);
    for (const entity of queryEntities(world, 'transform', 'motion', 'helm', 'ship', 'collider')) {
      const { transform, motion } = entity;
      const next = stepShipKinematics(
        { position: transform.position, heading: transform.heading, speed: motion.speed },
        entity.helm,
        entity.ship.stats,
        dt,
      );
      transform.position = clampCircleInside(next.position, entity.collider.radius, bounds);
      transform.heading = next.heading;
      motion.speed = next.speed;
    }
  },
};
