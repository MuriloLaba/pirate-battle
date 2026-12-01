// Score and remaining time over the stage (GP-25). Plain for now; the atlas-styled HUD with the
// throttled live region comes with P4.5 and P4.7.
import type { MatchStatus } from '../../../../application/match/match-status';
import { formatClock } from './format-clock';

export function MatchHud({ status }: { readonly status: MatchStatus }) {
  return (
    <dl className="match-hud" aria-label="Match status">
      <div className="match-hud__item">
        <dt>Score</dt>
        <dd data-testid="hud-score">{status.score}</dd>
      </div>
      <div className="match-hud__item">
        <dt>Time</dt>
        <dd data-testid="hud-time">{formatClock(status.secondsLeft)}</dd>
      </div>
    </dl>
  );
}
