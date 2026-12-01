import { describe, expect, it } from 'vitest';

import { createTickerFrameClock, type TickerLike } from './ticker-frame-clock';

function fakeTicker() {
  const listeners = new Set<() => void>();
  const ticker = {
    deltaMS: 16,
    add(listener: () => void) {
      listeners.add(listener);
      return ticker;
    },
    remove(listener: () => void) {
      listeners.delete(listener);
      return ticker;
    },
  };
  const tick = (deltaMS: number) => {
    ticker.deltaMS = deltaMS;
    for (const listener of listeners) listener();
  };
  return { ticker: ticker as unknown as TickerLike, tick, listeners };
}

describe('createTickerFrameClock', () => {
  it('reports each ticker frame in seconds until stopped', () => {
    const { ticker, tick, listeners } = fakeTicker();
    const frames: number[] = [];
    const clock = createTickerFrameClock(ticker);

    clock.start((seconds) => frames.push(seconds));
    clock.start((seconds) => frames.push(seconds * 1000));
    tick(20);
    clock.stop();
    tick(20);

    expect(frames).toEqual([0.02]);
    expect(listeners.size).toBe(0);
  });
});
