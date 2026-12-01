// E2E 3: the player sails and turns with the real keys; islands and the arena edge stop the ship.
// Map facts (content/arena/arena-map.ts): the ship starts at (992, 800) facing north, the sand
// island north of it ends at y = 512, the bottom edge is y = 1088, and the hull radius is 28 px.
import { expect, test } from '../fixtures/test';
import {
  advance,
  holdKeys,
  openWithTestBridge,
  playerShip,
  startDeterministicMatch,
} from '../support/test-bridge';

const SHIP_RADIUS = 28;
const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

test.describe('movement', () => {
  test.beforeEach(async ({ page }) => {
    await startDeterministicMatch(page, 3);
  });

  test('sails forward and turns both ways (GP-01)', async ({ page }) => {
    const start = await playerShip(page);
    expect(start).toMatchObject({ x: 992, y: 800, heading: 0, speed: 0 });

    await holdKeys(page, ['KeyW'], 1000);
    const sailed = await playerShip(page);
    expect(sailed.y).toBeLessThan(700);
    expect(sailed.x).toBeCloseTo(992, 3);

    await holdKeys(page, ['KeyD'], 400);
    expect((await playerShip(page)).heading).toBeCloseTo(toRadians(60), 3);

    await holdKeys(page, ['ArrowLeft'], 800);
    expect((await playerShip(page)).heading).toBeCloseTo(toRadians(-60), 3);
  });

  test('moves and turns at the same time (GP-06)', async ({ page }) => {
    await holdKeys(page, ['KeyW', 'KeyD'], 600);
    const ship = await playerShip(page);
    expect(ship.heading).toBeCloseTo(toRadians(90), 3);
    expect(ship.x).toBeGreaterThan(1000);
    expect(ship.speed).toBeGreaterThan(0);
  });

  test('cannot sail through an island (GP-05, GP-13)', async ({ page }) => {
    await holdKeys(page, ['KeyW'], 5000);
    const ship = await playerShip(page);
    expect(ship.y).toBeCloseTo(512 + SHIP_RADIUS, 3);
    expect(ship.x).toBeCloseTo(992, 3);
  });

  test('stops at the arena edge (GP-05)', async ({ page }) => {
    await holdKeys(page, ['KeyD'], 1200);
    await holdKeys(page, ['KeyW'], 3000);
    const ship = await playerShip(page);
    expect(ship.y).toBeCloseTo(1088 - SHIP_RADIUS, 3);
  });

  test('coasts to a stop when the sails are released', async ({ page }) => {
    await holdKeys(page, ['KeyW'], 500);
    await advance(page, 4000);
    expect((await playerShip(page)).speed).toBeLessThan(1);
  });
});

test.describe('movement on the display clock', () => {
  // Real time passes between Playwright calls, and under load a 400 ms hold can last seconds, so
  // the ship may turn past south or wrap its heading. This checks behaviour only: it sailed, it
  // turned, and after release the helm is idle. The manual-clock tests above pin the numbers.
  test('held keys sail and turn without the manual clock, and stop when released (AR-03)', async ({
    page,
  }) => {
    await openWithTestBridge(page);
    await page.getByRole('button', { name: 'Play' }).click();
    await page.locator('main[data-match-state="running"]').waitFor({ timeout: 20_000 });

    await page.keyboard.down('KeyW');
    await page.keyboard.down('KeyD');
    await page.waitForTimeout(200);
    const turning = await playerShip(page);
    await page.waitForTimeout(200);
    await page.keyboard.up('KeyD');
    await page.keyboard.up('KeyW');
    const released = await playerShip(page);
    await page.waitForTimeout(300);
    const later = await playerShip(page);

    const moved = Math.hypot((released.x ?? 992) - 992, (released.y ?? 800) - 800);
    expect(moved).toBeGreaterThan(10);
    // A long hold can bring the bow round to north again, so one of two readings must show the turn.
    const turned = [turning, released].some((ship) => Math.abs(ship.heading ?? 0) > toRadians(5));
    expect(turned).toBe(true);
    expect(later.heading).toBe(released.heading);
    expect(later.speed ?? 0).toBeLessThanOrEqual(released.speed ?? 0);
  });
});
