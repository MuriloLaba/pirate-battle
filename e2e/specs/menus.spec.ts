// Menus (SC-01, SC-02, SC-08, SC-09, SC-11, UI-05): the main menu, Options with its checks, saving
// on this device, the saved options reaching the next match, and the Captain's Log tabs.
import { expect, test } from '../fixtures/test';
import { expectNoAxeViolations } from '../support/accessibility';
import { openWithTestBridge } from '../support/test-bridge';

test.describe('menus', () => {
  test('the main menu offers play, options, controls, sound and the log', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1, name: 'Pirate Battle' })).toBeVisible();
    const mainMenu = page.getByRole('navigation', { name: 'Main menu' });
    await expect(mainMenu.getByRole('button')).toHaveText(['Play', 'Options']);
    const log = page.getByRole('navigation', { name: "Captain's Log" });
    await expect(log.getByRole('button')).toHaveText(['Ranking', 'Match History']);
    await expect(page.getByRole('table', { name: 'Controls' })).toContainText('Fire front cannon');
    await expect(page.getByRole('button', { name: 'Sound on' })).toBeVisible();
    await expect(page.getByRole('img', { name: 'Jungle Gaming' })).toBeVisible();
    await expectNoAxeViolations(page);
  });

  test('the menu names a mock network scenario that fails on purpose (MS-09)', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();
    await expect(page.getByTestId('mock-network-notice')).toHaveCount(0);

    await page.goto('/?scenario=offline');
    const notice = page.getByTestId('mock-network-notice');
    await expect(notice).toContainText('Mock network: Connection failure.');
    // Short phone screens leave it out for room; Options still names the scenario there.
    if (isMobile) await expect(notice).toBeHidden();
    else await expect(notice).toBeVisible();
  });

  test('the keyboard reaches every menu action in order', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();

    const reached: string[] = [];
    for (let step = 0; step < 5; step += 1) {
      await page.keyboard.press('Tab');
      reached.push(await page.evaluate(() => document.activeElement?.textContent ?? ''));
    }
    expect(reached).toEqual(['Play', 'Options', 'Ranking', 'Match History', 'Sound on']);

    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { level: 1, name: 'Options' })).toBeVisible();
  });

  test('Options explains a value it cannot take and will not save it', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Options' }).click();

    const session = page.getByRole('spinbutton', { name: 'Game session time' });
    await expect(session).toHaveValue('120');
    await expect(session).toHaveAccessibleDescription('60 s to 180 s, in steps of 10 s');

    await expectNoAxeViolations(page);
    await session.fill('65');
    await expect(session).toHaveAttribute('aria-invalid', 'true');
    await expect(session).toHaveAccessibleDescription(
      'Use steps of 10 s, such as 60 s, 70 s or 80 s. 60 s to 180 s, in steps of 10 s',
    );
    const save = page.getByRole('button', { name: 'Save' });
    await expect(save).toBeDisabled();
    await expect(save).toHaveAccessibleDescription('Save turns on once both values are allowed.');
    await expect(page.getByText('Save turns on once both values are allowed.')).toBeVisible();

    await session.fill('500');
    await expect(page.getByRole('alert')).toHaveText('Too high. Allowed: 60 s to 180 s.');
    await expect(page.getByRole('alert')).toBeVisible();
    await session.fill('');
    await expect(page.getByRole('alert')).toHaveText('Enter a number of seconds, 60 s to 180 s.');

    // The steppers bring it back within the limits.
    await page.getByRole('button', { name: 'More game session time' }).click();
    await expect(session).toHaveValue('130');
    await expect(page.getByRole('button', { name: 'Save' })).toBeEnabled();
  });

  test('saved options outlive a reload and set the next match', async ({ page }) => {
    await openWithTestBridge(page);
    await page.getByRole('button', { name: 'Options' }).click();

    await page.getByRole('spinbutton', { name: 'Game session time' }).fill('90');
    const spawn = page.getByRole('spinbutton', { name: 'Enemy spawn time' });
    await page.getByRole('button', { name: 'Less enemy spawn time' }).click();
    await expect(spawn).toHaveValue('2.5');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText('Options saved. New matches use them.')).toBeVisible();

    // A reload lands on the menu, with the options kept on this device.
    await openWithTestBridge(page);
    await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();
    await page.getByRole('button', { name: 'Options' }).click();
    await expect(page.getByRole('spinbutton', { name: 'Game session time' })).toHaveValue('90');
    await expect(spawn).toHaveValue('2.5');

    await page.getByRole('button', { name: 'Main Menu' }).click();
    await page.getByRole('button', { name: 'Play' }).click();
    await page.locator('main[data-match-state="running"]').waitFor({ timeout: 20_000 });
    await expect(page.getByText('1:30')).toBeVisible();
  });

  test('a muted game stays muted after a reload', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Sound on' }).click();
    await expect(page.getByRole('button', { name: 'Sound off' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await page.reload();
    await expect(page.getByRole('button', { name: 'Sound off' })).toBeVisible();
  });

  test("the Captain's Log opens on the chosen tab and switches with the arrows", async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Match History' }).click();

    await expect(page.getByRole('heading', { level: 1, name: "Captain's Log" })).toBeVisible();
    const history = page.getByRole('tab', { name: 'Match History' });
    await expect(history).toHaveAttribute('aria-selected', 'true');

    await history.focus();
    await page.keyboard.press('ArrowRight');
    const ranking = page.getByRole('tab', { name: 'Ranking' });
    await expect(ranking).toHaveAttribute('aria-selected', 'true');
    await expect(ranking).toBeFocused();
    await expect(page.getByRole('tabpanel')).toContainText('120 s matches, an enemy every 3 s');
    await expectNoAxeViolations(page);

    await page.getByRole('button', { name: 'Main Menu' }).click();
    await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();
  });

  test('the captain name is checked, saved and kept after a reload', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Options' }).click();
    const name = page.getByRole('textbox', { name: 'Captain name' });
    await expect(name).toHaveValue(/^Captain [0-9A-F]{4}$/);

    await name.fill('x');
    await expect(page.getByRole('alert')).toHaveText('Use at least 2 characters.');
    await expect(page.getByRole('button', { name: 'Rename' })).toBeDisabled();
    await name.fill('Anne <Bonny>');
    await expect(page.getByRole('alert')).toContainText('Use letters, digits, spaces');
    await name.fill('Anne Bonny');
    await page.getByRole('button', { name: 'Rename' }).click();
    await expect(page.getByText('Name saved. Your next matches use it.')).toBeVisible();
    await expectNoAxeViolations(page);

    await page.reload();
    await page.getByRole('button', { name: 'Match History' }).click();
    await expect(page.getByText('Matches of Anne Bonny on this device')).toBeVisible();
  });
});
