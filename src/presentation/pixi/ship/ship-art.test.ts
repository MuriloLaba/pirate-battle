import { describe, expect, it } from 'vitest';

import { enemyTypeIds } from '../../../content/enemies/enemy-types';
import { defaultGameplayConfig } from '../../../content/gameplay/default-gameplay-config';
import { enemyHealthBar, playerHealthBar } from '../../../content/overlay/health-bars';
import { shipSheet } from '../../../content/ships/ship-looks';
import type { EnemyTypeId } from '../../../domain/config/gameplay-config';
import { damageStage, healthFraction } from '../../../domain/health/damage-stage';
import { listAlias, seriesAlias } from '../assets/resolve-sprite-bundle';
import { shipSprites } from '../../../content/assets/sprite-bundles';
import { healthBarFillSprite } from '../overlay/health-bar-fill';
import { MissingShipLookError, shipLookOf, shipSpriteNumber } from './ship-look';

describe('ship art (D13, GP-29)', () => {
  it('maps colour and damage stage to the ship sheet', () => {
    expect(shipSpriteNumber(0, 0)).toBe(1);
    expect(shipSpriteNumber(2, 1)).toBe(9);
    expect(shipSpriteNumber(1, 3)).toBe(20);
    expect(seriesAlias(shipSprites, shipSpriteNumber(5, 3))).toBe('ships/ship_24');
  });

  it('gives the player white sails, Chasers red and Shooters black (GDD §10)', () => {
    expect(shipLookOf({ kind: 'player' }).sailColour).toBe(0);
    expect(shipLookOf({ kind: 'enemy', enemyType: enemyTypeIds.chaser }).sailColour).toBe(2);
    expect(shipLookOf({ kind: 'enemy', enemyType: enemyTypeIds.shooter }).sailColour).toBe(1);
  });

  it('has a look for every enemy type and refuses unknown ones', () => {
    for (const enemyType of Object.keys(defaultGameplayConfig.enemies) as EnemyTypeId[]) {
      expect(() => shipLookOf({ kind: 'enemy', enemyType })).not.toThrow();
    }
    expect(() => shipLookOf({ kind: 'enemy', enemyType: 'kraken' as EnemyTypeId })).toThrow(
      MissingShipLookError,
    );
  });
});

describe('damage stage (GDD §10)', () => {
  const stage = (current: number) =>
    damageStage(healthFraction(current, 100), shipSheet.stageThresholds);

  it('goes intact, damaged, heavily damaged, wreck as health drops', () => {
    expect([100, 67, 66, 34, 33, 1, 0].map(stage)).toEqual([0, 0, 1, 1, 2, 2, 3]);
  });

  it('clamps health outside 0 to max', () => {
    expect(healthFraction(-5, 100)).toBe(0);
    expect(healthFraction(150, 100)).toBe(1);
    expect(healthFraction(5, 0)).toBe(0);
  });
});

describe('health bars (GP-24)', () => {
  it('turns the player bar from green to amber to red', () => {
    expect(
      [1, 0.51, 0.5, 0.26, 0.25, 0].map((f) => healthBarFillSprite(playerHealthBar, f)),
    ).toEqual([
      'health_fill_green',
      'health_fill_green',
      'health_fill_amber',
      'health_fill_amber',
      'health_fill_red',
      'health_fill_red',
    ]);
  });

  it('only names sprites of the overlay list', () => {
    for (const look of [playerHealthBar, enemyHealthBar]) {
      expect(() => listAlias(look.sprites, look.frame)).not.toThrow();
      for (const fill of look.fills)
        expect(() => listAlias(look.sprites, fill.sprite)).not.toThrow();
    }
  });
});
