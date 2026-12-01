// Turns every sound on or off (GP-30); the M key does the same during play. A pressed toggle, so
// screen readers announce its state.
import { useSoundSettings } from '../hooks/use-sound-settings';
import { GameButton } from '../ui-kit/GameButton';

export function SoundToggle({ className }: { readonly className?: string }) {
  const { muted, toggleMuted } = useSoundSettings();
  return (
    <GameButton
      variant="secondary"
      className={className}
      aria-pressed={muted}
      onClick={toggleMuted}
    >
      {muted ? 'Sound off' : 'Sound on'}
    </GameButton>
  );
}
