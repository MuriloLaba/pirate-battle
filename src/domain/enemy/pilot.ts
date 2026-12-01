// An AI pilot: the behaviour that steers its ship and pulls its triggers each step (GP-07, GP-08).
// Behaviours only write the helm and triggers, so movement, collision and firing stay shared with
// the player's ship.
import type { BehaviourConfig } from './behaviour-config';

export interface Pilot {
  readonly behaviour: BehaviourConfig;
}
