import { describe, expect, it } from 'vitest';

import { createActionState } from './action-state';

describe('createActionState', () => {
  it('keeps held actions active across reads', () => {
    const state = createActionState();
    state.press('sail-forward');
    state.press('turn-right');

    expect(state.readIntents()).toMatchObject({ sailForward: true, turn: 1 });
    expect(state.readIntents()).toMatchObject({ sailForward: true, turn: 1 });
  });

  it('delivers a tap released before the next step exactly once', () => {
    const state = createActionState();
    state.press('fire-front');
    state.release('fire-front');

    expect(state.readIntents().fireFront).toBe(true);
    expect(state.readIntents().fireFront).toBe(false);
  });

  it('cancels opposite turns and supports moving while firing (GP-06)', () => {
    const state = createActionState();
    state.press('turn-left');
    state.press('turn-right');
    state.press('sail-forward');
    state.press('fire-left');

    expect(state.readIntents()).toEqual({
      sailForward: true,
      turn: 0,
      fireFront: false,
      fireLeft: true,
      fireRight: false,
    });
  });

  it('forgets held keys and taps on releaseAll (focus loss, pause)', () => {
    const state = createActionState();
    state.press('sail-forward');
    state.press('fire-right');
    state.release('fire-right');

    state.releaseAll();

    expect(state.readIntents()).toMatchObject({ sailForward: false, fireRight: false });
    expect(state.isHeld('sail-forward')).toBe(false);
  });
});
