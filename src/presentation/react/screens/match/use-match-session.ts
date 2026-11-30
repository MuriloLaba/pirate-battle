// Creates and runs the match session once the stage and its textures are ready. The session's
// teardown is registered with the host, so it detaches from the ticker before Pixi destroys it,
// whichever React cleanup runs first.
import { useEffect, useState } from 'react';

import { createMatchSession, type MatchSession } from '../../../../application/match/match-session';
import type { MatchConfig } from '../../../../domain/config/match-config';
import { IDLE_INTENTS } from '../../../../domain/control/player-intents';
import type { System } from '../../../../domain/world/system';
import type { GameHost } from '../../../pixi/stage/game-host';
import { createTickerFrameClock } from '../../../pixi/stage/ticker-frame-clock';
import { useGameServices } from '../../services/use-game-services';

export interface UseMatchSessionOptions {
  /** The stage, once ready; no session runs before it. */
  readonly host: GameHost | undefined;
  /** False until every texture is loaded, so combat never starts with a missing one (AR-05). */
  readonly assetsReady: boolean;
  readonly config: MatchConfig;
  readonly systems: readonly System[];
}

export function useMatchSession({
  host,
  assetsReady,
  config,
  systems,
}: UseMatchSessionOptions): MatchSession | undefined {
  const { matchInstrumentation, createSeed } = useGameServices();
  const [session, setSession] = useState<MatchSession>();

  useEffect(() => {
    if (!host || !assetsReady) return;
    const created = createMatchSession({
      config,
      seed: matchInstrumentation.nextSeed() ?? createSeed(),
      clock:
        matchInstrumentation.createClock(config.simulation.stepSeconds) ??
        createTickerFrameClock(host.app.ticker),
      systems,
      // Player input joins with the first system that reads it (P2.2).
      readIntents: () => IDLE_INTENTS,
    });
    const stopObserving = matchInstrumentation.observe(created);
    const teardown = () => {
      stopObserving();
      created.dispose();
    };
    host.onDestroy(teardown);
    host.startRendering();
    created.start();
    // Publishing the running session is the effect's output, not a render-driven update.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSession(created);
    return () => {
      teardown();
      setSession(undefined);
    };
  }, [host, assetsReady, config, systems, matchInstrumentation, createSeed]);

  return session;
}
