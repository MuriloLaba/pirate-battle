// The match screen's React layers (SC-03, GP-06, UI-02 to UI-07): the HUD, the announcer, dialog
// focus, touch controls held with real pointer events, and the portrait pause on touch screens.
import type { Page } from '@playwright/test';

import { expect, test } from '../fixtures/test';
import { expectNoAxeViolations } from '../support/accessibility';
import { advance, playerShip, projectiles, startDeterministicMatch } from '../support/test-bridge';

/** Presses a touch button with a finger that stays down until `lift` is called. */
async function touchDown(page: Page, action: string, pointerId: number) {
  const button = page.locator(`.touch-button[data-action="${action}"]`);
  await button.dispatchEvent('pointerdown', { pointerId, pointerType: 'touch', isPrimary: true });
  return () =>
    button.dispatchEvent('pointerup', { pointerId, pointerType: 'touch', isPrimary: true });
}

test.describe('match screen', () => {
  test('the HUD shows health, score and time, and announces the start (UI-07)', async ({
    page,
  }) => {
    await startDeterministicMatch(page, 3);
    const hud = page.getByRole('region', { name: 'Match status' });
    await expect(hud.getByTestId('hud-health')).toHaveText('100 / 100');
    await expect(hud.getByTestId('hud-score')).toHaveText('0');
    await expect(hud.getByTestId('hud-time')).toHaveText('2:00');
    await expect(hud.getByRole('term')).toHaveText(['Health', 'Score', 'Time left']);
    await expect(page.getByTestId('match-announcer')).toHaveText('The battle has begun.');

    // The clock ticks in the HUD, never in the live region.
    await advance(page, 3000);
    await expect(hud.getByTestId('hud-time')).toHaveText('1:57');
    await expect(page.getByTestId('match-announcer')).toHaveText('The battle has begun.');
    await expectNoAxeViolations(page);
  });

  test('the pause dialog keeps focus inside and passes axe (UI-05, UI-06)', async ({ page }) => {
    await startDeterministicMatch(page, 3);
    await page.getByRole('button', { name: 'Pause' }).click();
    const dialog = page.getByRole('dialog', { name: 'Paused' });
    await expect(dialog).toBeFocused();

    const reached: string[] = [];
    for (let step = 0; step < 4; step += 1) {
      await page.keyboard.press('Tab');
      reached.push(await page.evaluate(() => document.activeElement?.textContent ?? ''));
    }
    expect(reached).toEqual(['Resume', 'Leave match', 'Sound on', 'Resume']);
    await page.keyboard.press('Shift+Tab');
    await expect(page.getByRole('button', { name: 'Sound on' })).toBeFocused();
    await expectNoAxeViolations(page);

    await page.getByRole('button', { name: 'Resume' }).click();
    await expect(page.getByTestId('match-announcer')).toHaveText('Battle resumed.');
  });

  test('touch controls are for touch screens only', async ({ page, isMobile }) => {
    await startDeterministicMatch(page, 3);
    const helm = page.getByRole('group', { name: 'Helm' });
    if (isMobile) await expect(helm).toBeVisible();
    else await expect(helm).toBeHidden();
  });
});

test.describe('touch controls (GP-06, UI-02)', () => {
  test.skip(({ isMobile }) => !isMobile, 'touch screens only');

  test('a held button sails while another fires, and lifting stops it', async ({ page }) => {
    await startDeterministicMatch(page, 3);
    const start = await playerShip(page);

    const liftForward = await touchDown(page, 'sail-forward', 11);
    await advance(page, 500);
    const liftFire = await touchDown(page, 'fire-front', 12);
    await advance(page, 50);
    await liftFire();
    expect((await projectiles(page)).length).toBeGreaterThan(0);
    await advance(page, 500);
    await liftForward();
    const sailed = await playerShip(page);
    const speedAtLift = sailed.speed ?? 0;
    expect(
      Math.hypot((sailed.x ?? 0) - (start.x ?? 0), (sailed.y ?? 0) - (start.y ?? 0)),
    ).toBeGreaterThan(20);

    // Released: the ship slows down and the held look goes away.
    await expect(page.locator('.touch-button[data-action="sail-forward"]')).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    await advance(page, 3000);
    expect((await playerShip(page)).speed ?? 0).toBeLessThan(speedAtLift);
  });

  test('turning upright pauses the match with a prompt to turn back (UI-03)', async ({ page }) => {
    await startDeterministicMatch(page, 3);
    const size = page.viewportSize();
    if (!size) throw new Error('No viewport');
    await page.setViewportSize({ width: size.height, height: size.width });
    await expect(page.locator('main')).toHaveAttribute('data-match-state', 'paused');
    await expect(page.getByText('Turn your device sideways to keep playing.')).toBeVisible();

    await page.setViewportSize(size);
    await page.getByRole('button', { name: 'Resume' }).click();
    await expect(page.locator('main')).toHaveAttribute('data-match-state', 'running');
    await expect(page.getByRole('group', { name: 'Cannons' })).toBeVisible();
  });
});
