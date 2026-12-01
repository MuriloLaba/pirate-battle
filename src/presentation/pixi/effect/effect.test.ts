import { Container, Texture } from 'pixi.js';
import { describe, expect, it } from 'vitest';

import { effectLooks } from '../../../content/effects/effect-looks';
import { enemyTypeIds } from '../../../content/enemies/enemy-types';
import { weaponIds } from '../../../content/weapons/weapons';
import { createMatchEventHub } from '../../../application/match/match-events';
import type { DomainEvent } from '../../../domain/world/domain-event';
import type { EntityId } from '../../../domain/world/entity';
import { createSpritePool } from '../pool/sprite-pool';
import { debrisEffect } from './debris-effect';
import { createEffectPlayer } from './effect-player';
import type { EffectTextures } from './effect-textures';
import { attachEventEffects } from './event-effects';
import { flipbookEffect } from './flipbook-effect';
import { ringEffect } from './ring-effect';

/** Distinct textures per frame, so a test can tell which frame shows. */
const frameTextures = new Map<string, Texture>();
const textures: EffectTextures = {
  series(series, index) {
    const key = `${series.prefix}_${String(index)}`;
    let texture = frameTextures.get(key);
    if (!texture) {
      texture = new Texture();
      frameTextures.set(key, texture);
    }
    return texture;
  },
  ring: Texture.WHITE,
  wreck: () => Texture.WHITE,
  destroy: () => undefined,
};
const place = { x: 10, y: 20, rotation: 0, startSeconds: 5 };

function pool() {
  const layer = new Container();
  return { layer, pool: createSpritePool(layer, 0) };
}

describe('flipbook effect', () => {
  it('plays its frames on match time, fades the last one, then releases its sprite', () => {
    const { pool: sprites } = pool();
    const look = effectLooks.shipExplosion;
    const effect = flipbookEffect(sprites, textures, look, place);
    expect(sprites.idle).toBe(0);

    expect(effect.update(5)).toBe(true);
    expect(effect.update(5 + look.frameSeconds * 1.5)).toBe(true);
    const playEnd = 5 + look.frames.length * look.frameSeconds;
    expect(effect.update(playEnd + look.fadeSeconds / 2)).toBe(true);
    expect(effect.update(playEnd + look.fadeSeconds + 0.001)).toBe(false);
    expect(sprites.idle).toBe(1);
    expect(effect.update(99)).toBe(false);
  });

  it('shows each frame of the look in order', () => {
    const { layer, pool: sprites } = pool();
    const look = effectLooks.shipExplosion;
    flipbookEffect(sprites, textures, look, place).update(5 + look.frameSeconds * 1.5);
    const shown = layer.children[0] as unknown as { texture: Texture };
    expect(shown.texture).toBe(textures.series(look.sprites, look.frames[1] ?? 0));
  });
});

describe('debris and ring effects', () => {
  it('throws splinters evenly outward and releases them all when done', () => {
    const { layer, pool: sprites } = pool();
    const look = effectLooks.splinters;
    const effect = debrisEffect(sprites, textures, look, place);
    effect.update(5 + look.seconds / 2);
    const distances = layer.children.map((child) =>
      Math.round(Math.hypot(child.x - place.x, child.y - place.y)),
    );
    expect(distances).toEqual(Array(look.pieces).fill(Math.round((look.speed * look.seconds) / 2)));
    expect(effect.update(5 + look.seconds + 0.001)).toBe(false);
    expect(sprites.idle).toBe(look.pieces);
  });

  it('widens a splash ring from its start to its end radius while fading', () => {
    const { layer, pool: sprites } = pool();
    const look = effectLooks.splash;
    const effect = ringEffect(sprites, textures, look, place);
    effect.update(5);
    const ring = layer.children[0];
    expect(ring?.scale.x).toBeCloseTo(look.startRadius / look.endRadius);
    effect.update(5 + look.seconds / 2);
    expect(ring?.alpha).toBeCloseTo(look.startAlpha / 2);
    expect(effect.update(5 + look.seconds)).toBe(false);
  });
});

describe('effect player', () => {
  it('ends the oldest effect when one more would pass the limit', () => {
    const { pool: sprites } = pool();
    const player = createEffectPlayer(2);
    for (let index = 0; index < 3; index += 1) {
      player.play(flipbookEffect(sprites, textures, effectLooks.muzzleFlash, place));
    }
    expect(player.active).toBe(2);
    expect(sprites.idle).toBe(1);
    player.destroy();
    expect(sprites.idle).toBe(3);
  });
});

describe('event effects (D08)', () => {
  function run(events: readonly DomainEvent[]) {
    const hub = createMatchEventHub();
    const over = pool();
    const under = pool();
    const player = createEffectPlayer(100);
    const stop = attachEventEffects(hub, {
      now: () => 5,
      over: over.pool,
      under: under.pool,
      textures,
      play: (effect) => {
        player.play(effect);
      },
    });
    hub.publish(events);
    return { over: over.pool.created, under: under.pool.created, stop, hub, player };
  }
  const id = (value: number) => value as EntityId;
  const at = { x: 50, y: 60 };

  it('flashes once per ball fired', () => {
    const launches = [0, 1, 2].map(() => ({ position: at, heading: 0 }));
    const fired = run([
      {
        type: 'weapon-fired',
        entityId: id(1),
        weaponId: weaponIds.broadsideLeft,
        slot: 'left',
        launches,
      },
    ]);
    expect(fired.over).toBe(3);
  });

  it('sinks an enemy under the ships, while the player keeps its own wreck (D41)', () => {
    const enemy = run([
      {
        type: 'ship-destroyed',
        entityId: id(2),
        role: { kind: 'enemy', enemyType: enemyTypeIds.chaser },
        position: at,
        heading: 0,
        cause: undefined,
        points: 0,
      },
    ]);
    expect(enemy).toMatchObject({ over: 1, under: 1 });
    const player = run([
      {
        type: 'ship-destroyed',
        entityId: id(1),
        role: { kind: 'player' },
        position: at,
        heading: 0,
        cause: undefined,
        points: 0,
      },
    ]);
    expect(player).toMatchObject({ over: 1, under: 0 });
  });

  it('splashes on open water, raises dust on an island, and shows nothing past the edge', () => {
    const expired = (reason: 'range' | 'island' | 'arena-edge') =>
      run([{ type: 'projectile-expired', projectileId: id(9), position: at, reason }]).over;
    expect([expired('range'), expired('island'), expired('arena-edge')]).toEqual([1, 1, 0]);
  });

  it('stops starting effects once detached', () => {
    const { stop, hub, player } = run([]);
    stop();
    hub.publish([
      { type: 'projectile-expired', projectileId: id(9), position: at, reason: 'range' },
    ]);
    expect(player.active).toBe(0);
  });
});
