// A ship on the stage (P3.2): its sprite in its role's sail colour and current damage stage (D13,
// GP-29), rotated to its heading, with its health bar over it (GP-24).
import { Sprite, Texture } from 'pixi.js';

import { shipSprites } from '../../../content/assets/sprite-bundles';
import { shipSheet } from '../../../content/ships/ship-looks';
import { damageStage, healthFraction } from '../../../domain/health/damage-stage';
import { degreesToRadians } from '../../../shared/math/heading';
import { seriesAlias } from '../assets/resolve-sprite-bundle';
import { createHealthBarView } from '../overlay/health-bar-view';
import type { EntityViewFactory } from '../sync/entity-view';
import { shipLookOf, shipSpriteNumber } from './ship-look';

export const shipViewFactory: EntityViewFactory = {
  id: 'ship',
  create(entity, layers) {
    if (!entity.ship || !entity.transform || !entity.health) return undefined;
    const look = shipLookOf(entity.ship.role);
    const artRotation = degreesToRadians(shipSheet.artRotationDegrees);
    const textureFor = (stage: number) =>
      Texture.from(seriesAlias(shipSprites, shipSpriteNumber(look.sailColour, stage)));
    const sprite = new Sprite({ texture: textureFor(0), anchor: 0.5 });
    layers.ships.addChild(sprite);
    const bar = createHealthBarView(look.healthBar, layers.overlay);
    let shownStage = 0;

    return {
      update({ transform, health }) {
        if (!transform || !health) return;
        sprite.position.set(transform.position.x, transform.position.y);
        // Heading and Pixi rotation are both radians, clockwise; the art needs its own turn on top.
        sprite.rotation = transform.heading + artRotation;
        const fraction = healthFraction(health.current, health.max);
        const stage = damageStage(fraction, shipSheet.stageThresholds);
        if (stage !== shownStage) {
          sprite.texture = textureFor(stage);
          shownStage = stage;
        }
        bar.update(transform.position, fraction);
      },
      destroy() {
        sprite.destroy();
        bar.destroy();
      },
    };
  },
};
