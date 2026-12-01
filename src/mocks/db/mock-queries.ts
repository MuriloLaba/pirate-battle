// The two reads the mock API answers, over one list of records, so the ranking and the history
// always agree (MS-02).
import { historyOrder } from '../../contracts/history';
import {
  rankingOrder,
  sameSetup,
  toLeaderboardEntry,
  type LeaderboardPage,
  type LeaderboardQuery,
} from '../../contracts/leaderboard';
import type { MatchRecord } from '../../contracts/match-record';
import { paginate, type Page, type PageQuery } from '../../contracts/page';

export function leaderboardPage(
  records: readonly MatchRecord[],
  query: LeaderboardQuery,
): LeaderboardPage {
  const ranked = records
    .filter((record) => sameSetup(record, query))
    .sort(rankingOrder)
    .map((record, index) => toLeaderboardEntry(record, index + 1));
  const page = paginate(ranked, query);
  return {
    ...page,
    items: [...page.items],
    setup: {
      sessionSeconds: query.sessionSeconds,
      spawnIntervalSeconds: query.spawnIntervalSeconds,
    },
  };
}

export function historyPage(
  records: readonly MatchRecord[],
  playerId: string,
  query: PageQuery,
): Page<MatchRecord> {
  const mine = records.filter((record) => record.playerId === playerId).sort(historyOrder);
  return paginate(mine, query);
}
