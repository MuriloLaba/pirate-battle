// The simulation state of one match. Systems update it in place (D27); removals are deferred to
// the end of the step so no system sees an entity vanish halfway through.
import type { MatchPhase } from '../match/match-phase';
import { createMatchState, type MatchState } from '../match/match-state';
import type { DomainEvent } from './domain-event';
import {
  hasComponents,
  type ComponentKey,
  type Entity,
  type EntityComponents,
  type EntityId,
  type EntityWith,
} from './entity';

export interface World {
  readonly entities: Map<EntityId, Entity>;
  readonly pendingRemovals: Set<EntityId>;
  readonly events: DomainEvent[];
  phase: MatchPhase;
  /** Score and end reason (domain/match). */
  readonly match: MatchState;
  /** Simulation time since the match started, seconds. */
  elapsedSeconds: number;
  /** Number of completed steps. */
  stepCount: number;
  nextEntityId: number;
}

export function createWorld(): World {
  return {
    entities: new Map(),
    pendingRemovals: new Set(),
    events: [],
    phase: 'running',
    match: createMatchState(),
    elapsedSeconds: 0,
    stepCount: 0,
    nextEntityId: 1,
  };
}

export function emitEvent(world: World, event: DomainEvent): void {
  world.events.push(event);
}

export function spawnEntity(world: World, components: EntityComponents): Entity {
  const entity: Entity = { id: world.nextEntityId as EntityId, ...components };
  world.nextEntityId += 1;
  world.entities.set(entity.id, entity);
  emitEvent(world, { type: 'entity-spawned', entityId: entity.id });
  return entity;
}

/** Schedules removal at the end of the current step. Unknown ids are ignored. */
export function markForRemoval(world: World, id: EntityId): void {
  if (world.entities.has(id)) world.pendingRemovals.add(id);
}

export function isMarkedForRemoval(world: World, id: EntityId): boolean {
  return world.pendingRemovals.has(id);
}

/** Removes every scheduled entity and reports it. Called once per step by the pipeline. */
export function flushRemovals(world: World): void {
  for (const id of world.pendingRemovals) {
    world.entities.delete(id);
    emitEvent(world, { type: 'entity-removed', entityId: id });
  }
  world.pendingRemovals.clear();
}

/** Entities that have every listed component and are not scheduled for removal. */
export function* queryEntities<Key extends ComponentKey>(
  world: World,
  ...keys: readonly Key[]
): Generator<EntityWith<Key>> {
  for (const entity of world.entities.values()) {
    if (world.pendingRemovals.has(entity.id)) continue;
    if (hasComponents(entity, ...keys)) yield entity;
  }
}

/** Takes the events of the last step(s), leaving the queue empty. */
export function drainEvents(world: World): readonly DomainEvent[] {
  return world.events.splice(0, world.events.length);
}
