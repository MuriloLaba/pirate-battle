// The match's domain events, fanned out by type after every step (D08): effects, audio and, later,
// records subscribe here instead of reading the world. Listeners never change the match.
import type { DomainEvent, DomainEventsByType } from '../../domain/world/domain-event';
import { createEventBus, type EventBus } from '../../shared/events/event-bus';

/** What listeners see: subscribe only. */
export type MatchEvents = Pick<EventBus<DomainEventsByType>, 'on'>;

export interface MatchEventHub extends MatchEvents {
  /** Delivers one step's events, in order. */
  publish(events: readonly DomainEvent[]): void;
  /** Drops every listener; the match is over for good. */
  clear(): void;
}

export function createMatchEventHub(): MatchEventHub {
  const bus = createEventBus<DomainEventsByType>();
  return {
    on: (type, handler) => bus.on(type, handler),
    publish(events) {
      for (const event of events) bus.emit(event.type, event);
    },
    clear() {
      bus.clear();
    },
  };
}
