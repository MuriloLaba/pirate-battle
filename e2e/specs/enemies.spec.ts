// E2E 5: enemies arrive every spawn interval from the arena's margin, both types appear in a default
// match, and they fight: Chasers ram the player and sink, Shooters close in and fire.
// The player stays still at its spawn point (992, 800); the default interval is 3 s.
import { expect, test } from '../fixtures/test';
import {
  advance,
  enemyShips,
  playerShip,
  probe,
  startDeterministicMatch,
} from '../support/test-bridge';

const ARENA = { width: 1920, height: 1088, tile: 64 };

function onMargin(x: number | null, y: number | null): boolean {
  if (x === null || y === null) return false;
  return (
    x < ARENA.tile ||
    y < ARENA.tile ||
    x > ARENA.width - ARENA.tile ||
    y > ARENA.height - ARENA.tile
  );
}

test.describe('enemies', () => {
  test.beforeEach(async ({ page }) => {
    await startDeterministicMatch(page, 5);
  });

  test('a Chaser, then a Shooter, arrive one interval apart on the margin (GP-10, GP-11, GP-12)', async ({
    page,
  }) => {
    await advance(page, 2900);
    expect(await enemyShips(page)).toHaveLength(0);

    await advance(page, 200);
    const [chaser] = await enemyShips(page);
    expect(chaser?.shipType).toBe('chaser');
    expect(onMargin(chaser?.x ?? null, chaser?.y ?? null)).toBe(true);

    await advance(page, 3000);
    const types = (await enemyShips(page)).map((ship) => ship.shipType);
    expect(types).toEqual(['chaser', 'shooter']);
  });

  test('enemies sail at the player and hurt it: rams sink the Chaser (GP-04, GP-07, GP-08)', async ({
    page,
  }) => {
    await advance(page, 3100);
    const [chaser] = await enemyShips(page);
    const start = { x: chaser?.x ?? 0, y: chaser?.y ?? 0 };
    const target = await playerShip(page);
    const gapAtStart = Math.hypot(start.x - (target.x ?? 0), start.y - (target.y ?? 0));

    await advance(page, 1000);
    const [moved] = await enemyShips(page);
    const gapLater = Math.hypot(
      (moved?.x ?? 0) - (target.x ?? 0),
      (moved?.y ?? 0) - (target.y ?? 0),
    );
    expect(gapLater).toBeLessThan(gapAtStart);

    let player = await playerShip(page);
    for (let second = 0; second < 30 && (player.health ?? 0) === 100; second += 1) {
      await advance(page, 1000);
      player = await playerShip(page);
    }
    expect(player.health).toBeLessThan(100);

    const events = await probe(page);
    const chaserGone = !(events?.entities ?? []).some((entity) => entity.id === chaser?.id);
    // The first damage is either the Chaser's ram (25, and it sinks) or a Shooter ball (10).
    expect([75, 90]).toContain(player.health);
    if (player.health === 75) expect(chaserGone).toBe(true);
  });
});
