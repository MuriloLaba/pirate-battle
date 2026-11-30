import { describe, expect, it, vi } from 'vitest';

import { createEventBus } from './event-bus';

interface TestEvents {
  hit: { readonly damage: number };
  ended: { readonly reason: string };
}

describe('createEventBus', () => {
  it('delivers payloads only to handlers of that type', () => {
    const bus = createEventBus<TestEvents>();
    const onHit = vi.fn();
    const onEnded = vi.fn();
    bus.on('hit', onHit);
    bus.on('ended', onEnded);

    bus.emit('hit', { damage: 5 });

    expect(onHit).toHaveBeenCalledWith({ damage: 5 });
    expect(onEnded).not.toHaveBeenCalled();
  });

  it('stops delivering after unsubscribe and after clear', () => {
    const bus = createEventBus<TestEvents>();
    const first = vi.fn();
    const second = vi.fn();
    const unsubscribe = bus.on('hit', first);
    bus.on('hit', second);

    unsubscribe();
    bus.emit('hit', { damage: 1 });
    bus.clear();
    bus.emit('hit', { damage: 2 });

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });

  it('lets a handler unsubscribe itself during dispatch without skipping others', () => {
    const bus = createEventBus<TestEvents>();
    const calls: string[] = [];
    const unsubscribe = bus.on('hit', () => {
      calls.push('self');
      unsubscribe();
    });
    bus.on('hit', () => calls.push('other'));

    bus.emit('hit', { damage: 1 });
    bus.emit('hit', { damage: 1 });

    expect(calls).toEqual(['self', 'other', 'other']);
  });
});
