// The player's ship, wrecked or afloat, for readers outside the systems (HUD, audio, records).
import type { Entity } from '../world/entity';
import type { World } from '../world/world';

export function findPlayerShip(world: Readonly<World>): Entity | undefined {
  for (const entity of world.entities.values()) {
    if (entity.ship?.role.kind === 'player') return entity;
  }
  return undefined;
}
