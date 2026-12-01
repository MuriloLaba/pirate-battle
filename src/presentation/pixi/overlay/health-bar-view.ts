// A health bar over a ship (GP-24): the atlas frame, and the fill clipped to the remaining health.
// It lives in the overlay layer, so it stays level while the ship turns.
import { Container, Graphics, Sprite, Texture } from 'pixi.js';

import type { HealthBarLook } from '../../../content/overlay/health-bars';
import type { Vec2 } from '../../../shared/math/vec2';
import { listAlias } from '../assets/resolve-sprite-bundle';
import { healthBarFillSprite } from './health-bar-fill';

export interface HealthBarView {
  /** Places the bar over a ship centre and shows `fraction` (0 to 1) of the fill. */
  update(shipPosition: Vec2, fraction: number): void;
  /** Hides the bar until the next update: a wreck shows none. */
  hide(): void;
  destroy(): void;
}

export function createHealthBarView(look: HealthBarLook, layer: Container): HealthBarView {
  const texture = (name: string) => Texture.from(listAlias(look.sprites, name));
  const root = new Container({ label: 'health-bar' });
  const frame = new Sprite(texture(look.frame));
  const fill = new Sprite();
  const clip = new Graphics();
  fill.mask = clip;
  root.addChild(frame, fill, clip);
  root.scale.set(look.scale);
  root.pivot.set(frame.width / 2, frame.height / 2);
  layer.addChild(root);

  let shownFraction = Number.NaN;
  let shownSprite = '';

  return {
    update(shipPosition, fraction) {
      root.visible = true;
      root.position.set(shipPosition.x, shipPosition.y + look.offsetY);
      if (fraction === shownFraction) return;
      shownFraction = fraction;
      const sprite = healthBarFillSprite(look, fraction);
      if (sprite !== shownSprite) {
        fill.texture = texture(sprite);
        shownSprite = sprite;
      }
      const { x, y, width, height } = look.fillRect;
      clip
        .clear()
        .rect(x, y, width * fraction, height)
        .fill(0xffffff);
    },
    hide() {
      root.visible = false;
    },
    destroy() {
      root.destroy({ children: true });
    },
  };
}
