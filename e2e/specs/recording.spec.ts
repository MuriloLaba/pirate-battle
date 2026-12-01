// E2E 11 and 12: a finished match is recorded and shows in both tabs; a record the API could not
// take waits on this device, survives a reload and goes out once the API is back; a resend after a
// timeout never makes a second entry; and a late answer never replaces the page on screen
// (DA-06 to DA-10, MS-02, MS-07 to MS-09, MS-12).
import { expect, test } from '../fixtures/test';
import {
  failedRequestErrors,
  finishMatch,
  historyRows,
  openLog,
  rankingRows,
  toMainMenu,
} from '../support/records';
import { openWithTestBridge, startDeterministicMatch } from '../support/test-bridge';

test.describe('recording', () => {
  test('a finished match shows in the ranking and the history (E2E 11)', async ({ page }) => {
    await startDeterministicMatch(page, 7, 'scenario=empty');
    await finishMatch(page);
    await expect(page.getByTestId('record-status')).toHaveText('Recorded in the Captain’s Log.');
    await toMainMenu(page);

    await openLog(page, 'Ranking');
    await expect(rankingRows(page)).toHaveCount(1);
    await expect(rankingRows(page).first()).toContainText('You');
    await page.getByRole('tab', { name: 'Match History' }).click();
    await expect(historyRows(page)).toHaveCount(1);
    await expect(historyRows(page).first()).toContainText('Ship sunk');
  });

  test('both tabs refresh when a record is saved while they are cached (E2E 11)', async ({
    page,
  }) => {
    await openWithTestBridge(page, '/', 'scenario=empty');
    await openLog(page, 'Match History');
    await expect(page.getByText('No recorded matches yet.', { exact: false })).toBeVisible();
    await page.getByRole('tab', { name: 'Ranking' }).click();
    await expect(page.getByText('No matches with this setup yet.', { exact: false })).toBeVisible();
    await toMainMenu(page);

    await page.evaluate(() => {
      const bridge = (
        window as unknown as {
          __pirateBattle: { setSeed(s: number): void; useManualClock(): void };
        }
      ).__pirateBattle;
      bridge.setSeed(7);
      bridge.useManualClock();
    });
    await page.getByRole('button', { name: 'Play' }).click();
    await expect(page.locator('main[data-match-state="running"]')).toBeVisible({ timeout: 20_000 });
    await finishMatch(page);
    await expect(page.getByTestId('record-status')).toHaveText('Recorded in the Captain’s Log.');
    await toMainMenu(page);

    await openLog(page, 'Match History');
    await expect(historyRows(page)).toHaveCount(1);
    await page.getByRole('tab', { name: 'Ranking' }).click();
    await expect(rankingRows(page)).toHaveCount(1);
  });

  test.describe('with the API down', () => {
    test.use({ expectedConsoleErrors: failedRequestErrors });

    test('a record waits on this device, survives a reload and goes out once the API is back (E2E 11)', async ({
      page,
    }) => {
      await startDeterministicMatch(page, 7, 'scenario=outage');
      await finishMatch(page);
      const status = page.getByTestId('record-status');
      await expect(status).toContainText('Not recorded yet', { timeout: 10_000 });
      await expect(page.getByRole('button', { name: 'Retry' })).toBeVisible();

      // A new match can start while the record waits (DA-10).
      await page.getByRole('button', { name: 'Play Again' }).click();
      await expect(page.locator('main')).toHaveAttribute('data-match-state', 'running');
      await page.getByRole('button', { name: 'Pause' }).click();
      await page.getByRole('button', { name: 'Leave match' }).click();

      // A reload keeps it pending; the API is still down.
      await openWithTestBridge(page);
      await openLog(page, 'Match History');
      await expect(page.getByTestId('pending-records')).toContainText('1 match not recorded yet', {
        timeout: 10_000,
      });
      await toMainMenu(page);

      // The API comes back: switching the scenario reloads, and the outbox sends the record.
      await page.getByRole('button', { name: 'Options' }).click();
      await page.getByRole('combobox', { name: 'Scenario' }).selectOption('success');
      await page.getByRole('button', { name: 'Apply Scenario' }).click();
      await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();
      await openLog(page, 'Match History');
      await expect(historyRows(page)).toHaveCount(1);
      await expect(page.getByTestId('pending-records')).toHaveCount(0);
      await page.getByRole('tab', { name: 'Ranking' }).click();
      await toMainMenu(page);
      await page.getByRole('button', { name: 'Last Result' }).click();
      await expect(page.getByTestId('record-status')).toHaveText('Recorded in the Captain’s Log.');
    });
  });

  test('a resend after a timeout keeps a single entry (E2E 12)', async ({ page }) => {
    const puts: string[] = [];
    page.on('request', (request) => {
      if (request.method() === 'PUT') puts.push(request.url());
    });
    await startDeterministicMatch(page, 7, 'scenario=write-timeout');
    await finishMatch(page);
    await expect(page.getByTestId('record-status')).toHaveText('Recording in the Captain’s Log…');
    await expect(page.getByTestId('record-status')).toHaveText('Recorded in the Captain’s Log.', {
      timeout: 15_000,
    });
    expect(puts.length).toBeGreaterThanOrEqual(2);
    expect(new Set(puts).size).toBe(1);

    await toMainMenu(page);
    await openLog(page, 'Match History');
    await expect(historyRows(page)).toHaveCount(1);
  });

  test('a late answer for an older page never replaces the page on screen (E2E 12)', async ({
    page,
  }) => {
    await openWithTestBridge(page, '/', 'scenario=out-of-order');
    await openLog(page, 'Ranking');
    const pages = page.getByRole('navigation', { name: 'Ranking pages' });
    await expect(rankingRows(page)).toHaveCount(5, { timeout: 10_000 });

    // Showing the tab again refetches page 1 slowly; page 2 answers first.
    await page.getByRole('tab', { name: 'Match History' }).click();
    await page.getByRole('tab', { name: 'Ranking' }).click();
    await expect(page.getByText('Refreshing…')).toBeVisible();
    await pages.getByRole('button', { name: 'Next page' }).click();
    await expect(pages).toContainText('Page 2 of 4');
    const pageTwo = ['6', '7', '8', '9', '10'];
    await expect(rankingRows(page).locator('td:first-child')).toHaveText(pageTwo);

    // Page 1's answer lands now; page 2 stays.
    await page.waitForTimeout(2000);
    await expect(pages).toContainText('Page 2 of 4');
    await expect(rankingRows(page).locator('td:first-child')).toHaveText(pageTwo);
  });
});
