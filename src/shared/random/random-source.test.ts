import { describe, expect, it } from 'vitest';

import { createMulberry32, pickWeighted, randomInt, randomRange } from './random-source';

function sequence(seed: number, count: number): number[] {
  const random = createMulberry32(seed);
  return Array.from({ length: count }, () => random.next());
}

describe('createMulberry32', () => {
  it('repeats the same sequence for the same seed', () => {
    expect(sequence(42, 20)).toEqual(sequence(42, 20));
  });

  it('gives different sequences for different seeds', () => {
    expect(sequence(1, 5)).not.toEqual(sequence(2, 5));
  });

  it('stays inside [0, 1)', () => {
    for (const value of sequence(7, 10_000)) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });
});

describe('random helpers', () => {
  it('keeps ranges and integers inside their bounds', () => {
    const random = createMulberry32(3);
    for (let i = 0; i < 1000; i += 1) {
      const float = randomRange(random, -2, 5);
      const int = randomInt(random, 1, 3);
      expect(float).toBeGreaterThanOrEqual(-2);
      expect(float).toBeLessThan(5);
      expect([1, 2, 3]).toContain(int);
    }
  });

  it('picks by weight and never picks zero weights', () => {
    const random = createMulberry32(11);
    const items = [
      { id: 'a', weight: 3 },
      { id: 'b', weight: 1 },
      { id: 'never', weight: 0 },
    ];
    const counts = new Map<string, number>();
    for (let i = 0; i < 4000; i += 1) {
      const picked = pickWeighted(random, items, (item) => item.weight);
      counts.set(picked?.id ?? 'none', (counts.get(picked?.id ?? 'none') ?? 0) + 1);
    }

    expect(counts.get('never')).toBeUndefined();
    const ratio = (counts.get('a') ?? 0) / (counts.get('b') ?? 1);
    expect(ratio).toBeGreaterThan(2.5);
    expect(ratio).toBeLessThan(3.5);
  });

  it('returns undefined when nothing can be picked', () => {
    const random = createMulberry32(1);
    expect(pickWeighted<string>(random, [], () => 1)).toBeUndefined();
    expect(pickWeighted(random, ['x'], () => 0)).toBeUndefined();
  });
});
