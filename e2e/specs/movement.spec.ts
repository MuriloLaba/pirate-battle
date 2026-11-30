// E2E 3: the player sails and turns with the real keys; islands and the arena edge stop the ship.
// Map facts (content/arena/arena-map.ts): the ship starts at (992, 800) facing north, the sand
// island north of it ends at y = 512, the bottom edge is y = 1088, and the hull radius is 28 px.
import { expect, test } from '../fixtures/test';
import { advance, holdKeys, playerShip, startDeterministicMatch } from '../support/test-bridge';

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
