// A ring that widens and fades: a ball dropping into open water at the end of its range (GDD §10).
import type { RingLook } from '../../../content/effects/effect-looks';
import type { SpritePool } from '../pool/sprite-pool';
import { effectAge, type Effect, type EffectPlacement } from './effect';
import type { EffectTextures } from './effect-textures';

export function ringEffect(
  pool: SpritePool,
  textures: EffectTextures,
  look: RingLook,
  placement: EffectPlacement,
): Effect {
  const sprite = pool.acquire(textures.ring);
  sprite.position.set(placement.x, placement.y);
  sprite.tint = look.colour;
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
      const radius = look.startRadius + (look.endRadius - look.startRadius) * progress;
      sprite.scale.set(radius / look.endRadius);
      sprite.alpha = look.startAlpha * (1 - progress);
      return true;
    },
    finish,
  };
}
