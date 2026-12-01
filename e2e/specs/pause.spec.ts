// E2E 7: the match pauses on the pause keys, on window blur and on a hidden tab; while paused the
// timer, cooldowns and simulation are frozen; only the player resumes it, and nothing pressed
// during the pause is played afterwards.
import { expect, test } from '../fixtures/test';
import { advance, probe, projectiles, startDeterministicMatch } from '../support/test-bridge';

async function stepCount(page: Parameters<typeof probe>[0]): Promise<number> {
  return (await probe(page))?.stepCount ?? -1;
}

test.describe('pause', () => {
  test.beforeEach(async ({ page }) => {
    await startDeterministicMatch(page, 7);
    await advance(page, 500);
  });

  test('Escape pauses and freezes the match; P resumes it (GP-26, GP-27)', async ({ page }) => {
    await page.keyboard.press('Escape');
    await expect(page.locator('main')).toHaveAttribute('data-match-state', 'paused');
    await expect(page.getByRole('dialog', { name: 'Paused' })).toBeVisible();

    const frozenAt = await stepCount(page);
    await advance(page, 3000);
    expect(await stepCount(page)).toBe(frozenAt);
    await expect(page.getByTestId('hud-time')).toHaveText('2:00');

    await page.keyboard.press('KeyP');
    await expect(page.locator('main')).toHaveAttribute('data-match-state', 'running');
    await advance(page, 1000);
    expect(await stepCount(page)).toBe(frozenAt + 60);
  });

  test('keys pressed while paused do nothing after resuming (GP-28)', async ({ page }) => {
    await page.keyboard.press('Escape');
    await page.keyboard.press('KeyQ');
    await page.keyboard.press('KeyE');
    await page.getByRole('button', { name: 'Resume' }).click();
    await advance(page, 200);
    expect(await projectiles(page)).toHaveLength(0);
  });

  test('losing focus pauses, and getting it back does not resume (GP-26, GP-28)', async ({
    page,
  }) => {
    await page.evaluate(() => {
      window.dispatchEvent(new Event('blur'));
    });
    await expect(page.getByText('Paused because the game lost focus.')).toBeVisible();
    await page.evaluate(() => {
      window.dispatchEvent(new Event('focus'));
    });
    const frozenAt = await stepCount(page);
    await advance(page, 2000);
    expect(await stepCount(page)).toBe(frozenAt);
    await expect(page.locator('main')).toHaveAttribute('data-match-state', 'paused');

    await page.getByRole('button', { name: 'Resume' }).click();
    await expect(page.locator('main')).toHaveAttribute('data-match-state', 'running');
  });

  test('a hidden tab pauses the match (GP-26)', async ({ page }) => {
    await page.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', {
        configurable: true,
        get: () => 'hidden',
      });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await expect(page.getByText('Paused while the game was out of sight.')).toBeVisible();
    await expect(page.locator('main')).toHaveAttribute('data-match-state', 'paused');
  });
});
