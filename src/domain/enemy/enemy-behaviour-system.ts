// Lets every enemy pilot decide its helm and triggers for this step (GP-07 to GP-09). Created per
// match: its navigator caches the flow field toward the player.
import { isAlive } from '../health/alive';
import { createNavigator, type Navigator } from '../navigation/navigator';
import type { System } from '../world/system';
import { queryEntities } from '../world/world';
import type { BehaviourContext } from './behaviour-module';
import { runBehaviour } from './behaviour-registry';

export function createEnemyBehaviourSystem(): System {
  let navigator: Navigator | undefined;

  return {
    id: 'enemy-behaviour',
    phases: ['running'],
    step(world, { dt, config }) {
      navigator ??= createNavigator(config.arena);
      let target: BehaviourContext['target'];
      for (const ship of queryEntities(world, 'ship', 'transform', 'collider')) {
        if (ship.ship.role.kind === 'player' && isAlive(ship)) target = ship;
      }
      for (const ship of queryEntities(
        world,
        'pilot',
        'transform',
        'helm',
        'armament',
        'collider',
        'ship',
      )) {
        if (!isAlive(ship)) continue;
        runBehaviour(ship, { dt, config, navigator, target });
      }
    },
  };
}
