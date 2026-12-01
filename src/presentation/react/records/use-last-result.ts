// The last completed match kept on this device (SC-11).
import { useSyncExternalStore } from 'react';

import type { MatchRecord } from '../../../contracts/match-record';
import { useGameServices } from '../services/use-game-services';

export function useLastResult(): MatchRecord | null {
  const { lastResult } = useGameServices();
  return useSyncExternalStore(lastResult.subscribe, lastResult.getSnapshot);
}
