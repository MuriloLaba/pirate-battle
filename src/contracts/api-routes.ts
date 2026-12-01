// The REST routes of the ranking and history API (ARCHITECTURE §8), relative to the API base URL.
// MSW matches the same paths, so a renamed route changes both sides at once.
import { z } from 'zod';

export const apiBasePath = '/api';

export const apiRoutes = {
  /** GET, query: LeaderboardQuery. */
  leaderboard: '/leaderboard',
  /** GET, query: page and pageSize. */
  playerMatches: (playerId: string) => `/players/${encodeURIComponent(playerId)}/matches`,
  /** PUT, body: MatchRecord. Idempotent: the same matchId returns the stored record. */
  match: (matchId: string) => `/matches/${encodeURIComponent(matchId)}`,
} as const;

/** MSW route patterns for the same paths. */
export const apiRoutePatterns = {
  leaderboard: `${apiBasePath}/leaderboard`,
  playerMatches: `${apiBasePath}/players/:playerId/matches`,
  match: `${apiBasePath}/matches/:matchId`,
} as const;

/** The body of every error answer. */
export const apiErrorBodySchema = z.object({
  error: z.object({ code: z.string(), message: z.string() }),
});

export type ApiErrorBody = z.infer<typeof apiErrorBodySchema>;
