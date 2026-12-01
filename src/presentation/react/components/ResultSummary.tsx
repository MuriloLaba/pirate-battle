// The result of a match (SC-04, sample_result.png): the big score, then points, time played, why it
// ended and where its record is. Shown when a match ends and again from the main menu (SC-11).
import type { EndReason } from '../../../domain/match/match-state';
import { RecordStatus } from '../records/RecordStatus';
import { endReasonText } from '../text/end-reason-text';
import { formatClock } from '../text/format-clock';
import './result-summary.css';

export interface ResultSummaryProps {
  /** Id of the element screen readers read as the dialog's description. */
  readonly id: string;
  readonly reason: EndReason;
  readonly score: number;
  /** Active match time, seconds. */
  readonly secondsPlayed: number;
  /** The match's record; none while it is being built. */
  readonly matchId: string | undefined;
}

export function ResultSummary({ id, reason, score, secondsPlayed, matchId }: ResultSummaryProps) {
  return (
    <>
      <p className="result-score" data-testid="final-score" aria-hidden="true">
        {score}
      </p>
      <dl id={id} className="result-summary">
        <div>
          <dt>Points</dt>
          <dd>{score}</dd>
        </div>
        <div>
          <dt>Time played</dt>
          <dd data-testid="time-played">{formatClock(Math.floor(secondsPlayed))}</dd>
        </div>
        <div>
          <dt>Ended by</dt>
          <dd>{endReasonText[reason]}</dd>
        </div>
      </dl>
      <RecordStatus matchId={matchId} />
    </>
  );
}
