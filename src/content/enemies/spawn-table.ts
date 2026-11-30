// How enemies arrive (GP-10 to GP-12). Reasoning: docs/planning/GDD.md §8.
import type { SpawnConfig } from '../../domain/config/gameplay-config';
import { enemyTypeIds } from './enemy-types';

export const spawnTable: SpawnConfig = {
  intervalSeconds: 3,
  weights: {
    [enemyTypeIds.chaser]: 60,
    [enemyTypeIds.shooter]: 40,
  },
  openingSequence: [enemyTypeIds.chaser, enemyTypeIds.shooter],
  minDistanceFromPlayer: 450,
  maxAlive: 14,
};
