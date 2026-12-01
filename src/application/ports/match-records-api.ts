// The ranking and history API as the app sees it (DA-01). Axios implements it in
// infrastructure/api; screens reach it through TanStack Query, never directly (D22).
import type { HistoryPage } from '../../contracts/history';
import type { LeaderboardPage, LeaderboardQuery } from '../../contracts/leaderboard';
import type { MatchRecord, RecordMatchResponse } from '../../contracts/match-record';
import type { PageQuery } from '../../contracts/page';

export interface MatchRecordsApi {
  getLeaderboard(query: LeaderboardQuery, signal?: AbortSignal): Promise<LeaderboardPage>;
  getHistory(playerId: string, query: PageQuery, signal?: AbortSignal): Promise<HistoryPage>;
  /** Idempotent: sending the same match again returns the stored record (DA-08). */
  recordMatch(record: MatchRecord): Promise<RecordMatchResponse>;
}

/** Why a call failed, in the terms the screens and the retry policy need. */
export type ApiFailureKind = 'timeout' | 'offline' | 'server' | 'client' | 'invalid-response';

export class ApiFailure extends Error {
  constructor(
    readonly kind: ApiFailureKind,
    readonly status?: number,
  ) {
    super(`Ranking and history API failed: ${kind}${status ? ` (${String(status)})` : ''}`);
    this.name = 'ApiFailure';
  }
}

/** Worth trying again: the network or the server, never a request the server rejected. */
export function isRetryable(error: unknown): boolean {
  if (!(error instanceof ApiFailure)) return false;
  return error.kind === 'timeout' || error.kind === 'offline' || error.kind === 'server';
}
