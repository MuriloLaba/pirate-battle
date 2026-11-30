import { describe, expect, it } from 'vitest';

import { defaultGameplayConfig } from '../../content/gameplay/default-gameplay-config';
import { hitsSystem } from '../combat/hits-system';
import type { GameplayConfig, ProjectileConfig, TerrainId } from '../config/gameplay-config';
import { IDLE_INTENTS } from '../control/player-intents';
import { spawnShip } from '../ship/spawn-ship';
import type { DomainEvent } from '../world/domain-event';
import type { Faction } from '../world/components';
import type { EntityId } from '../world/entity';
import { createPipeline, stepWorld } from '../world/pipeline';
import { createWorld, drainEvents, type World } from '../world/world';
import { degreesToRadians } from '../../shared/math/heading';
import { createMulberry32 } from '../../shared/random/random-source';
import type { Vec2 } from '../../shared/math/vec2';
import { createProjectileSystem } from './projectile-system';
import { spawnProjectile } from './spawn-projectile';

// 20 × 10 tiles of 64 px with one island at columns 10 to 11, rows 2 to 3 (x 640..768, y 128..256).
const config: GameplayConfig = {
  ...defaultGameplayConfig,
  arena: {
    tileSize: 64,
    widthTiles: 20,
    heightTiles: 10,
    islands: [{ column: 10, row: 2, widthTiles: 2, heightTiles: 2, terrain: 'sand' as TerrainId }],
  },
};
const ball: ProjectileConfig = { damage: 20, speed: 600, range: 300, radius: 5 };
const dt = 1 / 60;

function setUp() {
  const world = createWorld();
  const pipeline = createPipeline([createProjectileSystem(), hitsSystem]);
  const step = (steps = 1) => {
    for (let index = 0; index < steps; index += 1) {
      stepWorld(pipeline, world, {
        dt,
        config,
        random: createMulberry32(1),
        intents: IDLE_INTENTS,
      });
    }
  };
  return { world, step };
}

function fire(world: World, position: Vec2, headingDegrees: number, faction: Faction = 'player') {
  return spawnProjectile(world, {
    launch: { position, heading: degreesToRadians(headingDegrees) },
    projectile: ball,
    faction,
    sourceId: 0 as EntityId,
  }).id;
}

function ship(world: World, position: Vec2, faction: Faction) {
  return spawnShip(world, {
    role: { kind: 'player' },
    faction,
    stats: defaultGameplayConfig.player.ship,
    position,
    heading: 0,
    weapons: {},
  }).id;
}

function eventsOf(world: World): DomainEvent[] {
  return drainEvents(world).filter((event) => event.type !== 'entity-spawned');
}

describe('projectile flight (GP-14, GP-16)', () => {
  it('flies straight at its speed and expires once its range is spent', () => {
    const { world, step } = setUp();
    const id = fire(world, { x: 100, y: 500 }, 90);
    drainEvents(world);

    step(10);
    expect(world.entities.get(id)?.transform?.position.x).toBeCloseTo(200);
    expect(eventsOf(world)).toEqual([]);

    step(19);
    expect(world.entities.has(id)).toBe(true);
    step(1);
    expect(world.entities.has(id)).toBe(false);
    expect(eventsOf(world)).toEqual([
      {
        type: 'projectile-expired',
        projectileId: id,
        position: { x: 400, y: 500 },
        reason: 'range',
      },
      { type: 'entity-removed', entityId: id },
    ]);
  });

  it('stops at the first island it touches (GP-13)', () => {
    const { world, step } = setUp();
    const id = fire(world, { x: 700, y: 500 }, 0);
    drainEvents(world);

    step(60);
    const [expired] = eventsOf(world);
    expect(world.entities.has(id)).toBe(false);
    expect(expired).toMatchObject({ type: 'projectile-expired', reason: 'island' });
    expect(expired?.type === 'projectile-expired' && expired.position.y).toBeCloseTo(256 + 5);
  });

  it('is removed when it leaves the arena', () => {
    const { world, step } = setUp();
    const id = fire(world, { x: 1275, y: 500 }, 90);
    drainEvents(world);

    step(1);
    expect(world.entities.has(id)).toBe(false);
    expect(eventsOf(world)[0]).toMatchObject({ type: 'projectile-expired', reason: 'arena-edge' });
  });
});

describe('projectile hits (GP-15, GP-16)', () => {
  it('hits a ship of the other faction once and is consumed', () => {
    const { world, step } = setUp();
    const target = ship(world, { x: 300, y: 500 }, 'enemy');
    const id = fire(world, { x: 100, y: 500 }, 90);
    drainEvents(world);

    step(30);
    const hits = eventsOf(world).filter((event) => event.type === 'projectile-hit');
    expect(hits).toEqual([
      {
        type: 'projectile-hit',
        projectileId: id,
        targetId: target,
        position: { x: 300 - 28 - 5, y: 500 },
        damage: 20,
      },
    ]);
    expect(world.entities.has(id)).toBe(false);
  });

  it('passes through ships of its own faction (no friendly fire)', () => {
    const { world, step } = setUp();
    ship(world, { x: 300, y: 500 }, 'player');
    const id = fire(world, { x: 100, y: 500 }, 90);
    drainEvents(world);

    step(20);
    expect(world.entities.get(id)?.transform?.position.x).toBeCloseTo(300);
    expect(eventsOf(world)).toEqual([]);
  });

  it('cannot skip a ship between two steps', () => {
    const { world, step } = setUp();
    const target = ship(world, { x: 300, y: 500 }, 'enemy');
    // 10 px per step against a 66 px wide target is easy; push the speed to cross it in one step.
    const id = spawnProjectile(world, {
      launch: { position: { x: 220, y: 500 }, heading: degreesToRadians(90) },
      projectile: { ...ball, speed: 9000, range: 1000 },
      faction: 'player',
      sourceId: 0 as EntityId,
    }).id;
    drainEvents(world);

    step(1);
    expect(eventsOf(world)).toContainEqual(
      expect.objectContaining({ type: 'projectile-hit', projectileId: id, targetId: target }),
    );
  });

  it('hits whichever comes first: the ship in front of an island', () => {
    const { world, step } = setUp();
    const target = ship(world, { x: 704, y: 330 }, 'enemy');
    fire(world, { x: 704, y: 500 }, 0);
    drainEvents(world);

    step(30);
    expect(eventsOf(world)[0]).toMatchObject({ type: 'projectile-hit', targetId: target });
  });
});
