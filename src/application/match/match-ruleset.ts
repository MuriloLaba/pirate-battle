// The rules a match plays by: how the world starts and which systems step it. A new mechanic adds
// its system here; the pipeline orders them (domain/world/pipeline.ts).
import { contactDamageSystem } from '../../domain/combat/contact-damage-system';
import { hitsSystem } from '../../domain/combat/hits-system';
import { weaponsSystem } from '../../domain/combat/weapons-system';
import { islandCollisionSystem } from '../../domain/collision/island-collision-system';
import type { MatchConfig } from '../../domain/config/match-config';
import { playerControlSystem } from '../../domain/control/player-control-system';
import { createEnemyBehaviourSystem } from '../../domain/enemy/enemy-behaviour-system';
import { destructionSystem } from '../../domain/health/destruction-system';
import { matchRulesSystem } from '../../domain/match/match-rules-system';
import { setUpMatch } from '../../domain/match/set-up-match';
import { movementSystem } from '../../domain/movement/movement-system';
import { createProjectileSystem } from '../../domain/projectile/projectile-system';
import { createSpawningSystem } from '../../domain/spawn/spawning-system';
import type { System } from '../../domain/world/system';
import type { World } from '../../domain/world/world';

export interface MatchRuleset {
  /** Fills the empty world before the first step. */
  setUp(world: World, config: MatchConfig): void;
  /** Fresh systems for one match; systems with scratch state never share it between matches. */
  createSystems(): readonly System[];
}

export const standardRuleset: MatchRuleset = {
  setUp: setUpMatch,
  createSystems: () => [
    playerControlSystem,
    createEnemyBehaviourSystem(),
    movementSystem,
    islandCollisionSystem,
    weaponsSystem,
    createProjectileSystem(),
    hitsSystem,
    contactDamageSystem,
    destructionSystem,
    createSpawningSystem(),
    matchRulesSystem,
  ],
};
