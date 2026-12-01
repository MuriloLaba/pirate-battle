// E2E 10: the Ranking and Match History read from the mock API, page by page, with loading, empty
// and error states, under the network scenarios of MS-03 to MS-06 (SC-05, SC-06, DA-05).
import { expect, test } from '../fixtures/test';
import { expectNoAxeViolations } from '../support/accessibility';
import { failedRequestErrors, openLog, rankingRows } from '../support/records';
import { openWithTestBridge } from '../support/test-bridge';

test.describe("Captain's Log reads", () => {
  test('the ranking lists the default setup best first, page by page', async ({ page }) => {
    await openWithTestBridge(page);
    await openLog(page, 'Ranking');

    await expect(page.getByText('120 s matches, an enemy every 3 s')).toBeVisible();
    await expect(rankingRows(page)).toHaveCount(5);
    await expect(rankingRows(page).locator('td:first-child')).toHaveText(['1', '2', '3', '4', '5']);
    const scores = await rankingRows(page).locator('td:nth-child(3)').allTextContents();
    expect(scores.map(Number)).toEqual([...scores.map(Number)].sort((a, b) => b - a));
    const pages = page.getByRole('navigation', { name: 'Ranking pages' });
    await expect(pages).toContainText('Page 1 of 4');
    await expectNoAxeViolations(page);

    await pages.getByRole('button', { name: 'Next page' }).click();
    await expect(pages).toContainText('Page 2 of 4');
    await expect(rankingRows(page).locator('td:first-child')).toHaveText([
      '6',
      '7',
      '8',
      '9',
      '10',
    ]);
  });

  test('many pages page through to the last one', async ({ page }) => {
    await openWithTestBridge(page, '/', 'scenario=many-pages');
    await openLog(page, 'Ranking');
    const pages = page.getByRole('navigation', { name: 'Ranking pages' });
    await expect(pages).toContainText('Page 1 of 36');
    for (let step = 0; step < 3; step += 1) {
      await pages.getByRole('button', { name: 'Next page' }).click();
    }
    await expect(pages).toContainText('Page 4 of 36');
    await expect(rankingRows(page).first().locator('td').first()).toHaveText('16');
  });

  test('a slow answer shows loading first', async ({ page }) => {
    await openWithTestBridge(page, '/', 'scenario=slow');
    await openLog(page, 'Ranking');
    await expect(page.getByText('Loading…')).toBeVisible();
    await expect(rankingRows(page)).toHaveCount(5, { timeout: 10_000 });
  });

  test('empty lists say so', async ({ page }) => {
    await openWithTestBridge(page, '/', 'scenario=empty');
    await openLog(page, 'Ranking');
    await expect(page.getByText('No matches with this setup yet.', { exact: false })).toBeVisible();
    await page.getByRole('tab', { name: 'Match History' }).click();
    await expect(page.getByText('No recorded matches yet.', { exact: false })).toBeVisible();
    await expectNoAxeViolations(page);
  });

  test.describe('failures', () => {
    test.use({ expectedConsoleErrors: failedRequestErrors });

    test('a failed ranking read offers Retry while the history still works', async ({ page }) => {
      await openWithTestBridge(page, '/', 'scenario=ranking-down');
      await openLog(page, 'Ranking');
      await expect(page.getByRole('alert')).toHaveText('The ranking could not be loaded.', {
        timeout: 10_000,
      });
      await expect(page.getByRole('button', { name: 'Retry' })).toBeVisible();
      await expectNoAxeViolations(page);

      await page.getByRole('tab', { name: 'Match History' }).click();
      await expect(page.getByText('No recorded matches yet.', { exact: false })).toBeVisible();
    });

    test('a failed history read offers Retry while the ranking still works', async ({ page }) => {
      await openWithTestBridge(page, '/', 'scenario=history-down');
      await openLog(page, 'Match History');
      await expect(page.getByRole('alert')).toHaveText('Your match history could not be loaded.', {
        timeout: 10_000,
      });
      await page.getByRole('tab', { name: 'Ranking' }).click();
      await expect(rankingRows(page)).toHaveCount(5);
    });

    for (const scenario of ['server-error', 'client-error', 'offline']) {
      test(`${scenario} ends in the error state, and the game still starts`, async ({ page }) => {
        await openWithTestBridge(page, '/', `scenario=${scenario}`);
        await openLog(page, 'Ranking');
        await expect(page.getByRole('alert')).toHaveText('The ranking could not be loaded.', {
          timeout: 10_000,
        });
        await page.getByRole('button', { name: 'Main Menu' }).click();
        await page.getByRole('button', { name: 'Play' }).click();
        await expect(page.locator('main[data-match-state="running"]')).toBeVisible({
          timeout: 20_000,
        });
      });
    }

    test('a request that never answers times out into the error state', async ({ page }) => {
      test.setTimeout(45_000);
      await openWithTestBridge(page, '/', 'scenario=timeout');
      await openLog(page, 'Ranking');
      await expect(page.getByText('Loading…')).toBeVisible();
      await expect(page.getByRole('alert')).toHaveText('The ranking could not be loaded.', {
        timeout: 20_000,
      });
    });
  });
});
