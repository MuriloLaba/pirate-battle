// Typed access to the app's test bridge (src/testing/test-bridge.ts) from Playwright.
import type { Page } from '@playwright/test';

import type { MatchProbe } from '../../src/testing/match-probe';
import type { TestBridgeApi } from '../../src/testing/test-bridge';

type BridgeWindow = Window & { __pirateBattle: TestBridgeApi };

export async function openWithTestBridge(page: Page, path = '/'): Promise<void> {
  await page.goto(`${path}?test=1`);
  await page.waitForFunction(() => '__pirateBattle' in window);
}

export async function prepareDeterministicMatch(page: Page, seed: number): Promise<void> {
  await page.evaluate((value) => {
    const bridge = (window as unknown as BridgeWindow).__pirateBattle;
    bridge.setSeed(value);
    bridge.useManualClock();
  }, seed);
}

export async function advance(page: Page, milliseconds: number): Promise<void> {
  await page.evaluate((value) => {
    (window as unknown as BridgeWindow).__pirateBattle.advance(value);
  }, milliseconds);
}

export function probe(page: Page): Promise<MatchProbe | null> {
  return page.evaluate(() => (window as unknown as BridgeWindow).__pirateBattle.probe());
}
