import { describe, expect, it } from 'vitest';

import { formatClock } from './format-clock';

describe('formatClock (GP-25)', () => {
  it('shows minutes and seconds, rounding up', () => {
    expect([120, 119.01, 60, 9, 0.2, 0, -1].map(formatClock)).toEqual([
      '2:00',
      '2:00',
      '1:00',
      '0:09',
      '0:01',
      '0:00',
      '0:00',
    ]);
  });
});
