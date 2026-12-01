import { describe, expect, it } from 'vitest';

import { enemyTypeIds } from '../../content/enemies/enemy-types';
import { defaultGameplayConfig } from '../../content/gameplay/default-gameplay-config';
import { contactDamageSystem } from '../combat/contact-damage-system';
import { hitsSystem } from '../combat/hits-system';
import { weaponsSystem } from '../combat/weapons-system';
import { spawnEnemy } from '../enemy/spawn-enemy';
import { setUpMatch } from '../match/set-up-match';
import { createProjectileSystem } from '../projectile/projectile-system';
import { spawnProjectile } from '../projectile/spawn-projectile';
import type { DomainEvent } from '../world/domain-event';
import { hasComponents, type Entity, type EntityWith } from '../world/entity';
import { createWorld, drainEvents, queryEntities, type World } from '../world/world';
import { simulate } from '../../testing/simulate';
import { applyDamage } from './apply-damage';
import { destructionSystem } from './destruction-system';

const config = defaultGameplayConfig;

function arena(): { world: World; player: EntityWith<'health' | 'transform' | 'helm'> } {
  const world = createWorld();
  setUpMatch(world, config);
  const [player] = [...queryEntities(world, 'health', 'transform', 'helm')];
  if (!player) throw new Error('no player');
  drainEvents(world);
  return { world, player };
}

function destroyed(events: readonly DomainEvent[]) {
  return events.filter((event) => event.type === 'ship-destroyed');
}

function withHealth(entity: Entity): EntityWith<'health' | 'armament'> {
  if (!hasComponents(entity, 'health', 'armament')) throw new Error('not a ship');
  return entity;
}

describe('damage (GP-04)', () => {
  it('takes health down to 0, remembers the cause and ignores a ship already at 0', () => {
    const { world, player } = arena();
    applyDamage(world, player, 30, { kind: 'self-destruct' });
    expect(player.health.current).toBe(70);
    applyDamage(world, player, 500, { kind: 'self-destruct' });
    expect(player.health.current).toBe(0);
    applyDamage(world, player, 10, { kind: 'self-destruct' });
    expect(drainEvents(world).filter((event) => event.type === 'ship-damaged')).toHaveLength(2);
  });
});

describe('destruction (GP-18, GP-20)', () => {
  it('removes an enemy sunk by the player and credits its score value, once', () => {
    const { world, player } = arena();
    const chaser = withHealth(
      spawnEnemy(world, config, enemyTypeIds.chaser, { x: 200, y: 900 }, 0),
    );
    applyDamage(world, chaser, 100, { kind: 'projectile', faction: 'player', sourceId: player.id });
    simulate(world, [destructionSystem], { config }).run(2);

    expect(destroyed(drainEvents(world))).toEqual([
      expect.objectContaining({ entityId: chaser.id, points: 1 }),
    ]);
    expect(world.entities.has(chaser.id)).toBe(false);
  });

  it('keeps the player as a wreck with its helm released', () => {
    const { world, player } = arena();
    player.helm.sailForward = true;
    applyDamage(world, player, 100, { kind: 'ram', sourceId: player.id });
    simulate(world, [destructionSystem], { config }).run(3);

    expect(destroyed(drainEvents(world))).toEqual([
      expect.objectContaining({ entityId: player.id, points: 0 }),
    ]);
    expect(world.entities.get(player.id)?.wreck).toBeDefined();
    expect(player.helm.sailForward).toBe(false);
  });
});

describe('rams (GP-07, GP-20)', () => {
  it('damages the player once, sinks the Chaser and scores nothing', () => {
    const { world, player } = arena();
    const { x, y } = player.transform.position;
    spawnEnemy(world, config, enemyTypeIds.chaser, { x, y: y - 40 }, Math.PI);
    simulate(world, [contactDamageSystem, destructionSystem], { config }).run(5);

    expect(player.health.current).toBe(75);
    expect(destroyed(drainEvents(world))).toEqual([
      expect.objectContaining({ points: 0, cause: { kind: 'self-destruct' } }),
    ]);
  });

  it('does not ram once sunk in the same step (GP-18)', () => {
    const { world, player } = arena();
    const { x, y } = player.transform.position;
    const chaser = withHealth(
      spawnEnemy(world, config, enemyTypeIds.chaser, { x, y: y - 40 }, Math.PI),
    );
    applyDamage(world, chaser, 30, { kind: 'projectile', faction: 'player', sourceId: player.id });
    simulate(world, [contactDamageSystem, destructionSystem], { config }).run(2);
    expect(player.health.current).toBe(100);
  });
});

describe('hits (GP-15, GP-16)', () => {
  it('lets player shots damage enemies but never the player', () => {
    const { world, player } = arena();
    const { x, y } = player.transform.position;
    const shooter = withHealth(
      spawnEnemy(world, config, enemyTypeIds.shooter, { x, y: y - 200 }, Math.PI),
    );
    const ball = { damage: 20, speed: 520, range: 520, radius: 5 };
    for (const heading of [0, Math.PI]) {
      spawnProjectile(world, {
        launch: { position: { x, y: y - 40 }, heading },
        projectile: ball,
        faction: 'player',
        sourceId: player.id,
      });
    }
    simulate(world, [createProjectileSystem(), hitsSystem, destructionSystem], { config }).run(30);

    expect(shooter.health.current).toBe(30);
    expect(player.health.current).toBe(100);
    expect(shooter.health.lastDamage).toMatchObject({ kind: 'projectile', faction: 'player' });
  });

  it('stops a sunk ship from firing (GP-18)', () => {
    const { world, player } = arena();
    const shooter = withHealth(
      spawnEnemy(world, config, enemyTypeIds.shooter, { x: 300, y: 300 }, 0),
    );
    for (const mount of shooter.armament.mounts) mount.triggered = true;
    applyDamage(world, shooter, 50, { kind: 'projectile', faction: 'player', sourceId: player.id });
    simulate(world, [weaponsSystem], { config }).run(5);
    expect(drainEvents(world).some((event) => event.type === 'weapon-fired')).toBe(false);
  });
});
