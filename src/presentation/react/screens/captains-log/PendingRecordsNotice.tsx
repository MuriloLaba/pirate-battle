// Matches finished on this device that the Captain's Log has not confirmed yet (DA-09): they are
// kept, sent again on their own, and Retry sends the failed ones now.
import { usePendingRecords } from '../../records/use-pending-records';
import { useGameServices } from '../../services/use-game-services';
import { GameButton } from '../../ui-kit/GameButton';

export function PendingRecordsNotice() {
  const { outbox } = useGameServices();
  const { count, failed } = usePendingRecords();
  if (count === 0) return null;
  const matches = count === 1 ? '1 match' : `${String(count)} matches`;
  return (
    <div className="log-pending" data-testid="pending-records">
      <p className="ui-note" role="status">
        {failed > 0
          ? `${matches} not recorded yet. They are kept on this device.`
          : `Recording ${matches}…`}
      </p>
      {failed > 0 && (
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
