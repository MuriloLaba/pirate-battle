// The ranking and history API over the shared Axios instance (ST-05, DA-01). Every answer is
// checked against the contract before the app sees it; every failure becomes an ApiFailure.
import type { AxiosInstance } from 'axios';

import type { MatchRecordsApi } from '../../application/ports/match-records-api';
import { apiRoutes } from '../../contracts/api-routes';
import { historyPageSchema } from '../../contracts/history';
import { leaderboardPageSchema } from '../../contracts/leaderboard';
import { recordMatchResponseSchema } from '../../contracts/match-record';
import { toApiFailure } from './api-failure';

async function call<Result>(request: () => Promise<Result>): Promise<Result> {
  try {
    return await request();
  } catch (error) {
    throw toApiFailure(error);
  }
}

export function createMatchRecordsApi(http: AxiosInstance): MatchRecordsApi {
  return {
    getLeaderboard: (query, signal) =>
      call(async () => {
        const response = await http.get<unknown>(apiRoutes.leaderboard, {
          params: query,
          ...(signal && { signal }),
        });
        return leaderboardPageSchema.parse(response.data);
      }),
    getHistory: (playerId, query, signal) =>
      call(async () => {
        const response = await http.get<unknown>(apiRoutes.playerMatches(playerId), {
          params: query,
          ...(signal && { signal }),
        });
        return historyPageSchema.parse(response.data);
      }),
    recordMatch: (record) =>
      call(async () => {
        const response = await http.put<unknown>(apiRoutes.match(record.matchId), record);
        return recordMatchResponseSchema.parse(response.data);
      }),
  };
}
