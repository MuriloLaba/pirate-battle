// E2E 6: the HUD shows score and time, the match ends on time up or when the player's ship sinks,
// the end freezes everything, and Play Again starts a fresh match. Default match: 120 s.
import { expect, test } from '../fixtures/test';
import { fightBack } from '../support/fight-back';
import {
  advance,
  enemyShips,
  playerShip,
  probe,
  startDeterministicMatch,
} from '../support/test-bridge';

test.describe('match flow', () => {
  test('time up ends the match with the score earned and freezes it (GP-19 to GP-22, GP-25)', async ({
    page,
  }) => {
    // A full 120 s match played decision by decision through the bridge (about 1500 calls).
    test.setTimeout(180_000);
    await startDeterministicMatch(page, 6);
    await expect(page.getByTestId('hud-time')).toHaveText('2:00');
    await expect(page.getByTestId('hud-score')).toHaveText('0');

    await fightBack(page, 119_000);
    await expect(page.locator('main')).toHaveAttribute('data-match-state', 'running');
    await expect(page.getByTestId('hud-time')).toHaveText('0:01');
    await advance(page, 1000);

    await expect(page.locator('main')).toHaveAttribute('data-match-state', 'ended');
    await expect(page.getByRole('heading', { name: 'Battle complete' })).toBeVisible();
    const ended = await probe(page);
    expect(ended?.endReason).toBe('time-up');
    expect(ended?.score).toBeGreaterThan(0);
    await expect(page.getByTestId('final-score')).toHaveText(String(ended?.score));

    const before = await enemyShips(page);
    await page.keyboard.press('KeyQ');
    await advance(page, 5000);
    const after = await probe(page);
    expect(after?.stepCount).toBe(ended?.stepCount);
    expect(after?.score).toBe(ended?.score);
    expect(await enemyShips(page)).toEqual(before);
  });

  test('a sunk player ends the match, and Play Again starts fresh (GP-21, GP-23)', async ({
    page,
  }) => {
    await startDeterministicMatch(page, 5);
    for (let second = 0; second < 120; second += 1) {
      if ((await probe(page))?.phase === 'ended') break;
      await advance(page, 1000);
    }
    expect((await probe(page))?.endReason).toBe('destroyed');
    expect((await playerShip(page)).wrecked).toBe(true);
    await expect(page.getByRole('heading', { name: 'Your ship was sunk' })).toBeVisible();

    await page.getByRole('button', { name: 'Play Again' }).click();
    await expect(page.locator('main')).toHaveAttribute('data-match-state', 'running');
    const fresh = await probe(page);
    expect(fresh).toMatchObject({
      phase: 'running',
      score: 0,
      remainingSeconds: 120,
      stepCount: 0,
    });
    expect(fresh?.entities).toHaveLength(1);
    expect(await playerShip(page)).toMatchObject({ health: 100, wrecked: false });
    await expect(page.getByTestId('hud-time')).toHaveText('2:00');
    await expect(page.locator('canvas.game-canvas')).toHaveCount(1);
  });
});
