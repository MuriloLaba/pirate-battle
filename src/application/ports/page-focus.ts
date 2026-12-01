// Tells the match when the player can no longer see or control it: the window lost focus or the tab
// was hidden (GP-26). The watcher lives in infrastructure/input; app/ injects it (D22).
import type { Cleanup } from '../../shared/lifecycle/disposer';

export type FocusLoss = 'blur' | 'hidden';

/** Starts watching; the cleanup stops it. */
export type AttachPageFocus = (onLost: (loss: FocusLoss) => void) => Cleanup;
