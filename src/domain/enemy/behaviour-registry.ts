// Every enemy behaviour by kind. The mapped type makes a new BehaviourConfig member a compile error
// here until its module is registered (CODE_STANDARDS §4).
import type { BehaviourKind } from './behaviour-config';
import type {
  BehaviourContext,
  BehaviourModule,
  BehaviourOf,
  PilotedShip,
} from './behaviour-module';
import { chaserBehaviour } from './chaser-behaviour';
import { shooterBehaviour } from './shooter-behaviour';

type BehaviourRegistry = { readonly [Kind in BehaviourKind]: BehaviourModule<BehaviourOf<Kind>> };

export const behaviourRegistry: BehaviourRegistry = {
  chaser: chaserBehaviour,
  shooter: shooterBehaviour,
};

/** Runs the ship's behaviour for one step. */
export function runBehaviour(ship: PilotedShip, context: BehaviourContext): void {
  const { behaviour } = ship.pilot;
  // The registry pairs each kind with its own module; TypeScript cannot follow that through the
  // union, so the pairing is asserted once here.
  const module = behaviourRegistry[behaviour.kind] as BehaviourModule<typeof behaviour>;
  module.pilot(ship, behaviour, context);
}
