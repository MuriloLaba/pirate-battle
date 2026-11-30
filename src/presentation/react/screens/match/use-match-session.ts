// Creates and runs the match session once the stage and its textures are ready, draws it on the
// stage, and attaches the keyboard only while it runs (UI-08). The session's teardown is registered with the host, so it
// detaches from the ticker before Pixi destroys it, whichever React cleanup runs first.
import { useEffect, useState } from 'react';

import { createActionState } from '../../../../application/input/action-state';
import { createMatchSession, type MatchSession } from '../../../../application/match/match-session';
import type { MatchRuleset } from '../../../../application/match/match-ruleset';
import type { MatchConfig } from '../../../../domain/config/match-config';
import { createDisposer } from '../../../../shared/lifecycle/disposer';
import type { GameHost } from '../../../pixi/stage/game-host';
import { attachMatchView } from '../../../pixi/sync/attach-match-view';
import { createTickerFrameClock } from '../../../pixi/stage/ticker-frame-clock';
import { useGameServices } from '../../services/use-game-services';

export interface UseMatchSessionOptions {
  /** The stage, once ready; no session runs before it. */
  readonly host: GameHost | undefined;
  /** False until every texture is loaded, so combat never starts with a missing one (AR-05). */
  readonly assetsReady: boolean;
  readonly config: MatchConfig;
  readonly ruleset: MatchRuleset;
}

export function useMatchSession({
  host,
  assetsReady,
  config,
  ruleset,
}: UseMatchSessionOptions): MatchSession | undefined {
  const { matchInstrumentation, createSeed, attachKeyboard } = useGameServices();
  const [session, setSession] = useState<MatchSession>();

  useEffect(() => {
    if (!host || !assetsReady) return;
    const actions = createActionState();
    const created = createMatchSession({
      config,
      seed: matchInstrumentation.nextSeed() ?? createSeed(),
      clock:
        matchInstrumentation.createClock(config.simulation.stepSeconds) ??
        createTickerFrameClock(host.app.ticker),
      ruleset,
      readIntents: () => actions.readIntents(),
    });
    // Released newest first: input stops before the session does.
    const disposer = createDisposer();
    disposer.add(() => {
      created.dispose();
    });
    disposer.add(matchInstrumentation.observe(created));
    disposer.add(attachMatchView(host, created));
    disposer.add(
      // The pause command joins with the pause controller (P2.10).
      attachKeyboard({ sink: actions, onCommand: () => undefined }),
    );
    const teardown = () => {
      disposer.dispose();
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
  }, [host, assetsReady, config, ruleset, matchInstrumentation, createSeed, attachKeyboard]);

  return session;
}
