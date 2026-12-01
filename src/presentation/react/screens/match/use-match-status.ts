// The match status for React: re-renders only when the score, the whole second, the phase or the
// pause changes (application/match/match-status.ts).
import { useSyncExternalStore } from 'react';

import type { MatchSession } from '../../../../application/match/match-session';
import type { MatchStatus } from '../../../../application/match/match-status';

const noSubscription = () => () => undefined;
const noStatus = () => undefined;

export function useMatchStatus(session: MatchSession | undefined): MatchStatus | undefined {
  return useSyncExternalStore(
    session?.status.subscribe ?? noSubscription,
    session?.status.getSnapshot ?? noStatus,
  );
}
