// Reusable sprites for things that come and go every second: cannonballs, flashes, splinters
// (ARCHITECTURE §6). A released sprite is hidden and kept for the next acquire instead of being
// destroyed; the whole pool is destroyed with the match (AR-07).
import { Sprite, type Container, type Texture } from 'pixi.js';

export interface SpritePool {
  /** A visible sprite on the pool's layer, reset to defaults and showing `texture`. */
  acquire(texture: Texture): Sprite;
  /** Hides the sprite and keeps it for reuse. Releasing a sprite twice keeps it once. */
  release(sprite: Sprite): void;
  /** Destroys every sprite the pool made, in use or not. */
  destroy(): void;
  /** Sprites made so far, for tests and leak checks. */
  readonly created: number;
  /** Sprites waiting for reuse. */
  readonly idle: number;
}

/** Makes `prewarm` hidden sprites up front, so a fight's first shots allocate nothing. */
export function createSpritePool(layer: Container, prewarm: number): SpritePool {
  const all = new Set<Sprite>();
  const idle: Sprite[] = [];
  const idleSet = new Set<Sprite>();

  const make = () => {
    const sprite = new Sprite({ anchor: 0.5, visible: false });
    all.add(sprite);
    layer.addChild(sprite);
    return sprite;
  };
  for (let index = 0; index < prewarm; index += 1) {
    const sprite = make();
    idle.push(sprite);
    idleSet.add(sprite);
  }

  return {
    acquire(texture) {
      const sprite = idle.pop() ?? make();
      idleSet.delete(sprite);
      sprite.texture = texture;
      sprite.position.set(0, 0);
      sprite.rotation = 0;
      sprite.scale.set(1);
      sprite.alpha = 1;
      sprite.tint = 0xffffff;
      sprite.zIndex = 0;
      sprite.visible = true;
      return sprite;
    },
    release(sprite) {
      if (!all.has(sprite) || idleSet.has(sprite)) return;
      sprite.visible = false;
      idle.push(sprite);
      idleSet.add(sprite);
    },
    destroy() {
      for (const sprite of all) sprite.destroy();
      all.clear();
      idle.length = 0;
      idleSet.clear();
    },
    get created() {
      return all.size;
    },
    get idle() {
      return idle.length;
    },
  };
}
