import { describe, expect, it, vi } from 'vitest';

import { defaultGameplayConfig } from '../../content/gameplay/default-gameplay-config';
import { IDLE_INTENTS } from '../../domain/control/player-intents';
import { createManualFrameClock } from '../../testing/manual-frame-clock';
import { createActionState } from '../input/action-state';
import { createMatchSession } from '../match/match-session';
import { standardRuleset } from '../match/match-ruleset';
import { createPauseController } from './pause-controller';

function setUp() {
  const clock = createManualFrameClock(defaultGameplayConfig.simulation.stepSeconds);
  const actions = createActionState();
  const session = createMatchSession({
    config: defaultGameplayConfig,
    seed: 1,
    clock,
    ruleset: standardRuleset,
    readIntents: () => actions.readIntents(),
  });
  const clearInput = vi.fn(() => {
    actions.releaseAll();
  });
  const pause = createPauseController({ session, clearInput });
  session.start();
  return { clock, actions, session, pause, clearInput };
}

describe('pause controller (GP-26 to GP-28)', () => {
  it('freezes the match and keeps the first reason', () => {
    const { clock, session, pause } = setUp();
    clock.advance(1000);
    pause.pause('blur');
    pause.pause('hidden');
    const steps = session.world.stepCount;
    clock.advance(5000);

    expect(session.world.stepCount).toBe(steps);
    expect(session.status.getSnapshot()).toMatchObject({ pauseReason: 'blur', secondsLeft: 119 });
  });

  it('resumes only when asked, without replaying the paused time or input', () => {
    const { clock, actions, session, pause, clearInput } = setUp();
    pause.pause('manual');
    actions.press('fire-front');
    pause.resume();
    expect(clearInput).toHaveBeenCalledTimes(2);
    expect(actions.readIntents()).toEqual(IDLE_INTENTS);

    clock.advance(1000);
    expect(session.world.stepCount).toBe(60);
    expect(session.status.getSnapshot().pauseReason).toBeNull();
  });

  it('toggles with the pause key and ignores a match that is over or gone', () => {
    const { session, pause } = setUp();
    pause.toggle();
    expect(session.paused).toBe(true);
    pause.toggle();
    expect(session.paused).toBe(false);

    session.dispose();
    pause.pause('manual');
    expect(session.paused).toBe(false);
  });
});

describe('match status (GP-25)', () => {
  it('notifies once per whole second, not every frame', () => {
    const { clock, session } = setUp();
    const listener = vi.fn();
    session.status.subscribe(listener);
    for (let frame = 0; frame < 60; frame += 1) clock.advance(1000 / 60);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(session.status.getSnapshot()).toMatchObject({
      phase: 'running',
      secondsLeft: 119,
      score: 0,
    });
  });
});
