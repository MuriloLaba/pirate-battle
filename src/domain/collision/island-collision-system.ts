// Keeps ships out of islands (GP-05, GP-09). Runs right after movement.
import { getIslandGrid } from '../arena/island-grid';
import type { System } from '../world/system';
import { queryEntities } from '../world/world';
import { pushCircleOutOfIslands } from './circle-vs-islands';

export const islandCollisionSystem: System = {
  id: 'island-collision',
  phases: ['running'],
  step(world, { config }) {
    const grid = getIslandGrid(config.arena);
    for (const ship of queryEntities(world, 'transform', 'collider', 'ship')) {
      ship.transform.position = pushCircleOutOfIslands(
        ship.transform.position,
        ship.collider.radius,
        grid,
        config.arena.tileSize,
      );
    }
  },
};
