// Creates and runs one match once the stage and its textures are ready, draws it on the stage and
// pauses it when the page loses focus (GP-26). A new `attempt` number creates a fresh match (GP-23).
// The match's teardown is registered with the host, so it detaches from the ticker before Pixi
// destroys it, whichever React cleanup runs first; a match that ends earlier unregisters it, so
// restarts never pile up old worlds in the host.
import { useEffect, useState } from 'react';

import { attachMatchAudio } from '../../../../application/audio/match-audio';
import { createActionState, type ActionState } from '../../../../application/input/action-state';
import { createMatchSession, type MatchSession } from '../../../../application/match/match-session';
import type { MatchRuleset } from '../../../../application/match/match-ruleset';
import {
  createPauseController,
  type PauseController,
} from '../../../../application/pause/pause-controller';
import type { MatchConfig } from '../../../../domain/config/match-config';
import { createDisposer } from '../../../../shared/lifecycle/disposer';
import type { GameHost } from '../../../pixi/stage/game-host';
import { drawOnDemand } from '../../../pixi/stage/draw-on-demand-clock';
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
  /** Changing it ends the current match and starts a fresh one. */
  readonly attempt: number;
}

/** A running match and what the screen drives it with. */
export interface MatchRun {
  readonly session: MatchSession;
  readonly pause: PauseController;
  /** Where input devices send the player's actions. */
  readonly actions: ActionState;
}

export function useMatchSession({
  host,
  assetsReady,
  config,
  ruleset,
  attempt,
}: UseMatchSessionOptions): MatchRun | undefined {
  const { matchInstrumentation, createSeed, attachPageFocus, soundPlayer } = useGameServices();
  const [run, setRun] = useState<MatchRun>();

  useEffect(() => {
    if (!host || !assetsReady) return;
    const actions = createActionState();
    // A test clock steps the match; the stage then draws only when it moves (D45).
    const testClock = matchInstrumentation.createClock(config.simulation.stepSeconds);
    const session = createMatchSession({
      config,
      seed: matchInstrumentation.nextSeed() ?? createSeed(),
      clock: testClock
        ? drawOnDemand(testClock, () => {
            host.requestFrame();
          })
        : createTickerFrameClock(host.app.ticker),
      ruleset,
      readIntents: () => actions.readIntents(),
    });
    const pause = createPauseController({
      session,
      clearInput: () => {
        actions.releaseAll();
      },
    });
    // Released newest first: focus watching stops before the session does.
    const disposer = createDisposer();
    disposer.add(() => {
      session.dispose();
    });
    disposer.add(matchInstrumentation.observe(session));
    disposer.add(attachMatchView(host, session));
    disposer.add(attachMatchAudio(session, soundPlayer));
    disposer.add(
      attachPageFocus((loss) => {
        pause.pause(loss);
      }),
    );
    const teardown = () => {
      disposer.dispose();
    };
    const unregister = host.onDestroy(teardown);
    if (testClock) host.requestFrame();
    else host.startRendering();
    session.start();
    // Publishing the running match is the effect's output, not a render-driven update.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRun({ session, pause, actions });
    return () => {
      unregister();
      teardown();
      setRun(undefined);
    };
  }, [
    host,
    assetsReady,
    config,
    ruleset,
    attempt,
    matchInstrumentation,
    createSeed,
    attachPageFocus,
    soundPlayer,
  ]);

  return run;
}
