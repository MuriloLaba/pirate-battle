// Loads the match's sprite bundles with progress and a retry (AR-05, UI-04). Pixi keeps loaded
// textures, so a second match, or a retry after a failure, fetches only what is still missing.
import { useCallback, useEffect, useState } from 'react';

import { loadSpriteBundles, matchSpriteBundleIds } from '../../../pixi/assets/sprite-loader';

export type SpriteLoadingState =
  | { readonly status: 'loading'; readonly progress: number }
  | { readonly status: 'failed'; readonly error: unknown }
  | { readonly status: 'ready' };

export interface SpriteLoading {
  readonly state: SpriteLoadingState;
  /** Loads again after a failure. */
  readonly retry: () => void;
}

export function useSpriteLoading(): SpriteLoading {
  const [state, setState] = useState<SpriteLoadingState>({ status: 'loading', progress: 0 });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // Pixi cannot abort a load; a screen that left just stops listening.
    let listening = true;
    loadSpriteBundles({
      bundleIds: matchSpriteBundleIds,
      devicePixelRatio: window.devicePixelRatio,
      onProgress(progress) {
        if (listening) setState({ status: 'loading', progress });
      },
    }).then(
      () => {
        if (listening) setState({ status: 'ready' });
      },
      (error: unknown) => {
        if (listening) setState({ status: 'failed', error });
      },
    );
    return () => {
      listening = false;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setState({ status: 'loading', progress: 0 });
    setAttempt((value) => value + 1);
  }, []);

  return { state, retry };
}
