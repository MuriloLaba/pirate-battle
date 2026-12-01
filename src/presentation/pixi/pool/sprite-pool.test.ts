import { Container, Texture } from 'pixi.js';
import { describe, expect, it } from 'vitest';

import { createSpritePool } from './sprite-pool';

describe('sprite pool', () => {
  it('reuses released sprites, reset, before making new ones', () => {
    const layer = new Container();
    const pool = createSpritePool(layer, 2);
    expect(pool.created).toBe(2);
    expect(layer.children.every((child) => !child.visible)).toBe(true);

    const first = pool.acquire(Texture.WHITE);
    first.alpha = 0.2;
    first.scale.set(3);
    pool.release(first);
    pool.release(first);
    expect(pool.idle).toBe(2);

    const again = pool.acquire(Texture.EMPTY);
    expect(again).toBe(first);
    expect(again).toMatchObject({ alpha: 1, visible: true, texture: Texture.EMPTY });
    expect(again.scale.x).toBe(1);

    pool.acquire(Texture.WHITE);
    pool.acquire(Texture.WHITE);
    expect(pool.created).toBe(3);
  });

  it('destroys every sprite it made, in use or idle', () => {
    const layer = new Container();
    const pool = createSpritePool(layer, 1);
    pool.acquire(Texture.WHITE);
    pool.acquire(Texture.WHITE);
    pool.destroy();
    expect(layer.children).toHaveLength(0);
    expect(pool.created).toBe(0);
  });
});
