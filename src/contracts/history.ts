// One player's matches, newest first (DA-01, SC-06).
import { matchRecordSchema, type MatchRecord } from './match-record';
import { pageQuerySchema, pageSchema } from './page';

export const historyQuerySchema = pageQuerySchema;

export const historyPageSchema = pageSchema(matchRecordSchema);

export type HistoryPage = ReturnType<typeof historyPageSchema.parse>;

/** Newest first; the match id breaks ties so the order never changes between reads. */
export function historyOrder(a: MatchRecord, b: MatchRecord): number {
  return b.playedAt.localeCompare(a.playedAt) || a.matchId.localeCompare(b.matchId);
}
