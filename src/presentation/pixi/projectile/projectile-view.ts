// A cannonball in flight. Pooling and trails join in P3.3; this is the plain sprite they will reuse.
import { Sprite, Texture } from 'pixi.js';

import { projectileLook } from '../../../content/projectiles/projectile-look';
import { listAlias } from '../assets/resolve-sprite-bundle';
import type { EntityViewFactory } from '../sync/entity-view';

export const projectileViewFactory: EntityViewFactory = {
  id: 'projectile',
  create(entity, layers) {
    if (!entity.projectile || !entity.transform) return undefined;
    const sprite = new Sprite({
      texture: Texture.from(listAlias(projectileLook.sprites, projectileLook.sprite)),
      anchor: 0.5,
    });
    layers.projectiles.addChild(sprite);
    return {
      update({ transform }) {
        if (transform) sprite.position.set(transform.position.x, transform.position.y);
      },
      destroy() {
        sprite.destroy();
      },
    };
  },
};
