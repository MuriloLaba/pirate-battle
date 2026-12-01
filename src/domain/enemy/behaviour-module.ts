// The contract of one enemy behaviour. A behaviour reads its ship, the target and the arena and
// writes only the helm and triggers (D31); everything else is shared with the player's ship.
import type { MatchConfig } from '../config/match-config';
import type { Navigator } from '../navigation/navigator';
import type { EntityWith } from '../world/entity';
import type { BehaviourConfig, BehaviourKind } from './behaviour-config';

export type PilotedShip = EntityWith<
  'transform' | 'helm' | 'armament' | 'collider' | 'ship' | 'pilot'
>;

export interface BehaviourContext {
  readonly dt: number;
  readonly config: MatchConfig;
  readonly navigator: Navigator;
  /** The ship it fights; `undefined` once there is none left to fight. */
  readonly target: EntityWith<'transform' | 'collider'> | undefined;
}

export interface BehaviourModule<Config extends BehaviourConfig> {
  pilot(ship: PilotedShip, behaviour: Config, context: BehaviourContext): void;
}

export type BehaviourOf<Kind extends BehaviourKind> = Extract<BehaviourConfig, { kind: Kind }>;
