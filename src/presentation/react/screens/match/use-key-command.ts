// Runs `onCommand` when one of `codes` is pressed, while `active`. Used by the match's dialogs for
// the same keys the game binds (the pause keys resume), without the game's keyboard attached.
import { useEffect } from 'react';

export function useKeyCommand(
  codes: readonly string[],
  onCommand: () => void,
  active: boolean,
): void {
  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      if (!codes.includes(event.code)) return;
      event.preventDefault();
      onCommand();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [codes, onCommand, active]);
}
