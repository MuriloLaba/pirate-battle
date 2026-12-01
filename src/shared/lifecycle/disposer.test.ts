import { describe, expect, it, vi } from 'vitest';

import { createDisposer } from './disposer';

describe('createDisposer', () => {
  it('runs cleanups once, newest first', () => {
    const disposer = createDisposer();
    const order: number[] = [];
    disposer.add(() => order.push(1));
    disposer.add(() => order.push(2));

    disposer.dispose();
    disposer.dispose();

    expect(order).toEqual([2, 1]);
    expect(disposer.disposed).toBe(true);
  });

  it('drops a cleanup unrun when its owner unregisters it', () => {
    const disposer = createDisposer();
    const kept = vi.fn();
    const dropped = vi.fn();
    disposer.add(kept);
    const unregister = disposer.add(dropped);
    unregister();
    unregister();
    disposer.dispose();
    expect(kept).toHaveBeenCalledOnce();
    expect(dropped).not.toHaveBeenCalled();
  });

  it('runs a cleanup immediately when added after disposal', () => {
    const disposer = createDisposer();
    disposer.dispose();
    const late = vi.fn();

    disposer.add(late);

    expect(late).toHaveBeenCalledTimes(1);
  });

  it('runs every cleanup even when one throws, then reports the failures', () => {
    const disposer = createDisposer();
    const after = vi.fn();
    disposer.add(after);
    disposer.add(() => {
      throw new Error('boom');
    });

    expect(() => {
      disposer.dispose();
    }).toThrow(AggregateError);
    expect(after).toHaveBeenCalledTimes(1);
  });
});
