// E2E 4: the three fire controls with the real keys, their cooldowns, and islands stopping shots.
// The ship starts at (992, 800) facing north; the sand island north of it ends at y = 512.
import { expect, test } from '../fixtures/test';
import { advance, projectiles, startDeterministicMatch } from '../support/test-bridge';

const SHIP_X = 992;

test.describe('weapons', () => {
  test.beforeEach(async ({ page }) => {
    await startDeterministicMatch(page, 4);
  });

  test('the front cannon fires one ball ahead (GP-02)', async ({ page }) => {
    await page.keyboard.press('Space');
    await advance(page, 100);

    const shots = await projectiles(page);
    expect(shots).toHaveLength(1);
    expect(shots[0]?.x).toBeCloseTo(SHIP_X, 3);
    expect(shots[0]?.y).toBeLessThan(800 - 56);
  });

  test('each broadside fires three parallel balls to its own side (GP-03)', async ({ page }) => {
    await page.keyboard.press('KeyQ');
    await advance(page, 100);
    const left = await projectiles(page);
    expect(left).toHaveLength(3);
    expect(left.every((shot) => (shot.x ?? SHIP_X) < SHIP_X)).toBe(true);
    const [first = 0, second = 0, third = 0] = left
      .map((shot) => shot.y ?? 0)
      .sort((a, b) => a - b);
    expect(second - first).toBeCloseTo(16, 3);
    expect(third - second).toBeCloseTo(16, 3);
    expect(new Set(left.map((shot) => Math.round(shot.x ?? 0))).size).toBe(1);

    await page.keyboard.press('KeyE');
    await advance(page, 100);
    const right = (await projectiles(page)).filter((shot) => (shot.x ?? SHIP_X) > SHIP_X);
    expect(right).toHaveLength(3);
  });

  test('a held trigger waits for the cooldown (GP-17)', async ({ page }) => {
    await page.keyboard.down('Space');
    await advance(page, 300);
    expect(await projectiles(page)).toHaveLength(1);
    await page.keyboard.up('Space');
    // The ball reaches the island about 0.45 s after the shot.
    await advance(page, 300);
    expect(await projectiles(page)).toHaveLength(0);

    // Left broadside: 1.6 s cooldown, balls gone after about 0.83 s.
    await page.keyboard.down('KeyQ');
    await advance(page, 100);
    expect(await projectiles(page)).toHaveLength(3);
    await advance(page, 1000);
    expect(await projectiles(page)).toHaveLength(0);
    await advance(page, 600);
    expect(await projectiles(page)).toHaveLength(3);
    await page.keyboard.up('KeyQ');
  });

  test('an island stops a shot before its range runs out (GP-13)', async ({ page }) => {
    await page.keyboard.press('Space');
    await advance(page, 300);
    expect(await projectiles(page)).toHaveLength(1);
    // 232 px to the island at 520 px/s is about 0.45 s; the 520 px range would last 1 s.
    await advance(page, 300);
    expect(await projectiles(page)).toHaveLength(0);
  });
});
