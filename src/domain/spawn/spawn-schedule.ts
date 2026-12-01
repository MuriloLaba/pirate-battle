// Which enemy type comes next (GP-10): the opening sequence first, so every type appears early in
// a match, then a weighted draw from the spawn table.
import type { EnemyTypeId, SpawnConfig } from '../config/gameplay-config';
import { pickWeighted, type RandomSource } from '../../shared/random/random-source';

export function nextEnemyType(
  spawnedSoFar: number,
  spawn: SpawnConfig,
  random: RandomSource,
): EnemyTypeId | undefined {
  const opening = spawn.openingSequence[spawnedSoFar];
  if (opening !== undefined) return opening;
  const types = Object.keys(spawn.weights) as EnemyTypeId[];
  return pickWeighted(random, types, (type) => spawn.weights[type] ?? 0);
}
