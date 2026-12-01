import { describe, expect, it, vi } from 'vitest';

import { createSnapshotStore, shallowEqual } from './snapshot-store';

describe('createSnapshotStore', () => {
  it('notifies only when the snapshot really changes', () => {
    const store = createSnapshotStore({ score: 0, seconds: 120 }, shallowEqual);
    const listener = vi.fn();
    store.subscribe(listener);

    store.set({ score: 0, seconds: 120 });
    store.set({ score: 1, seconds: 120 });

    expect(listener).toHaveBeenCalledTimes(1);
    expect(store.getSnapshot()).toEqual({ score: 1, seconds: 120 });
  });

  it('stops notifying after unsubscribe', () => {
    const store = createSnapshotStore(0);
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);

    unsubscribe();
    store.set(1);

    expect(listener).not.toHaveBeenCalled();
  });
});

describe('shallowEqual', () => {
  it('compares own values one level deep', () => {
    expect(shallowEqual({ a: 1, b: 'x' }, { a: 1, b: 'x' })).toBe(true);
    expect(shallowEqual({ a: 1 }, { a: 2 })).toBe(false);
    expect(shallowEqual({ a: {} }, { a: {} })).toBe(false);
  });
});
