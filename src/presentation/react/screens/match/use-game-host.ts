// Mounts one GameHost into a container element. Strict Mode's mount, unmount, mount leaves exactly
// one canvas and one ticker, because a host released before it finished initialising is destroyed
// the moment it does (ARCHITECTURE §3, AR-08).
import { useEffect, useState, type RefObject } from 'react';

import { createGameHost, type GameHost, type GameHostOptions } from '../../../pixi/stage/game-host';
import { acquireAsyncResource } from '../../../../shared/lifecycle/async-resource';

export type GameHostState =
  | { readonly status: 'starting' }
  | { readonly status: 'ready'; readonly host: GameHost }
  | { readonly status: 'failed'; readonly error: unknown };

export function useGameHost(
  containerRef: RefObject<HTMLElement | null>,
  options: GameHostOptions,
): GameHostState {
  const [state, setState] = useState<GameHostState>({ status: 'starting' });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const handle = acquireAsyncResource(
      () => createGameHost(container, options),
      (host) => {
        host.destroy();
      },
    );
    handle.ready.then(
      (host) => {
        if (host) setState({ status: 'ready', host });
      },
      (error: unknown) => {
        setState({ status: 'failed', error });
      },
    );
    return () => {
      handle.release();
    };
    // The host lives as long as the screen: options are read once, at mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef]);

  return state;
}
