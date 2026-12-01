// Textures effects draw with. Resolved through one object so effects stay testable without loaded
// sprites, and so the generated ring texture is made once per match.
import { Graphics, Texture, type Renderer } from 'pixi.js';

import { shipSprites, type SpriteSeries } from '../../../content/assets/sprite-bundles';
import type { RingLook } from '../../../content/effects/effect-looks';
import { shipSheet } from '../../../content/ships/ship-looks';
import type { ShipRole } from '../../../domain/ship/ship';
import { seriesAlias } from '../assets/resolve-sprite-bundle';
import { shipLookOf, shipSpriteNumber } from '../ship/ship-look';

export interface EffectTextures {
  /** File `index` of a sprite series. */
  series(series: SpriteSeries, index: number): Texture;
  /** A white ring at the look's end radius, tinted by the effect. */
  readonly ring: Texture;
  /** The wreck art of a ship of this role. */
  wreck(role: ShipRole): Texture;
  /** Frees the textures made for this match; loaded sprites stay (ARCHITECTURE §6). */
  destroy(): void;
}

export function createEffectTextures(renderer: Renderer, ringLook: RingLook): EffectTextures {
  const outline = new Graphics()
    .circle(0, 0, ringLook.endRadius)
    .stroke({ width: ringLook.lineWidth, color: 0xffffff });
  const ring = renderer.generateTexture(outline);
  outline.destroy();
  const wreckStage = shipSheet.stageThresholds.length;
  const series = (group: SpriteSeries, index: number) => Texture.from(seriesAlias(group, index));

  return {
    series,
    ring,
    wreck(role) {
      return series(shipSprites, shipSpriteNumber(shipLookOf(role).sailColour, wreckStage));
    },
    destroy() {
      ring.destroy(true);
    },
  };
}
