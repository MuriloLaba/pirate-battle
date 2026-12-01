// One page of this player's matches (SC-06, DA-05), with the same paging and refresh rules as the
// ranking (use-leaderboard.ts).
import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { useGameServices } from '../services/use-game-services';
import { recordsKeys } from './records-keys';

export function useMatchHistory(playerId: string, page: number, pageSize: number) {
  const { recordsApi } = useGameServices();
  const query = { page, pageSize };
  return useQuery({
    queryKey: recordsKeys.history(playerId, query),
    queryFn: ({ signal }) => recordsApi.getHistory(playerId, query, signal),
    placeholderData: keepPreviousData,
    refetchOnMount: 'always',
  });
}
