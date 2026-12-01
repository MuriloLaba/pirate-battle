// Completed matches the API has not confirmed yet (DA-09), for the Captain's Log notice.
import { useSyncExternalStore } from 'react';

import { useGameServices } from '../services/use-game-services';

export function usePendingRecords(): { readonly count: number; readonly failed: number } {
  const { outbox } = useGameServices();
  const { entries } = useSyncExternalStore(outbox.subscribe, outbox.getSnapshot);
  return {
    count: entries.length,
    failed: entries.filter((entry) => entry.state === 'failed').length,
  };
}
