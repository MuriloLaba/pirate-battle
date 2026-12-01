import { describe, expect, it } from 'vitest';

import { getWeapon, UnknownConfigEntryError } from './config-lookup';
import type { GameplayConfig, WeaponId } from './gameplay-config';
import { validatePlayerOptions, type PlayerOptionLimits } from './player-options';
import { validateGameplayConfig } from './validate-gameplay-config';

const limits: PlayerOptionLimits = {
  sessionSeconds: { min: 60, max: 180, step: 10 },
  spawnIntervalSeconds: { min: 1, max: 10, step: 0.5 },
};

function errorCodes(sessionSeconds: number, spawnIntervalSeconds: number) {
  const result = validatePlayerOptions({ sessionSeconds, spawnIntervalSeconds }, limits);
  return result.ok ? [] : result.errors.map((error) => `${error.field}:${error.code}`);
}

describe('validatePlayerOptions', () => {
  it('accepts values on the step, including the limits themselves', () => {
    expect(errorCodes(60, 1)).toEqual([]);
    expect(errorCodes(180, 10)).toEqual([]);
    expect(errorCodes(120, 1.5)).toEqual([]);
    expect(errorCodes(130, 0.1 + 0.2 + 2.7)).toEqual([]);
  });

  it('rejects values out of range, off the step, or not numbers', () => {
    expect(errorCodes(50, 3)).toEqual(['sessionSeconds:below-min']);
    expect(errorCodes(190, 3)).toEqual(['sessionSeconds:above-max']);
    expect(errorCodes(125, 3)).toEqual(['sessionSeconds:off-step']);
    expect(errorCodes(120, 0)).toEqual(['spawnIntervalSeconds:below-min']);
    expect(errorCodes(120, 1.25)).toEqual(['spawnIntervalSeconds:off-step']);
    expect(errorCodes(Number.NaN, Number.POSITIVE_INFINITY)).toEqual([
      'sessionSeconds:not-a-number',
      'spawnIntervalSeconds:not-a-number',
    ]);
  });
});

describe('config lookup and validation', () => {
  const broken = {
    simulation: { stepSeconds: 1 / 60, maxFrameSeconds: 0.25 },
    arena: { tileSize: 64, widthTiles: 2, heightTiles: 2, islands: [] },
    match: { sessionSeconds: 60 },
    player: {
      ship: {
        maxHealth: 100,
        maxSpeed: -1,
        acceleration: 1,
        drag: 0,
        turnRateDegrees: 1,
        collisionRadius: 1,
      },
      loadout: { front: 'missing', left: 'missing', right: 'missing' },
      spawnTile: { column: 0, row: 0 },
      spawnHeadingDegrees: 0,
    },
    weapons: {},
    enemies: {},
    spawn: {
      intervalSeconds: 1,
      weights: { ghost: 1 },
      openingSequence: ['ghost'],
      minDistanceFromPlayer: 0,
      maxAlive: 1,
    },
  } as unknown as GameplayConfig;

  it('reports every broken reference and invalid number with its path', () => {
    const paths = validateGameplayConfig(broken).map((problem) => problem.path);
    expect(paths).toEqual(
      expect.arrayContaining([
        'player.ship.maxSpeed',
        'player.loadout.front',
        'spawn.weights.ghost',
        'spawn.openingSequence.0',
      ]),
    );
  });

  it('throws a named error for an unknown entry', () => {
    expect(() => getWeapon(broken, 'missing' as WeaponId)).toThrow(UnknownConfigEntryError);
  });
});
