// Turns every sound on or off (GP-30); the M key does the same during play. A pressed toggle, so
// screen readers announce its state. Plain until the atlas UI kit (P4.1).
import { useSoundSettings } from '../hooks/use-sound-settings';

export function SoundToggle({ className }: { readonly className?: string }) {
  const { muted, toggleMuted } = useSoundSettings();
  return (
    <button type="button" className={className} aria-pressed={muted} onClick={toggleMuted}>
      {muted ? 'Sound off' : 'Sound on'}
    </button>
  );
}
