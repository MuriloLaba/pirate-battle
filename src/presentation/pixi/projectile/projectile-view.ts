// A cannonball in flight (P3.3): a pooled sprite with a short trail of fading copies behind it
// (GP-30). The trail is laid along the flight line, so it looks the same at any frame rate, and it
// never reaches back past the point where the ball was first drawn.
import { Texture, type Sprite } from 'pixi.js';

import { effectLooks } from '../../../content/effects/effect-looks';
import { projectileLook } from '../../../content/projectiles/projectile-look';
import { distance, normalize, type Vec2 } from '../../../shared/math/vec2';
import { listAlias } from '../assets/resolve-sprite-bundle';
import type { EntityViewFactory } from '../sync/entity-view';

const look = effectLooks.trail;

export const projectileViewFactory: EntityViewFactory = {
  id: 'projectile',
  create(entity, { cannonballs }) {
    if (!entity.projectile || !entity.transform) return undefined;
    const texture = Texture.from(listAlias(projectileLook.sprites, projectileLook.sprite));
    const direction = normalize(entity.projectile.velocity);
    const origin: Vec2 = entity.transform.position;
    // Trail dots first, so the ball is drawn over them.
    const trail: Sprite[] = Array.from({ length: look.dots }, (_, index) => {
      const dot = cannonballs.acquire(texture);
      const fade = 1 - index / look.dots;
      dot.scale.set(look.startScale * fade);
      dot.alpha = look.startAlpha * fade;
      return dot;
    }).reverse();
    const ball = cannonballs.acquire(texture);
    // The layer sorts by zIndex (attach-match-view.ts): a ball always covers the trail dots.
    ball.zIndex = 1;

    return {
      update({ transform }) {
        if (!transform) return;
        const { x, y } = transform.position;
        ball.position.set(x, y);
        const flown = distance(origin, transform.position);
        trail.forEach((dot, reversedIndex) => {
          const back = (trail.length - reversedIndex) * look.spacing;
          dot.visible = back <= flown;
          dot.position.set(x - direction.x * back, y - direction.y * back);
        });
      },
      destroy() {
        cannonballs.release(ball);
        for (const dot of trail) cannonballs.release(dot);
      },
    };
  },
};
