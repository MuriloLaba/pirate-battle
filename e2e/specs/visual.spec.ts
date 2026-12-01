// Visual regression (TE-14): the main menu, a stable arena at the start of a match and the result
// screen. Baselines are rendered on Linux by CI (fonts and WebGL differ between systems), so other
// systems skip these tests; `.github/workflows/visual-baselines.yml` regenerates them.
import { expect, test } from '../fixtures/test';
import { finishMatch } from '../support/records';
import { openWithTestBridge, startDeterministicMatch } from '../support/test-bridge';

// VISUAL_ANY_OS=1 runs them anyway, to check locally that a screen renders the same twice.
test.skip(
  process.platform !== 'linux' && !process.env['VISUAL_ANY_OS'],
  'Baselines are rendered on Linux; see visual-baselines.yml',
);

test.describe('visual regression', () => {
  test('main menu', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot('menu.png', { fullPage: true });
  });

  test('stable arena at the start of a match', async ({ page }) => {
    await startDeterministicMatch(page, 4);
    await expect(page.getByTestId('hud-time')).toHaveText('2:00');
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot('arena.png');
  });

  test('result screen', async ({ page }) => {
    await startDeterministicMatch(page, 7);
    await finishMatch(page);
    await expect(page.getByTestId('record-status')).toHaveText('Recorded in the Captain’s Log.');
    await openWithTestBridge(page);
    await page.getByRole('button', { name: 'Last Result' }).click();
    await expect(page.getByTestId('record-status')).toHaveText('Recorded in the Captain’s Log.');
    await page.evaluate(() => document.fonts.ready);
    // The date the match was played changes on every run.
    await expect(page).toHaveScreenshot('result.png', {
      mask: [page.getByText(/^Last match,/)],
    });
  });
});
