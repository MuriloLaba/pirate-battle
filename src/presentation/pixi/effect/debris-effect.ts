// Pieces thrown outward from a point, spinning and fading: splinters off a hit ship (GDD §10).
// Their directions are spread evenly from the placement's rotation, so no random source is used
// and the match's seeded one is never touched (replays stay exact).
import type { DebrisLook } from '../../../content/effects/effect-looks';
import { headingToVector } from '../../../shared/math/heading';
import type { SpritePool } from '../pool/sprite-pool';
import { effectAge, type Effect, type EffectPlacement } from './effect';
import type { EffectTextures } from './effect-textures';

export function debrisEffect(
  pool: SpritePool,
  textures: EffectTextures,
  look: DebrisLook,
  placement: EffectPlacement,
): Effect {
  const pieces = Array.from({ length: look.pieces }, (_, index) => {
    const sprite = pool.acquire(textures.series(look.sprites, (index % look.sprites.count) + 1));
    sprite.scale.set(look.scale);
    const direction = headingToVector(placement.rotation + (index * 2 * Math.PI) / look.pieces);
    const spin = index % 2 === 0 ? look.spinRadiansPerSecond : -look.spinRadiansPerSecond;
    return { sprite, direction, spin };
  });
  let done = false;

  const finish = () => {
    if (done) return;
    done = true;
    for (const piece of pieces) pool.release(piece.sprite);
  };

  return {
    update(seconds) {
      if (done) return false;
      const age = effectAge(placement, seconds);
      if (age >= look.seconds) {
        finish();
        return false;
      }
      const travelled = look.speed * age;
      for (const { sprite, direction, spin } of pieces) {
        sprite.position.set(
          placement.x + direction.x * travelled,
          placement.y + direction.y * travelled,
        );
        sprite.rotation = spin * age;
        sprite.alpha = 1 - age / look.seconds;
      }
      return true;
    },
    finish,
  };
}
