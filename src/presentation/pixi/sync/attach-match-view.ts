// Draws one match on the host's stage: the static arena, every entity synced on each frame between
// the simulation step and Pixi's render, and the effects the match's events start (P3.4). The
// returned cleanup removes all of it; the caller registers it with the host so it runs before Pixi
// destroys the stage (AR-07).
import { UPDATE_PRIORITY } from 'pixi.js';

import type { MatchSession } from '../../../application/match/match-session';
import { effectLooks, feedbackLimits } from '../../../content/effects/effect-looks';
import type { Cleanup } from '../../../shared/lifecycle/disposer';
import { createArenaView } from '../arena/arena-view';
import { createEffectPlayer } from '../effect/effect-player';
import { createEffectTextures } from '../effect/effect-textures';
import { attachEventEffects } from '../effect/event-effects';
import { createSpritePool } from '../pool/sprite-pool';
import type { GameHost } from '../stage/game-host';
import { entityViewFactories } from './entity-view-factories';
import { createFeedbackClock } from './feedback-clock';
import { createViewSync } from './view-sync';

/**
 * After the frame clock (normal priority, which steps the simulation) and before Pixi's render
 * (low priority), whatever order they were added in.
 */
const VIEW_SYNC_PRIORITY = UPDATE_PRIORITY.LOW + 1;

/** Hulls going down are few; a handful of sprites covers a busy wave. */
const SINKING_SPRITES = 8;

export function attachMatchView(host: GameHost, session: MatchSession): Cleanup {
  const { layers } = host;
  const arena = createArenaView(session.config.arena, layers);
  layers.projectiles.sortableChildren = true;
  const cannonballs = createSpritePool(layers.projectiles, feedbackLimits.cannonballSprites);
  const over = createSpritePool(layers.effects, feedbackLimits.effectSprites);
  const under = createSpritePool(layers.wakes, SINKING_SPRITES);
  const textures = createEffectTextures(host.app.renderer, effectLooks.splash);
  const clock = createFeedbackClock(session.world);
  const effects = createEffectPlayer(feedbackLimits.maxEffects);
  const stopEffects = attachEventEffects(session.events, {
    now: () => clock.now(),
    over,
    under,
    textures,
    play: (effect) => {
      effects.play(effect);
    },
  });
  const views = createViewSync(session.world, { layers, cannonballs }, entityViewFactories);

  const draw = () => {
    const seconds = clock.now();
    views.sync({ seconds });
    effects.update(seconds);
  };
  const onFrame = () => {
    clock.frame(host.app.ticker.deltaMS / 1000);
    draw();
  };
  draw();
  host.app.ticker.add(onFrame, undefined, VIEW_SYNC_PRIORITY);
  return () => {
    host.app.ticker.remove(onFrame);
    stopEffects();
    effects.destroy();
    views.destroy();
    cannonballs.destroy();
    over.destroy();
    under.destroy();
    textures.destroy();
    arena.destroy();
  };
}
