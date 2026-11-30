// Draws one match on the host's stage: the static arena, then every entity, synced on each frame
// between the simulation step and Pixi's render. The returned cleanup removes all of it; the caller
// registers it with the host so it runs before Pixi destroys the stage (AR-07).
import { UPDATE_PRIORITY } from 'pixi.js';

import type { MatchSession } from '../../../application/match/match-session';
import type { Cleanup } from '../../../shared/lifecycle/disposer';
import { createArenaView } from '../arena/arena-view';
import type { GameHost } from '../stage/game-host';
import { entityViewFactories } from './entity-view-factories';
import { createViewSync } from './view-sync';

/**
 * After the frame clock (normal priority, which steps the simulation) and before Pixi's render
 * (low priority), whatever order they were added in.
 */
const VIEW_SYNC_PRIORITY = UPDATE_PRIORITY.LOW + 1;

export function attachMatchView(host: GameHost, session: MatchSession): Cleanup {
  const arena = createArenaView(session.config.arena, host.layers);
  const views = createViewSync(session.world, host.layers, entityViewFactories);
  const onFrame = () => {
    views.sync();
  };
  views.sync();
  host.app.ticker.add(onFrame, undefined, VIEW_SYNC_PRIORITY);
  return () => {
    host.app.ticker.remove(onFrame);
    views.destroy();
    arena.destroy();
  };
}
