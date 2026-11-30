import { describe, expect, it } from 'vitest';

import { defaultGameplayConfig } from '../../content/gameplay/default-gameplay-config';
import type { ShipStats } from '../config/gameplay-config';
import { IDLE_INTENTS } from '../control/player-intents';
import { playerControlSystem } from '../control/player-control-system';
import { setUpMatch } from '../match/set-up-match';
import { createPipeline, stepWorld } from '../world/pipeline';
import type { StepContext } from '../world/system';
import { createWorld, queryEntities } from '../world/world';
import { degreesToRadians } from '../../shared/math/heading';
import { createMulberry32 } from '../../shared/random/random-source';
import { clampCircleInside } from './arena-bounds';
import { movementSystem } from './movement-system';
import { stepShipKinematics, type KinematicState } from './ship-kinematics';

const dt = 1 / 60;
const stats: ShipStats = {
  maxHealth: 100,
  maxSpeed: 150,
  acceleration: 300,
  drag: 1.5,
  turnRateDegrees: 150,
  collisionRadius: 28,
};
const atRest: KinematicState = { position: { x: 500, y: 500 }, heading: 0, speed: 0 };

function run(state: KinematicState, helm: Parameters<typeof stepShipKinematics>[1], steps: number) {
  let current = state;
  for (let index = 0; index < steps; index += 1)
    current = stepShipKinematics(current, helm, stats, dt);
  return current;
}

describe('ship kinematics (GP-01)', () => {
  it('accelerates along the heading up to the top speed', () => {
    const halfSecond = run(atRest, { sailForward: true, turn: 0 }, 30);
    expect(halfSecond.speed).toBeCloseTo(150);
    expect(halfSecond.position.x).toBeCloseTo(500);
    expect(halfSecond.position.y).toBeLessThan(500);

    const later = run(halfSecond, { sailForward: true, turn: 0 }, 60);
    expect(later.speed).toBe(150);
    expect(halfSecond.position.y - later.position.y).toBeCloseTo(150);
  });

  it('loses speed to drag when the sails are down, the same fraction every second', () => {
    const cruising = { ...atRest, speed: 100 };
    const oneSecond = run(cruising, { sailForward: false, turn: 0 }, 60);
    expect(oneSecond.speed).toBeCloseTo(100 * Math.exp(-1.5));
    expect(run(oneSecond, { sailForward: false, turn: 0 }, 60).speed).toBeCloseTo(
      100 * Math.exp(-3),
    );
  });

  it('turns both ways at the turn rate, even at rest', () => {
    expect(run(atRest, { sailForward: false, turn: 1 }, 30).heading).toBeCloseTo(
      degreesToRadians(75),
    );
    expect(run(atRest, { sailForward: false, turn: -1 }, 30).heading).toBeCloseTo(
      degreesToRadians(-75),
    );
  });
});

describe('arena bounds (GP-05)', () => {
  const bounds = { x: 0, y: 0, width: 1000, height: 500 };

  it('keeps a circle fully inside and leaves the free axis alone, so ships slide', () => {
    expect(clampCircleInside({ x: 10, y: 250 }, 28, bounds)).toEqual({ x: 28, y: 250 });
    expect(clampCircleInside({ x: 990, y: 495 }, 28, bounds)).toEqual({ x: 972, y: 472 });
    const inside = { x: 300, y: 200 };
    expect(clampCircleInside(inside, 28, bounds)).toBe(inside);
  });
});

describe('movement system', () => {
  const pipeline = createPipeline([playerControlSystem, movementSystem]);

  function context(intents: StepContext['intents']): StepContext {
    return { dt, config: defaultGameplayConfig, random: createMulberry32(1), intents };
  }

  function playerShip(world: ReturnType<typeof createWorld>) {
    const [ship] = queryEntities(world, 'ship', 'transform', 'motion');
    if (!ship) throw new Error('no player ship');
    return ship;
  }

  it('sails the player ship from its intents and stops it at the arena edge', () => {
    const world = createWorld();
    setUpMatch(world, defaultGameplayConfig);
    const start = playerShip(world).transform.position;

    for (let step = 0; step < 60; step += 1) {
      stepWorld(pipeline, world, context({ ...IDLE_INTENTS, sailForward: true }));
    }
    expect(playerShip(world).transform.position.y).toBeLessThan(start.y - 100);

    for (let step = 0; step < 36; step += 1) {
      stepWorld(pipeline, world, context({ ...IDLE_INTENTS, turn: 1 }));
    }
    for (let step = 0; step < 900; step += 1) {
      stepWorld(pipeline, world, context({ ...IDLE_INTENTS, sailForward: true }));
    }
    const ship = playerShip(world);
    expect(ship.transform.heading).toBeCloseTo(degreesToRadians(90));
    expect(ship.transform.position.x).toBe(
      1920 - defaultGameplayConfig.player.ship.collisionRadius,
    );
  });
});
