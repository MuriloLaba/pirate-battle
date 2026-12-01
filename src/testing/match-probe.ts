// A frozen, serialisable copy of what a test may observe about a match (TE-15). Tests read it through
// the bridge; they never get the live world, so they cannot change it.
import type { MatchSession } from '../application/match/match-session';
import type { Faction } from '../domain/world/components';
import type { Entity } from '../domain/world/entity';
import { remainingSeconds } from '../domain/match/match-clock';
import type { MatchPhase } from '../domain/match/match-phase';
import type { EndReason } from '../domain/match/match-state';
import { deepFreeze } from '../shared/object/deep-freeze';

/** What an entity is, read from its components. */
export type EntityKind = 'ship' | 'projectile' | 'other';

export interface EntityProbe {
  readonly id: number;
  readonly kind: EntityKind;
  readonly faction: Faction | null;
  /** `player` or the enemy type id, ships only. */
  readonly shipType: string | null;
  readonly x: number | null;
  readonly y: number | null;
  readonly heading: number | null;
  /** px/s along the heading, ships only. */
  readonly speed: number | null;
  readonly health: number | null;
  readonly maxHealth: number | null;
  /** True once the ship has been destroyed (the player's wreck stays in the world). */
  readonly wrecked: boolean;
}

export interface MatchProbe {
  readonly seed: number;
  readonly phase: MatchPhase;
  readonly paused: boolean;
  readonly score: number;
  readonly endReason: EndReason | null;
  /** Active play time left, seconds (from the step count). */
  readonly remainingSeconds: number;
  readonly elapsedSeconds: number;
  readonly stepCount: number;
  readonly entities: readonly EntityProbe[];
}

function kindOf(entity: Entity): EntityKind {
  if (entity.ship) return 'ship';
  if (entity.projectile) return 'projectile';
  return 'other';
}

function shipTypeOf(entity: Entity): string | null {
  const role = entity.ship?.role;
  if (!role) return null;
  return role.kind === 'player' ? 'player' : role.enemyType;
}

export function probeMatch(session: MatchSession): MatchProbe {
  const { world } = session;
  return deepFreeze({
    seed: session.seed,
    phase: world.phase,
    paused: session.paused,
    score: world.match.score,
    endReason: world.match.endReason,
    remainingSeconds: remainingSeconds(world, session.config),
    elapsedSeconds: world.elapsedSeconds,
    stepCount: world.stepCount,
    entities: [...world.entities.values()].map((entity) => ({
      id: entity.id,
      kind: kindOf(entity),
      faction: entity.faction ?? null,
      shipType: shipTypeOf(entity),
      x: entity.transform?.position.x ?? null,
      y: entity.transform?.position.y ?? null,
      heading: entity.transform?.heading ?? null,
      speed: entity.motion?.speed ?? null,
      health: entity.health?.current ?? null,
      maxHealth: entity.health?.max ?? null,
      wrecked: entity.wreck !== undefined,
    })),
  });
}
