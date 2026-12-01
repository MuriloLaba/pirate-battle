// Covers the stage until the match can start: loading progress, or an error with Retry (UI-04).
import type { SpriteLoadingState } from './use-sprite-loading';

interface MatchLoadingOverlayProps {
  readonly loading: SpriteLoadingState;
  /** Set when the renderer itself could not start; Retry cannot fix that. */
  readonly hostFailed: boolean;
  readonly onRetry: () => void;
}

export function MatchLoadingOverlay({ loading, hostFailed, onRetry }: MatchLoadingOverlayProps) {
  if (hostFailed) {
    return (
      <div className="match-overlay" role="alert">
        <p>This device could not start the game renderer.</p>
      </div>
    );
  }

  if (loading.status === 'failed') {
    return (
      <div className="match-overlay" role="alert">
        <p>The ships could not be loaded. Check your connection and try again.</p>
        <button type="button" className="match-overlay__button" onClick={onRetry}>
          Retry
        </button>
      </div>
    );
  }

  if (loading.status === 'loading') {
    const percent = Math.round(loading.progress * 100);
    return (
      <div className="match-overlay">
        <p id="match-loading-label">Loading the fleet…</p>
        <progress
          className="match-overlay__progress"
          aria-labelledby="match-loading-label"
          max={100}
          value={percent}
        />
        <p aria-hidden="true">{percent}%</p>
      </div>
    );
  }

  return null;
}
