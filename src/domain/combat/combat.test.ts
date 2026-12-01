import { describe, expect, it } from 'vitest';

import { defaultGameplayConfig } from '../../content/gameplay/default-gameplay-config';
import { weaponIds } from '../../content/weapons/weapons';
import { getWeapon } from '../config/config-lookup';
import { IDLE_INTENTS, type PlayerIntents } from '../control/player-intents';
import { playerControlSystem } from '../control/player-control-system';
import { setUpMatch } from '../match/set-up-match';
import { createPipeline, stepWorld } from '../world/pipeline';
import { createWorld, drainEvents, queryEntities, type World } from '../world/world';
import { degreesToRadians } from '../../shared/math/heading';
import { createMulberry32 } from '../../shared/random/random-source';
import { projectileLaunches } from './fire-pattern';
import { weaponsSystem } from './weapons-system';

const pipeline = createPipeline([playerControlSystem, weaponsSystem]);

function step(world: World, intents: Partial<PlayerIntents>, steps = 1): void {
  for (let index = 0; index < steps; index += 1) {
    stepWorld(pipeline, world, {
      dt: defaultGameplayConfig.simulation.stepSeconds,
      config: defaultGameplayConfig,
      random: createMulberry32(1),
      intents: { ...IDLE_INTENTS, ...intents },
    });
  }
}

function shotsBySlot(world: World): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const event of drainEvents(world)) {
    if (event.type === 'weapon-fired') counts[event.slot] = (counts[event.slot] ?? 0) + 1;
  }
  return counts;
}

function matchWorld(): World {
  const world = createWorld();
  setUpMatch(world, defaultGameplayConfig);
  drainEvents(world);
  return world;
}

describe('fire patterns (GP-02, GP-03)', () => {
  const position = { x: 500, y: 500 };

  it('fires the front cannon once, straight ahead from the bow', () => {
    const launches = projectileLaunches(
      getWeapon(defaultGameplayConfig, weaponIds.frontCannon),
      position,
      0,
    );
    expect(launches).toHaveLength(1);
    expect(launches[0]?.position.x).toBeCloseTo(500);
    expect(launches[0]?.position.y).toBeCloseTo(444);
    expect(launches[0]?.heading).toBe(0);
  });

  it('fires a broadside as three parallel balls, 16 px apart, to the side', () => {
    const left = projectileLaunches(
      getWeapon(defaultGameplayConfig, weaponIds.broadsideLeft),
      position,
      0,
    );
    expect(left).toHaveLength(3);
    for (const launch of left) {
      expect(launch.heading).toBeCloseTo(degreesToRadians(-90));
      expect(launch.position.x).toBeCloseTo(482);
    }
    expect(left.map((launch) => launch.position.y).sort((a, b) => a - b)).toEqual([
      expect.closeTo(484) as number,
      expect.closeTo(500) as number,
      expect.closeTo(516) as number,
    ]);

    const right = projectileLaunches(
      getWeapon(defaultGameplayConfig, weaponIds.broadsideRight),
      position,
      0,
    );
    for (const launch of right) expect(launch.position.x).toBeCloseTo(518);
  });

  it('turns with the ship', () => {
    const [launch] = projectileLaunches(
      getWeapon(defaultGameplayConfig, weaponIds.frontCannon),
      position,
      degreesToRadians(90),
    );
    expect(launch?.position.x).toBeCloseTo(556);
    expect(launch?.position.y).toBeCloseTo(500);
  });
});

describe('weapons system (GP-17)', () => {
  it('fires the front cannon once per 0.5 s cooldown while the trigger is held', () => {
    const world = matchWorld();
    step(world, { fireFront: true }, 60);
    expect(shotsBySlot(world)).toEqual({ front: 2 });
    step(world, { fireFront: true }, 1);
    expect(shotsBySlot(world)).toEqual({ front: 1 });
  });

  it('spawns one projectile per ball of the shot, in the shooter faction', () => {
    const world = matchWorld();
    step(world, { fireLeft: true });
    const projectiles = [...queryEntities(world, 'projectile', 'faction')];
    expect(projectiles).toHaveLength(3);
    expect(projectiles.every((entity) => entity.faction === 'player')).toBe(true);
  });

  it('keeps a separate cooldown for each broadside, so they alternate', () => {
    const world = matchWorld();
    step(world, { fireLeft: true });
    step(world, { fireRight: true });
    step(world, { fireLeft: true, fireRight: true }, 60);
    expect(shotsBySlot(world)).toEqual({ left: 1, right: 1 });
    step(world, { fireLeft: true, fireRight: true }, 40);
    expect(shotsBySlot(world)).toEqual({ left: 1, right: 1 });
  });

  it('does not fire without a trigger, and a released trigger lets the cooldown run out', () => {
    const world = matchWorld();
    step(world, {}, 120);
    expect(shotsBySlot(world)).toEqual({});
    step(world, { fireFront: true });
    step(world, {}, 30);
    step(world, { fireFront: true });
    expect(shotsBySlot(world)).toEqual({ front: 2 });
  });
});
