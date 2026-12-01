import { describe, expect, it } from 'vitest';

import { createWorld } from '../../../domain/world/world';
import { createFeedbackClock } from './feedback-clock';

describe('feedback clock', () => {
  it('follows match time while the match runs, then display time once it is over', () => {
    const world = createWorld();
    world.phase = 'running';
    const clock = createFeedbackClock(world);

    world.elapsedSeconds = 2;
    clock.frame(0.5);
    expect(clock.now()).toBe(2);

    world.phase = 'ended';
    clock.frame(0.25);
    clock.frame(0.25);
    expect(clock.now()).toBe(2.5);
  });
});
