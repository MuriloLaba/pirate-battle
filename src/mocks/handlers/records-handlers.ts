// The ranking and history API (ARCHITECTURE §8) on the mock database. Requests are checked against
// the same contracts the client uses (MS-01); a bad request answers 400.
import { delay, http, HttpResponse, type RequestHandler } from 'msw';

import { apiRoutePatterns } from '../../contracts/api-routes';
import { historyQuerySchema } from '../../contracts/history';
import { leaderboardQuerySchema } from '../../contracts/leaderboard';
import { matchRecordSchema, type RecordMatchResponse } from '../../contracts/match-record';
import { historyPage, leaderboardPage } from '../db/mock-queries';
import { applyScenario, errorResponse } from '../network/apply-scenario';
import type { MockNetwork } from '../network/mock-network';

function queryOf(request: Request): Record<string, string> {
  return Object.fromEntries(new URL(request.url).searchParams);
}

function pageOf(query: Record<string, string>): number | null {
  const page = Number(query['page']);
  return Number.isInteger(page) ? page : null;
}

const badRequest = (message: string) => errorResponse(400, 'bad-request', message);

export function createRecordsHandlers(network: MockNetwork): RequestHandler[] {
  return [
    http.get(apiRoutePatterns.leaderboard, async ({ request }) => {
      const raw = queryOf(request);
      const failure = await applyScenario(network, 'leaderboard', pageOf(raw));
      if (failure) return failure;
      const query = leaderboardQuerySchema.safeParse(raw);
      if (!query.success) return badRequest('Invalid ranking query.');
      return HttpResponse.json(leaderboardPage(network.allRecords(), query.data));
    }),

    http.get(apiRoutePatterns.playerMatches, async ({ request, params }) => {
      const raw = queryOf(request);
      const failure = await applyScenario(network, 'player-matches', pageOf(raw));
      if (failure) return failure;
      const query = historyQuerySchema.safeParse(raw);
      const playerId = params['playerId'];
      if (!query.success || typeof playerId !== 'string') {
        return badRequest('Invalid history query.');
      }
      return HttpResponse.json(historyPage(network.allRecords(), playerId, query.data));
    }),

    http.put(apiRoutePatterns.match, async ({ request, params }) => {
      const failure = await applyScenario(network, 'record-match', null);
      if (failure) return failure;
      const record = matchRecordSchema.safeParse(await request.json());
      if (!record.success || record.data.matchId !== params['matchId']) {
        return badRequest('Invalid match record.');
      }
      if (network.isClosed()) return HttpResponse.error();
      const result: RecordMatchResponse = network.db.upsert(record.data);
      // MS-07: the match is stored, but this first answer never arrives; the resend finds it.
      if (network.scenario().hangAfterFirstWrite && network.firstWriteOf(record.data.matchId)) {
        await delay('infinite');
      }
      return HttpResponse.json(result, { status: result.created ? 201 : 200 });
    }),
  ];
}
