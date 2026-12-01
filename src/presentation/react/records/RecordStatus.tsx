// The record status under a result (SC-04, DA-09): it is announced as it changes, and a failed
// send offers Retry; the outbox keeps the record either way, so a new match can start (DA-10).
import { useGameServices } from '../services/use-game-services';
import { GameButton } from '../ui-kit/GameButton';
import { useRecordState } from './use-record-state';

const statusText = {
  pending: 'Recording in the Captain’s Log…',
  sending: 'Recording in the Captain’s Log…',
  saved: 'Recorded in the Captain’s Log.',
  failed: 'Not recorded yet: the Captain’s Log could not be reached. Your result is kept.',
} as const;

export function RecordStatus({ matchId }: { readonly matchId: string | undefined }) {
  const { outbox } = useGameServices();
  const state = useRecordState(matchId);
  return (
    <div className="record-status" data-record-state={state ?? 'none'}>
      <p role="status" className="ui-note" data-testid="record-status">
        {state ? statusText[state] : ''}
      </p>
      {state === 'failed' && (
        <GameButton
          variant="secondary"
          onClick={() => {
            outbox.retryFailed();
          }}
        >
          Retry
        </GameButton>
      )}
    </div>
  );
}
