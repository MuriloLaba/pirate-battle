// A ship on the stage (P3.2): its sprite in its role's sail colour and current damage stage (D13,
// GP-29), rotated to its heading, with its health bar over it (GP-24). Heavily damaged ships burn
// (P3.4), and the player's wreck, which stays in the world (D41), settles low and pale.
import { Sprite, Texture } from 'pixi.js';

import { shipSprites } from '../../../content/assets/sprite-bundles';
import { effectLooks } from '../../../content/effects/effect-looks';
import { shipSheet } from '../../../content/ships/ship-looks';
import { damageStage, healthFraction } from '../../../domain/health/damage-stage';
import { degreesToRadians, headingRight, headingToVector } from '../../../shared/math/heading';
import { seriesAlias } from '../assets/resolve-sprite-bundle';
import { createHealthBarView } from '../overlay/health-bar-view';
import type { EntityViewFactory } from '../sync/entity-view';
import { shipLookOf, shipSpriteNumber } from './ship-look';

const fireLook = effectLooks.fire;
const sinkingLook = effectLooks.sinking;

export const shipViewFactory: EntityViewFactory = {
  id: 'ship',
  create(entity, { layers }) {
    if (!entity.ship || !entity.transform || !entity.health) return undefined;
    const look = shipLookOf(entity.ship.role);
    const artRotation = degreesToRadians(shipSheet.artRotationDegrees);
    const textureFor = (stage: number) =>
      Texture.from(seriesAlias(shipSprites, shipSpriteNumber(look.sailColour, stage)));
    const flameTexture = (frame: number) => Texture.from(seriesAlias(fireLook.sprites, frame));
    const sprite = new Sprite({ texture: textureFor(0), anchor: 0.5 });
    layers.ships.addChild(sprite);
    // Flames sit in the effects layer, over every hull, and stay upright as the ship turns.
    const flames = fireLook.spots.map(() => {
      const flame = new Sprite({ anchor: { x: 0.5, y: 1 }, visible: false });
      flame.scale.set(fireLook.scale);
      layers.effects.addChild(flame);
      return flame;
    });
    const bar = createHealthBarView(look.healthBar, layers.overlay);
    let shownStage = 0;

    return {
      update({ transform, health, wreck }, { seconds }) {
        if (!transform || !health) return;
        const { position, heading } = transform;
        sprite.position.set(position.x, position.y);
        // Heading and Pixi rotation are both radians, clockwise; the art needs its own turn on top.
        sprite.rotation = heading + artRotation;
        const fraction = healthFraction(health.current, health.max);
        const stage = damageStage(fraction, shipSheet.stageThresholds);
        if (stage !== shownStage) {
          sprite.texture = textureFor(stage);
          shownStage = stage;
        }

        if (wreck) {
          const sunk = Math.min(1, Math.max(0, seconds - wreck.sinceSeconds) / sinkingLook.seconds);
          sprite.alpha = 1 - (1 - sinkingLook.wreckAlpha) * sunk;
          sprite.scale.set(1 + (sinkingLook.wreckScale - 1) * sunk);
          bar.hide();
        } else {
          bar.update(position, fraction);
        }

        const burning = !wreck && stage >= fireLook.fromStage;
        const forward = headingToVector(heading);
        const right = headingRight(heading);
        flames.forEach((flame, index) => {
          const spot = fireLook.spots[index];
          flame.visible = burning && spot !== undefined;
          if (!flame.visible || !spot) return;
          // Each flame flickers on its own beat, so the two never change together.
          const beat = Math.floor(seconds / fireLook.frameSeconds) + index;
          const frame = fireLook.frames[beat % fireLook.frames.length] ?? 1;
          flame.texture = flameTexture(frame);
          flame.position.set(
            position.x + right.x * spot.x + forward.x * spot.y,
            position.y + right.y * spot.x + forward.y * spot.y,
          );
        });
      },
      destroy() {
        sprite.destroy();
        for (const flame of flames) flame.destroy();
        bar.destroy();
      },
    };
  },
};
