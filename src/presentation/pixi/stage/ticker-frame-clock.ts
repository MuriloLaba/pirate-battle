// The production frame clock: Pixi's ticker, which already renders every display frame (D28).
import type { Ticker } from 'pixi.js';

import type { FrameClock } from '../../../application/ports/frame-clock';

/** The part of Pixi's Ticker the clock uses. */
export type TickerLike = Pick<Ticker, 'add' | 'remove' | 'deltaMS'>;

export function createTickerFrameClock(ticker: TickerLike): FrameClock {
  let listener: (() => void) | undefined;

  return {
    start(onFrame) {
      if (listener) return;
      listener = () => {
        onFrame(ticker.deltaMS / 1000);
      };
      ticker.add(listener);
    },
    stop() {
      if (!listener) return;
      ticker.remove(listener);
      listener = undefined;
    },
  };
}
