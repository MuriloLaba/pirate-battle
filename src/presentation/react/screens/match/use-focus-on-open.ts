// Moves focus to a dialog's container when it opens, not to a button: a key still held from play
// (Space auto-repeating) must not activate "Play again" or "Resume" by itself. The container needs
// tabIndex -1. The focus trap comes with P4.7.
import { useEffect, type RefObject } from 'react';

export function useFocusOnOpen(container: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    container.current?.focus();
  }, [container]);
}
