// A destroyed enemy going under where it was sunk: its wreck art shrinks and fades (GDD §10). The
// entity is already gone, so the effect draws from the event's position and heading.
import type { Texture } from 'pixi.js';

import type { SinkingLook } from '../../../content/effects/effect-looks';
import type { SpritePool } from '../pool/sprite-pool';
import { effectAge, type Effect, type EffectPlacement } from './effect';

export function sinkingEffect(
  pool: SpritePool,
  wreck: Texture,
  look: SinkingLook,
  placement: EffectPlacement,
): Effect {
  const sprite = pool.acquire(wreck);
  sprite.position.set(placement.x, placement.y);
  sprite.rotation = placement.rotation;
  let done = false;

  const finish = () => {
    if (done) return;
    done = true;
    pool.release(sprite);
  };

  return {
    update(seconds) {
      if (done) return false;
      const progress = effectAge(placement, seconds) / look.seconds;
      if (progress >= 1) {
        finish();
        return false;
      }
      sprite.scale.set(1 + (look.endScale - 1) * progress);
      sprite.alpha = 1 - progress;
      return true;
    },
    finish,
  };
}
