// Where one match's record is (SC-04): waiting, being sent, failed or saved. A match that is no
// longer in the outbox was saved on an earlier visit.
import { useSyncExternalStore } from 'react';

import type { RecordState } from '../../../application/records/record-outbox';
import { useGameServices } from '../services/use-game-services';

export function useRecordState(matchId: string | undefined): RecordState | undefined {
  const { outbox } = useGameServices();
  return useSyncExternalStore(outbox.subscribe, () =>
    matchId === undefined ? undefined : (outbox.stateOf(matchId) ?? 'saved'),
  );
}
