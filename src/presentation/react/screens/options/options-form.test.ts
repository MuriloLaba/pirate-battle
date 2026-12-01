import { describe, expect, it } from 'vitest';

import { playerOptionLimits } from '../../../../content/gameplay/option-limits';
import { describeLimit, optionErrorText } from './option-error-text';
import { stepOption } from './option-step';

const session = playerOptionLimits.sessionSeconds;
const spawn = playerOptionLimits.spawnIntervalSeconds;

describe('option steps', () => {
  it('moves one step along the grid and stops at the limits', () => {
    expect(stepOption(120, session, 1)).toBe(130);
    expect(stepOption(120, session, -1)).toBe(110);
    expect(stepOption(180, session, 1)).toBe(180);
    expect(stepOption(60, session, -1)).toBe(60);
    expect(stepOption(2.5, spawn, 1)).toBe(3);
  });

  it('snaps a value between steps to its neighbour in that direction', () => {
    expect(stepOption(95, session, -1)).toBe(90);
    expect(stepOption(95, session, 1)).toBe(100);
    expect(stepOption(500, session, -1)).toBe(180);
  });
});

describe('option messages (UI-06)', () => {
  it('names the broken rule and the allowed values', () => {
    expect(describeLimit(spawn)).toBe('1 s to 10 s, in steps of 0.5 s');
    expect(optionErrorText({ field: 'sessionSeconds', code: 'off-step', limit: session })).toBe(
      'Use steps of 10 s, such as 60 s, 70 s or 80 s.',
    );
    expect(optionErrorText({ field: 'spawnIntervalSeconds', code: 'off-step', limit: spawn })).toBe(
      'Use steps of 0.5 s, such as 1 s, 1.5 s or 2 s.',
    );
    expect(optionErrorText({ field: 'sessionSeconds', code: 'above-max', limit: session })).toBe(
      'Too high. Allowed: 60 s to 180 s.',
    );
    expect(
      optionErrorText({ field: 'spawnIntervalSeconds', code: 'below-min', limit: spawn }),
    ).toBe('Too low. Allowed: 1 s to 10 s.');
    expect(optionErrorText({ field: 'sessionSeconds', code: 'not-a-number', limit: session })).toBe(
      'Enter a number of seconds, 60 s to 180 s.',
    );
  });
});
