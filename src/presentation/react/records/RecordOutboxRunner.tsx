// Sends the outbox (DA-08 to DA-10): every pending record goes out through one TanStack mutation.
// Its hook-level callbacks run for every send, even several at once: a confirmed record leaves the
// outbox and refreshes both tabs (DA-06); a failed one waits for Retry or the connection to return.
// Mounted once at the app root, so sending never depends on the screen on show.
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useSyncExternalStore } from 'react';

import { ApiFailure } from '../../../application/ports/match-records-api';
import type { MatchRecord } from '../../../contracts/match-record';
import { recordsKeys } from '../queries/records-keys';
import { useGameServices } from '../services/use-game-services';

export function RecordOutboxRunner() {
  const { outbox, recordsApi } = useGameServices();
  const queryClient = useQueryClient();
  const snapshot = useSyncExternalStore(outbox.subscribe, outbox.getSnapshot);
  const { mutate } = useMutation({
    mutationFn: (record: MatchRecord) => recordsApi.recordMatch(record),
    onSuccess: (_response, record) => {
      outbox.markSaved(record.matchId);
      void queryClient.invalidateQueries({ queryKey: recordsKeys.all });
    },
    onError: (error, record) => {
      outbox.markFailed(record.matchId, error instanceof ApiFailure ? error.kind : 'offline');
    },
  });

  useEffect(() => {
    for (const record of outbox.toSend()) {
      outbox.markSending(record.matchId);
      mutate(record);
    }
  }, [snapshot, outbox, mutate]);

  useEffect(() => {
    const retry = () => {
      outbox.retryFailed();
    };
    window.addEventListener('online', retry);
    return () => {
      window.removeEventListener('online', retry);
    };
  }, [outbox]);

  return null;
}
