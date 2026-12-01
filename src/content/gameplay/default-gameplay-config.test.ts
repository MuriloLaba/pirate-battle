import { describe, expect, it } from 'vitest';

import { createMatchConfig, optionsFromConfig } from '../../domain/config/match-config';
import { validatePlayerOptions } from '../../domain/config/player-options';
import { validateGameplayConfig } from '../../domain/config/validate-gameplay-config';
import { defaultGameplayConfig } from './default-gameplay-config';
import { playerOptionLimits } from './option-limits';

describe('default gameplay config', () => {
  it('has no balancing problems', () => {
    expect(validateGameplayConfig(defaultGameplayConfig)).toEqual([]);
  });

  it('implies options that pass the Options screen limits', () => {
    expect(
      validatePlayerOptions(optionsFromConfig(defaultGameplayConfig), playerOptionLimits),
    ).toEqual({ ok: true, value: { sessionSeconds: 120, spawnIntervalSeconds: 3 } });
  });

  it('opens with every enemy type so a default match shows both (GP-10)', () => {
    const opening = new Set(defaultGameplayConfig.spawn.openingSequence);
    expect([...opening].sort()).toEqual(Object.keys(defaultGameplayConfig.enemies).sort());
  });

  it('keeps the Options screen limits inside the challenge range (GP-19, SC-08)', () => {
    expect(playerOptionLimits.sessionSeconds.min).toBe(60);
    expect(playerOptionLimits.sessionSeconds.max).toBe(180);
    expect(playerOptionLimits.spawnIntervalSeconds.min).toBeGreaterThan(0);
  });

  it('builds a frozen match snapshot with the player options applied (SC-09)', () => {
    const match = createMatchConfig(defaultGameplayConfig, {
      sessionSeconds: 90,
      spawnIntervalSeconds: 1.5,
    });

    expect(match.match.sessionSeconds).toBe(90);
    expect(match.spawn.intervalSeconds).toBe(1.5);
    expect(defaultGameplayConfig.match.sessionSeconds).toBe(120);
    expect(Object.isFrozen(match.player.ship)).toBe(true);
    expect(() => {
      (match.match as { sessionSeconds: number }).sessionSeconds = 1;
    }).toThrow(TypeError);
  });
});
