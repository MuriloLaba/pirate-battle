import { describe, expect, it } from 'vitest';

import { acquireAsyncResource } from './async-resource';

/** A factory whose creations finish only when the test says so. */
function deferredFactory() {
  const pending: ((value: number) => void)[] = [];
  const alive = new Set<number>();
  let next = 1;
  const create = () =>
    new Promise<number>((resolve) => {
      pending.push(resolve);
    }).then((id) => {
      alive.add(id);
      return id;
    });
  const destroy = (id: number) => {
    alive.delete(id);
  };
  const finishAll = async () => {
    for (const resolve of pending.splice(0)) resolve(next++);
    await Promise.resolve();
    await Promise.resolve();
  };
  return { create, destroy, finishAll, alive };
}

describe('acquireAsyncResource', () => {
  it('leaves exactly one live resource after a Strict Mode mount, unmount, mount', async () => {
    const factory = deferredFactory();

    const first = acquireAsyncResource(factory.create, factory.destroy);
    first.release();
    const second = acquireAsyncResource(factory.create, factory.destroy);
    await factory.finishAll();

    expect(await first.ready).toBeUndefined();
    expect(await second.ready).toBe(2);
    expect([...factory.alive]).toEqual([2]);
  });

  it('destroys a ready resource on release, once', async () => {
    const factory = deferredFactory();
    const handle = acquireAsyncResource(factory.create, factory.destroy);
    await factory.finishAll();
    await handle.ready;

    handle.release();
    handle.release();

    expect(factory.alive.size).toBe(0);
  });

  it('reports a creation failure while still wanted, and swallows it after release', async () => {
    const failing = () => Promise.reject(new Error('no WebGL'));

    await expect(acquireAsyncResource(failing, () => undefined).ready).rejects.toThrow('no WebGL');

    const released = acquireAsyncResource(failing, () => undefined);
    released.release();
    await expect(released.ready).resolves.toBeUndefined();
  });
});
