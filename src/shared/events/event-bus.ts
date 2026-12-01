// Typed publish/subscribe. Domain events reach effects, audio, HUD and records through it (D08).

export type EventHandler<Payload> = (payload: Payload) => void;
export type Unsubscribe = () => void;

export interface EventBus<EventMap extends object> {
  on<Type extends keyof EventMap>(type: Type, handler: EventHandler<EventMap[Type]>): Unsubscribe;
  emit<Type extends keyof EventMap>(type: Type, payload: EventMap[Type]): void;
  /** Removes every handler; used when a match is torn down. */
  clear(): void;
}

export function createEventBus<EventMap extends object>(): EventBus<EventMap> {
  const handlers = new Map<keyof EventMap, Set<EventHandler<never>>>();

  return {
    on(type, handler) {
      let set = handlers.get(type);
      if (!set) {
        set = new Set();
        handlers.set(type, set);
      }
      set.add(handler);
      return () => {
        set.delete(handler);
      };
    },
    emit(type, payload) {
      const set = handlers.get(type);
      if (!set) return;
      // Copy so a handler that unsubscribes during dispatch does not skip its neighbours.
      for (const handler of [...set]) (handler as EventHandler<typeof payload>)(payload);
    },
    clear() {
      handlers.clear();
    },
  };
}
