// The result over the ended arena (GP-21, SC-04, sample_result.png): why the match ended, the
// points, the time played, and Play Again or Main Menu (GP-23).
import type { EndReason } from '../../../../domain/match/match-state';
import { GameButton } from '../../ui-kit/GameButton';
import { endReasonText, endTitle } from '../../text/end-reason-text';
import { ModalDialog } from '../../ui-kit/ModalDialog';
import { formatClock } from './format-clock';

interface MatchEndPanelProps {
  readonly reason: EndReason;
  readonly score: number;
  /** Active match time, whole seconds. */
  readonly secondsPlayed: number;
  readonly onPlayAgain: () => void;
  readonly onLeave: () => void;
}

export function MatchEndPanel({
  reason,
  score,
  secondsPlayed,
  onPlayAgain,
  onLeave,
}: MatchEndPanelProps) {
  return (
    <ModalDialog labelledBy="end-title" describedBy="end-summary" className="match-dialog">
      <h2 id="end-title" className="screen-title">
        {endTitle[reason]}
      </h2>
      <p className="result-score" data-testid="final-score" aria-hidden="true">
        {score}
      </p>
      <dl id="end-summary" className="result-summary">
        <div>
          <dt>Points</dt>
          <dd>{score}</dd>
        </div>
        <div>
          <dt>Time played</dt>
          <dd data-testid="time-played">{formatClock(secondsPlayed)}</dd>
        </div>
        <div>
          <dt>Ended by</dt>
          <dd>{endReasonText[reason]}</dd>
        </div>
      </dl>
      <div className="match-dialog__actions">
        <GameButton onClick={onPlayAgain}>Play Again</GameButton>
        <GameButton clickSound="back" onClick={onLeave}>
          Main Menu
        </GameButton>
      </div>
    </ModalDialog>
  );
}
