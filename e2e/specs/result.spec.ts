// E2E 8 and 9: the result shows score, time played, why the match ended and its record status, and
// it is still there after a reload (SC-04, SC-11); a match left before its end is never recorded
// (SC-10), and moving between screens many times leaves nothing behind.
import { expect, test } from '../fixtures/test';
import { expectNoAxeViolations } from '../support/accessibility';
import { finishMatch, historyRows, openLog, toMainMenu } from '../support/records';
import { openWithTestBridge, probe, startDeterministicMatch } from '../support/test-bridge';

test.describe('result', () => {
  test('shows the result with its record status, and keeps it after a reload (E2E 8)', async ({
    page,
  }) => {
    await startDeterministicMatch(page, 7);
    await finishMatch(page);
    const ended = await probe(page);

    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('heading', { name: 'Your ship was sunk' })).toBeVisible();
    await expect(dialog.getByTestId('final-score')).toHaveText(String(ended?.score));
    await expect(dialog.getByText('Ship sunk')).toBeVisible();
    await expect(dialog.getByTestId('record-status')).toHaveText('Recorded in the Captain’s Log.');
    const timePlayed = await dialog.getByTestId('time-played').textContent();
    await expectNoAxeViolations(page, '.match-dialog');

    // A reload lands on the menu; the last result is kept on this device.
    await openWithTestBridge(page);
    await page.getByRole('button', { name: 'Last Result' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Your ship was sunk' })).toBeVisible();
    await expect(page.getByTestId('final-score')).toHaveText(String(ended?.score));
    await expect(page.getByTestId('time-played')).toHaveText(timePlayed ?? '');
    await expect(page.getByTestId('record-status')).toHaveText('Recorded in the Captain’s Log.');
    await expectNoAxeViolations(page);

    await page.getByRole('button', { name: 'Play Again' }).click();
    await expect(page.locator('main')).toHaveAttribute('data-match-state', 'running', {
      timeout: 20_000,
    });
  });

  test('a match left before its end, or ended by a reload, is not recorded (E2E 9)', async ({
    page,
  }) => {
    await startDeterministicMatch(page, 7);
    await page.getByRole('button', { name: 'Pause' }).click();
    await page.getByRole('button', { name: 'Leave match' }).click();
    await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Last Result' })).toHaveCount(0);

    await page.getByRole('button', { name: 'Play' }).click();
    await expect(page.locator('main[data-match-state="running"]')).toBeVisible({ timeout: 20_000 });
    await openWithTestBridge(page);
    await expect(page.getByRole('button', { name: 'Last Result' })).toHaveCount(0);

    await openLog(page, 'Match History');
    await expect(page.getByText('No recorded matches yet.', { exact: false })).toBeVisible();
    await expect(historyRows(page)).toHaveCount(0);
  });

  test('moving between every screen many times leaves one clean stage (E2E 9)', async ({
    page,
  }) => {
    await openWithTestBridge(page);
    for (let round = 0; round < 3; round += 1) {
      await page.getByRole('button', { name: 'Options' }).click();
      await page.getByRole('button', { name: 'Main Menu' }).click();
      await openLog(page, 'Ranking');
      await page.getByRole('tab', { name: 'Match History' }).click();
      await toMainMenu(page);
      await page.getByRole('button', { name: 'Play' }).click();
      await expect(page.locator('main[data-match-state="running"]')).toBeVisible({
        timeout: 20_000,
      });
      await expect(page.locator('canvas.game-canvas')).toHaveCount(1);
      await page.getByRole('button', { name: 'Pause' }).click();
      await page.getByRole('button', { name: 'Leave match' }).click();
    }
    await expect(page.locator('canvas')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Last Result' })).toHaveCount(0);
  });
});
