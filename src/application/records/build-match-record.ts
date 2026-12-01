// The record of a completed match (DA-02): built once, when the match ends, from the frozen config
// it ran with. Duration is active play time from the step clock, so pauses never count.
import type { MatchRecord } from '../../contracts/match-record';
import type { MatchConfig } from '../../domain/config/match-config';
import { remainingSeconds } from '../../domain/match/match-clock';
import type { World } from '../../domain/world/world';
import type { PlayerProfile } from '../player/player-profile';

export class MatchNotEndedError extends Error {
  constructor() {
    super('Only an ended match can be recorded.');
    this.name = 'MatchNotEndedError';
  }
}

export interface BuildMatchRecordOptions {
  readonly world: Readonly<World>;
  readonly config: MatchConfig;
  readonly player: PlayerProfile;
  readonly matchId: string;
  readonly endedAt: Date;
}

export function buildMatchRecord({
  world,
  config,
  player,
  matchId,
  endedAt,
}: BuildMatchRecordOptions): MatchRecord {
  const { endReason, score } = world.match;
  if (world.phase !== 'ended' || endReason === null) throw new MatchNotEndedError();
  const played = config.match.sessionSeconds - remainingSeconds(world, config);
  return {
    matchId,
    playerId: player.id,
    playerName: player.name,
    playedAt: endedAt.toISOString(),
    score,
    durationSeconds: Math.round(played * 100) / 100,
    endReason,
    setup: {
      sessionSeconds: config.match.sessionSeconds,
      spawnIntervalSeconds: config.spawn.intervalSeconds,
    },
  };
}
