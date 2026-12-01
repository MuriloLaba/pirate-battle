// Reports the window losing focus and the document becoming hidden (GP-26). Regaining focus is not
// reported: resuming is always the player's choice (GP-28).
import type { FocusLoss } from '../../application/ports/page-focus';

export interface PageFocusWatcherOptions {
  /** Usually `window`; delivers `blur`. */
  readonly window: EventTarget;
  /** Usually `document`; delivers `visibilitychange` and holds `visibilityState`. */
  readonly document: EventTarget & { readonly visibilityState: DocumentVisibilityState };
  readonly onLost: (loss: FocusLoss) => void;
}

export function watchPageFocus({ window, document, onLost }: PageFocusWatcherOptions): () => void {
  const onBlur = () => {
    onLost('blur');
  };
  const onVisibilityChange = () => {
    if (document.visibilityState === 'hidden') onLost('hidden');
  };
  window.addEventListener('blur', onBlur);
  document.addEventListener('visibilitychange', onVisibilityChange);
  return () => {
    window.removeEventListener('blur', onBlur);
    document.removeEventListener('visibilitychange', onVisibilityChange);
  };
}
