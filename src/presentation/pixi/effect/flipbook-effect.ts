// Frames of a series played in order, the last one fading out: muzzle flashes, hit bursts, dust
// and the explosion of a sinking ship (GDD §10).
import type { FlipbookLook } from '../../../content/effects/effect-looks';
import type { SpritePool } from '../pool/sprite-pool';
import { effectAge, type Effect, type EffectPlacement } from './effect';
import type { EffectTextures } from './effect-textures';

export function flipbookEffect(
  pool: SpritePool,
  textures: EffectTextures,
  look: FlipbookLook,
  placement: EffectPlacement,
): Effect {
  const firstFrame = look.frames[0] ?? 1;
  const sprite = pool.acquire(textures.series(look.sprites, firstFrame));
  sprite.position.set(placement.x, placement.y);
  sprite.rotation = placement.rotation;
  sprite.scale.set(look.scale);
  sprite.tint = look.tint;
  let shownFrame = firstFrame;
  let done = false;
  const playSeconds = look.frames.length * look.frameSeconds;

  const finish = () => {
    if (done) return;
    done = true;
    pool.release(sprite);
  };

  return {
    update(seconds) {
      if (done) return false;
      const age = effectAge(placement, seconds);
      const frame =
        look.frames[Math.min(look.frames.length - 1, Math.floor(age / look.frameSeconds))];
      if (frame !== undefined && frame !== shownFrame) {
        sprite.texture = textures.series(look.sprites, frame);
        shownFrame = frame;
      }
      const fading = age - playSeconds;
      if (fading >= look.fadeSeconds) {
        finish();
        return false;
      }
      sprite.alpha = fading <= 0 ? 1 : 1 - fading / look.fadeSeconds;
      return true;
    },
    finish,
  };
}
