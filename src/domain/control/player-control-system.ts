// Hands the player's intents to their ship: helm for sailing and turning, triggers for the three
// fire controls (GP-01 to GP-03, GP-06). Moving and firing are independent, so both work at once.
import { setTrigger } from '../combat/armament';
import type { PlayerLoadout } from '../config/gameplay-config';
import { isAlive } from '../health/alive';
import type { System } from '../world/system';
import { queryEntities } from '../world/world';
import type { PlayerIntents } from './player-intents';

/** Which intent pulls the trigger of each loadout slot. */
const triggerOf: Readonly<Record<keyof PlayerLoadout, (intents: PlayerIntents) => boolean>> = {
  front: (intents) => intents.fireFront,
  left: (intents) => intents.fireLeft,
  right: (intents) => intents.fireRight,
};

export const playerControlSystem: System = {
  id: 'player-control',
  phases: ['running'],
  step(world, { intents }) {
    for (const ship of queryEntities(world, 'ship', 'helm', 'armament')) {
      if (ship.ship.role.kind !== 'player' || !isAlive(ship)) continue;
      ship.helm.sailForward = intents.sailForward;
      ship.helm.turn = intents.turn;
      for (const slot of Object.keys(triggerOf) as (keyof PlayerLoadout)[]) {
        setTrigger(ship.armament, slot, triggerOf[slot](intents));
      }
    }
  },
};
