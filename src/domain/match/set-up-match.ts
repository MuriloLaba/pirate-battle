// The world before the first step: the player's ship at its spawn tile, at rest (GDD §3).
import { cellCentre } from '../arena/arena-geometry';
import type { MatchConfig } from '../config/match-config';
import { spawnShip } from '../ship/spawn-ship';
import type { World } from '../world/world';
import { degreesToRadians } from '../../shared/math/heading';

export function setUpMatch(world: World, config: MatchConfig): void {
  const { player } = config;
  spawnShip(world, {
    role: { kind: 'player' },
    faction: 'player',
    stats: player.ship,
    position: cellCentre(config.arena, player.spawnTile),
    heading: degreesToRadians(player.spawnHeadingDegrees),
    weapons: { ...player.loadout },
  });
}
