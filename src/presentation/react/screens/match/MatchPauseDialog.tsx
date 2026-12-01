// Shown while the match is paused (GP-26). Only the player resumes: the button, or a pause key
// (GP-28). Plain for now; the atlas-styled dialog with a focus trap comes with P4.1, P4.5 and P4.7.
import type { PauseReason } from '../../../../application/pause/pause-reason';
import { keyBindings } from '../../../../content/input/key-bindings';
import { useKeyCommand } from './use-key-command';

const reasonText: Readonly<Record<PauseReason, string>> = {
  manual: 'The battle waits for you.',
  blur: 'Paused because the game lost focus.',
  hidden: 'Paused while the game was out of sight.',
};

interface MatchPauseDialogProps {
  readonly reason: PauseReason;
  readonly onResume: () => void;
  readonly onLeave: () => void;
}

export function MatchPauseDialog({ reason, onResume, onLeave }: MatchPauseDialogProps) {
  useKeyCommand(keyBindings.commands.pause, onResume, true);

  return (
    <div
      className="match-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-title"
      aria-describedby="pause-reason"
    >
      <h2 id="pause-title" className="match-overlay__title">
        Paused
      </h2>
      <p id="pause-reason">{reasonText[reason]}</p>
      <div className="match-overlay__actions">
        {/* The dialog's main action takes focus when it opens. */}
        <button type="button" className="match-overlay__button" onClick={onResume} autoFocus>
          Resume
        </button>
        <button type="button" className="match-overlay__button" onClick={onLeave}>
          Leave match
        </button>
      </div>
    </div>
  );
}
