// Query keys of the Captain's Log. Everything starts with `all`, so one invalidation refreshes both
// tabs after a record is saved (DA-06).
import type { LeaderboardQuery } from '../../../contracts/leaderboard';
import type { PageQuery } from '../../../contracts/page';

export const recordsKeys = {
  all: ['records'] as const,
  leaderboard: (query: LeaderboardQuery) => ['records', 'leaderboard', query] as const,
  history: (playerId: string, query: PageQuery) => ['records', 'history', playerId, query] as const,
};
