// Steps shared by the Captain's Log specs (E2E 8 to 12).
import type { Page } from '@playwright/test';

import { expect } from '../fixtures/test';
import { advance } from './test-bridge';

/** The browser's own line for a request the mock API fails on purpose. */
export const failedRequestErrors = [/Failed to load resource/];

/** Runs the match to its end: longer than any session, so it ends by time or by sinking. */
export async function finishMatch(page: Page): Promise<void> {
  await advance(page, 185_000);
  await expect(page.locator('main')).toHaveAttribute('data-match-state', 'ended');
}

/** From the menu, opens a tab of the Captain's Log. */
export async function openLog(page: Page, tab: 'Ranking' | 'Match History'): Promise<void> {
  await page
    .getByRole('navigation', { name: "Captain's Log" })
    .getByRole('button', { name: tab })
    .click();
  await expect(page.getByRole('heading', { level: 1, name: "Captain's Log" })).toBeVisible();
}

/** From the result or the Captain's Log, back to the main menu. */
export async function toMainMenu(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Main Menu' }).click();
  await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();
}

export const historyRows = (page: Page) => page.getByTestId('history-table').locator('tbody tr');
export const rankingRows = (page: Page) => page.getByTestId('ranking-table').locator('tbody tr');
