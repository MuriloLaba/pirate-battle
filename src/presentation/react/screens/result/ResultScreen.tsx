// The last result, opened from the main menu (SC-04, SC-11): the same summary the match showed,
// read from this device, so it is still there after a reload.
import { useRef } from 'react';

import { ResultSummary } from '../../components/ResultSummary';
import { useFocusOnOpen } from '../../hooks/use-focus-on-open';
import { useLastResult } from '../../records/use-last-result';
import { endTitle } from '../../text/end-reason-text';
import { GameButton } from '../../ui-kit/GameButton';
import { Panel } from '../../ui-kit/Panel';
import { SceneBackdrop } from '../../ui-kit/SceneBackdrop';
import './result-screen.css';

export interface ResultScreenProps {
  readonly onPlayAgain: () => void;
  readonly onBack: () => void;
}

const playedAtFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' });

export function ResultScreen({ onPlayAgain, onBack }: ResultScreenProps) {
  const result = useLastResult();
  const mainRef = useRef<HTMLElement>(null);
  useFocusOnOpen(mainRef);

  return (
    <main ref={mainRef} tabIndex={-1} className="result-screen" aria-labelledby="result-title">
      <SceneBackdrop>
        <Panel className="result-panel">
          <h1 id="result-title" className="screen-title">
            {result ? endTitle[result.endReason] : 'No result yet'}
          </h1>
          {result ? (
            <>
              <p className="ui-note">
                Last match, {playedAtFormat.format(new Date(result.playedAt))}
              </p>
              <ResultSummary
                id="result-summary"
                reason={result.endReason}
                score={result.score}
                secondsPlayed={result.durationSeconds}
                matchId={result.matchId}
              />
            </>
          ) : (
            <p className="ui-note">Finish a match and its result shows here.</p>
          )}
          <div className="result-panel__actions">
            <GameButton onClick={onPlayAgain}>Play Again</GameButton>
            <GameButton clickSound="back" onClick={onBack}>
              Main Menu
            </GameButton>
          </div>
        </Panel>
      </SceneBackdrop>
    </main>
  );
}
