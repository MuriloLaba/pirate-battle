// Flies projectiles and finds what they strike this step (GP-14 to GP-16). The path from the old to
// the new position is swept, so a fast ball cannot skip a ship or a thin island (D10). The first
// contact wins: a ship of the other faction is flagged for the hits system; an island, the arena
// edge or the end of the range removes the projectile.
import { isInsideArena } from '../arena/arena-geometry';
import { getIslandGrid } from '../arena/island-grid';
import { createSpatialHash } from '../collision/spatial-hash';
import { sweepCircleAgainstIslands } from '../collision/sweep-islands';
import { isAlive } from '../health/alive';
import type { EntityId } from '../world/entity';
import type { System } from '../world/system';
import { emitEvent, markForRemoval, queryEntities, type World } from '../world/world';
import { segmentCircleEntry } from '../../shared/math/segment';
import { addScaled, length, lerp, type Vec2 } from '../../shared/math/vec2';
import type { ProjectileExpiry } from './projectile-expiry';

/** Broad-phase cell, px: two tiles, a little more than a ship's diameter. */
const SHIP_HASH_CELL_SIZE = 128;
/** Range left below this is spent, px; absorbs float error on the last step. */
const RANGE_TOLERANCE = 1e-6;

interface ShipContact {
  readonly t: number;
  readonly shipId: EntityId;
}

function expire(world: World, projectileId: EntityId, position: Vec2, reason: ProjectileExpiry) {
  markForRemoval(world, projectileId);
  emitEvent(world, { type: 'projectile-expired', projectileId, position, reason });
}

/** A new system per match: it owns its broad-phase grid. */
export function createProjectileSystem(): System {
  const ships = createSpatialHash<EntityId>(SHIP_HASH_CELL_SIZE);
  const candidates: EntityId[] = [];

  return {
    id: 'projectiles',
    phases: ['running'],
    step(world, { dt, config }) {
      const grid = getIslandGrid(config.arena);
      const { tileSize } = config.arena;
      ships.clear();
      for (const ship of queryEntities(world, 'transform', 'collider', 'faction', 'ship')) {
        // Wrecks no longer stop shots (GP-18).
        if (!isAlive(ship)) continue;
        ships.insert(ship.id, ship.transform.position, ship.collider.radius);
      }

      for (const entity of queryEntities(world, 'transform', 'projectile', 'faction')) {
        const { projectile, transform } = entity;
        const start = transform.position;
        const speed = length(projectile.velocity);
        const travel = Math.min(speed * dt, projectile.remainingRange);
        const end = speed === 0 ? start : addScaled(start, projectile.velocity, travel / speed);

        const islandT = sweepCircleAgainstIslands(start, end, projectile.radius, grid, tileSize);
        let contact: ShipContact | null = null;
        const reach = projectile.radius;
        ships.query(
          {
            x: Math.min(start.x, end.x) - reach,
            y: Math.min(start.y, end.y) - reach,
            width: Math.abs(end.x - start.x) + 2 * reach,
            height: Math.abs(end.y - start.y) + 2 * reach,
          },
          candidates,
        );
        for (const shipId of candidates) {
          const ship = world.entities.get(shipId);
          if (!ship?.transform || !ship.collider || ship.faction === entity.faction) continue;
          const t = segmentCircleEntry(
            start,
            end,
            ship.transform.position,
            ship.collider.radius + projectile.radius,
          );
          if (t !== null && (contact === null || t < contact.t)) contact = { t, shipId };
        }

        if (contact !== null && (islandT === null || contact.t <= islandT)) {
          transform.position = lerp(start, end, contact.t);
          projectile.remainingRange -= travel * contact.t;
          projectile.hitTargetId = contact.shipId;
        } else if (islandT !== null) {
          transform.position = lerp(start, end, islandT);
          expire(world, entity.id, transform.position, 'island');
        } else {
          transform.position = end;
          projectile.remainingRange -= travel;
          if (!isInsideArena(config.arena, end)) expire(world, entity.id, end, 'arena-edge');
          else if (projectile.remainingRange <= RANGE_TOLERANCE) {
            expire(world, entity.id, end, 'range');
          }
        }
      }
    },
  };
}
