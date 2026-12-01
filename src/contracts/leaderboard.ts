// The ranking (DA-01, DA-03): matches played with one setup, best first. Ties keep a fixed order
// (rankingOrder), so the same data always ranks the same way.
import { z } from 'zod';

import { matchRecordSchema, matchSetupSchema, type MatchRecord } from './match-record';
import { pageQuerySchema, pageSchema } from './page';

export const leaderboardQuerySchema = pageQuerySchema.extend({
  sessionSeconds: z.coerce.number().positive(),
  spawnIntervalSeconds: z.coerce.number().positive(),
});

export type LeaderboardQuery = z.infer<typeof leaderboardQuerySchema>;

export const leaderboardEntrySchema = matchRecordSchema
  .pick({
    matchId: true,
    playerId: true,
    playerName: true,
    playedAt: true,
    score: true,
    durationSeconds: true,
    endReason: true,
  })
  .extend({ rank: z.number().int().min(1) });

export type LeaderboardEntry = z.infer<typeof leaderboardEntrySchema>;

/** A record as the ranking lists it: without its setup, which the whole page shares. */
export function toLeaderboardEntry(record: MatchRecord, rank: number): LeaderboardEntry {
  return {
    matchId: record.matchId,
    playerId: record.playerId,
    playerName: record.playerName,
    playedAt: record.playedAt,
    score: record.score,
    durationSeconds: record.durationSeconds,
    endReason: record.endReason,
    rank,
  };
}

export const leaderboardPageSchema = pageSchema(leaderboardEntrySchema).extend({
  setup: matchSetupSchema,
});

export type LeaderboardPage = z.infer<typeof leaderboardPageSchema>;

/**
 * Best first: higher score, then the earlier match (it got there first), then the match id, so
 * two records never tie (DA-03).
 */
export function rankingOrder(a: MatchRecord, b: MatchRecord): number {
  return (
    b.score - a.score || a.playedAt.localeCompare(b.playedAt) || a.matchId.localeCompare(b.matchId)
  );
}

/** Same setup means the same match length and spawn interval. */
export function sameSetup(record: MatchRecord, query: LeaderboardQuery): boolean {
  return (
    record.setup.sessionSeconds === query.sessionSeconds &&
    record.setup.spawnIntervalSeconds === query.spawnIntervalSeconds
  );
}
