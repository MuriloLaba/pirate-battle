// Covers the stage until the match can start: loading progress, or an error with Retry (UI-04,
// AR-05). Leaving is always possible, even while the renderer starts.
import { GameButton } from '../../ui-kit/GameButton';
import { Panel } from '../../ui-kit/Panel';
import type { SpriteLoadingState } from './use-sprite-loading';

interface MatchLoadingOverlayProps {
  readonly loading: SpriteLoadingState;
  /** Set when the renderer itself could not start; Retry cannot fix that. */
  readonly hostFailed: boolean;
  /** True until the match runs: textures may be in while the renderer is still starting. */
  readonly preparing: boolean;
  readonly onRetry: () => void;
  readonly onLeave: () => void;
}

function LeaveButton({ onLeave }: { readonly onLeave: () => void }) {
  return (
    <GameButton variant="secondary" clickSound="back" onClick={onLeave}>
      Leave match
    </GameButton>
  );
}

export function MatchLoadingOverlay({
  loading,
  hostFailed,
  preparing,
  onRetry,
  onLeave,
}: MatchLoadingOverlayProps) {
  if (hostFailed) {
    return (
      <div className="modal-backdrop">
        <Panel className="match-dialog" role="alert">
          <p className="match-dialog__text">This device could not start the game renderer.</p>
          <LeaveButton onLeave={onLeave} />
        </Panel>
      </div>
    );
  }

  if (loading.status === 'failed') {
    return (
      <div className="modal-backdrop">
        <Panel className="match-dialog" role="alert">
          <p className="match-dialog__text">
            The ships could not be loaded. Check your connection and try again.
          </p>
          <div className="match-dialog__actions">
            <GameButton onClick={onRetry}>Retry</GameButton>
            <LeaveButton onLeave={onLeave} />
          </div>
        </Panel>
      </div>
    );
  }

  if (preparing) {
    const percent = loading.status === 'loading' ? Math.round(loading.progress * 100) : 100;
    return (
      <div className="modal-backdrop">
        <Panel className="match-dialog">
          <p id="match-loading-label" className="match-dialog__text">
            Loading the fleet…
          </p>
          <progress
            className="match-dialog__progress"
            aria-labelledby="match-loading-label"
            max={100}
            value={percent}
          />
          <p className="ui-note" aria-hidden="true">
            {percent}%
          </p>
          <LeaveButton onLeave={onLeave} />
        </Panel>
      </div>
    );
  }

  return null;
}
