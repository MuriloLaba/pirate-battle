import { describe, expect, it, vi } from 'vitest';

import type { FrameCallback, FrameClock } from '../../../application/ports/frame-clock';
import { drawOnDemand } from './draw-on-demand-clock';

function fakeClock() {
  let callback: FrameCallback | undefined;
  const clock: FrameClock = {
    start(onFrame) {
      callback = onFrame;
    },
    stop() {
      callback = undefined;
    },
  };
  return { clock, tick: (seconds: number) => callback?.(seconds) };
}

describe('drawOnDemand', () => {
  it('asks for a frame after each frame it feeds the simulation, and stops with the clock', () => {
    const { clock, tick } = fakeClock();
    const requestFrame = vi.fn();
    const steps: number[] = [];
    const wrapped = drawOnDemand(clock, requestFrame);

    wrapped.start((seconds) => steps.push(seconds));
    tick(0.5);
    tick(0.25);
    expect(steps).toEqual([0.5, 0.25]);
    expect(requestFrame).toHaveBeenCalledTimes(2);

    wrapped.stop();
    tick(1);
    expect(requestFrame).toHaveBeenCalledTimes(2);
  });
});
