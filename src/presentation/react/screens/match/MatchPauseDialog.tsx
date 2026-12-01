// Shown while the match is paused (GP-26, sample_pause.png). Only the player resumes: the button or
// a pause key (GP-28). The sound toggle lives here too, so touch players can reach it.
import { keyBindings } from '../../../../content/input/key-bindings';
import type { PauseReason } from '../../../../application/pause/pause-reason';
import { SoundToggle } from '../../components/SoundToggle';
import { GameButton } from '../../ui-kit/GameButton';
import { ModalDialog } from '../../ui-kit/ModalDialog';
import { useKeyCommand } from './use-key-command';

const reasonText: Readonly<Record<PauseReason, string>> = {
  manual: 'The battle waits for you.',
  blur: 'Paused because the game lost focus.',
  hidden: 'Paused while the game was out of sight.',
  portrait: 'Turn your device sideways to keep playing.',
};

interface MatchPauseDialogProps {
  readonly reason: PauseReason;
  readonly onResume: () => void;
  readonly onLeave: () => void;
}

export function MatchPauseDialog({ reason, onResume, onLeave }: MatchPauseDialogProps) {
  useKeyCommand(keyBindings.commands.pause, onResume, true);

  return (
    <ModalDialog labelledBy="pause-title" describedBy="pause-reason" className="match-dialog">
      <h2 id="pause-title" className="screen-title">
        Paused
      </h2>
      <p id="pause-reason" className="match-dialog__text">
        {reasonText[reason]}
      </p>
      <div className="match-dialog__actions">
        <GameButton onClick={onResume}>Resume</GameButton>
        <GameButton variant="secondary" clickSound="back" onClick={onLeave}>
          Leave match
        </GameButton>
        <SoundToggle />
      </div>
    </ModalDialog>
  );
}
