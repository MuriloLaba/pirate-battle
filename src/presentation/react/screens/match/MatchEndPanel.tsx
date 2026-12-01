// Shown when the match ends (GP-21): why, the final score, and a fresh match or the way out
// (GP-23). Stands in for the result screen of P4.6, which will also record the match.
import { useRef } from 'react';

import type { EndReason } from '../../../../domain/match/match-state';
import { useFocusOnOpen } from '../../hooks/use-focus-on-open';

const endTitle: Readonly<Record<EndReason, string>> = {
  'time-up': "Time's up!",
  destroyed: 'Your ship was sunk',
};

interface MatchEndPanelProps {
  readonly reason: EndReason;
  readonly score: number;
  readonly onPlayAgain: () => void;
  readonly onLeave: () => void;
}

export function MatchEndPanel({ reason, score, onPlayAgain, onLeave }: MatchEndPanelProps) {
  const panel = useRef<HTMLDivElement>(null);
  useFocusOnOpen(panel);
  return (
    <div
      ref={panel}
      tabIndex={-1}
      className="match-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="end-title"
    >
      <h2 id="end-title" className="match-overlay__title">
        {endTitle[reason]}
      </h2>
      <p>
        Ships sunk: <strong data-testid="final-score">{score}</strong>
      </p>
      <div className="match-overlay__actions">
        <button type="button" className="match-overlay__button" onClick={onPlayAgain}>
          Play again
        </button>
        <button type="button" className="match-overlay__button" onClick={onLeave}>
          Leave match
        </button>
      </div>
    </div>
  );
}
