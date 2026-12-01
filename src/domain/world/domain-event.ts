// Facts the simulation reports to the rest of the game (D08). Systems append them during a step;
// the match session drains them after the step and fans them out to effects, audio, HUD, records.
// A system adds its events as new entries of DomainEventMap.
import type { EntityId } from './entity';

export interface DomainEventMap {
  'entity-spawned': { readonly entityId: EntityId };
  'entity-removed': { readonly entityId: EntityId };
}

export type DomainEventType = keyof DomainEventMap;

export type DomainEvent = {
  [Type in DomainEventType]: { readonly type: Type } & DomainEventMap[Type];
}[DomainEventType];
