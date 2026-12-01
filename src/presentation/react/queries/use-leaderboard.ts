// One page of the ranking for a setup (SC-05, DA-05). Every page has its own key, so an answer for
// an older page never replaces the page on screen (DA-07); the previous page stays visible while
// the next loads, and showing the tab again refetches it (DA-06).
import { keepPreviousData, useQuery } from '@tanstack/react-query';

import type { MatchSetup } from '../../../contracts/match-record';
import { useGameServices } from '../services/use-game-services';
import { recordsKeys } from './records-keys';

export function useLeaderboard(setup: MatchSetup, page: number, pageSize: number) {
  const { recordsApi } = useGameServices();
  const query = { ...setup, page, pageSize };
  return useQuery({
    queryKey: recordsKeys.leaderboard(query),
    queryFn: ({ signal }) => recordsApi.getLeaderboard(query, signal),
    placeholderData: keepPreviousData,
    refetchOnMount: 'always',
  });
}
