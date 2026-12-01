// The result over the ended arena (GP-21, SC-04, sample_result.png): the summary and its record
// status, then Play Again or Main Menu (GP-23).
import type { EndReason } from '../../../../domain/match/match-state';
import { ResultSummary } from '../../components/ResultSummary';
import { endTitle } from '../../text/end-reason-text';
import { GameButton } from '../../ui-kit/GameButton';
import { ModalDialog } from '../../ui-kit/ModalDialog';

interface MatchEndPanelProps {
  readonly reason: EndReason;
  readonly score: number;
  /** Active match time, seconds. */
  readonly secondsPlayed: number;
  readonly matchId: string | undefined;
  readonly onPlayAgain: () => void;
  readonly onLeave: () => void;
}

export function MatchEndPanel({
  reason,
  score,
  secondsPlayed,
  matchId,
  onPlayAgain,
  onLeave,
}: MatchEndPanelProps) {
  return (
    <ModalDialog labelledBy="end-title" describedBy="end-summary" className="match-dialog">
      <h2 id="end-title" className="screen-title">
        {endTitle[reason]}
      </h2>
      <ResultSummary
        id="end-summary"
        reason={reason}
        score={score}
        secondsPlayed={secondsPlayed}
        matchId={matchId}
      />
      <div className="match-dialog__actions">
        <GameButton onClick={onPlayAgain}>Play Again</GameButton>
        <GameButton clickSound="back" onClick={onLeave}>
          Main Menu
        </GameButton>
      </div>
    </ModalDialog>
  );
}
