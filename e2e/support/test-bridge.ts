// Typed access to the app's test bridge (src/testing/test-bridge.ts) from Playwright.
import type { Page } from '@playwright/test';

import type { EntityProbe, MatchProbe } from '../../src/testing/match-probe';
import type { SoundRecord } from '../../src/testing/recording-sound-player';
import type { TestBridgeApi } from '../../src/testing/test-bridge';

type BridgeWindow = Window & { __pirateBattle: TestBridgeApi };

/** Opens the app with the test bridge; `query` adds parameters, e.g. `scenario=empty`. */
export async function openWithTestBridge(page: Page, path = '/', query = ''): Promise<void> {
  await page.goto(`${path}?test=1${query ? `&${query}` : ''}`);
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

export async function startDeterministicMatch(page: Page, seed: number, query = ''): Promise<void> {
  await openWithTestBridge(page, '/', query);
  await prepareDeterministicMatch(page, seed);
  await page.getByRole('button', { name: 'Play' }).click();
  await page.locator('main[data-match-state="running"]').waitFor({ timeout: 20_000 });
}

/** Holds the keys (KeyboardEvent.code values) while the simulation advances, then releases them. */
export async function holdKeys(
  page: Page,
  codes: readonly string[],
  milliseconds: number,
): Promise<void> {
  for (const code of codes) await page.keyboard.down(code);
  await advance(page, milliseconds);
  for (const code of codes) await page.keyboard.up(code);
}

export async function playerShip(page: Page): Promise<EntityProbe> {
  const ship = (await probe(page))?.entities.find(
    (entity) => entity.kind === 'ship' && entity.faction === 'player',
  );
  if (!ship) throw new Error('No player ship in the match probe.');
  return ship;
}

export async function projectiles(page: Page): Promise<readonly EntityProbe[]> {
  return ((await probe(page))?.entities ?? []).filter((entity) => entity.kind === 'projectile');
}

export async function enemyShips(page: Page): Promise<readonly EntityProbe[]> {
  return ((await probe(page))?.entities ?? []).filter(
    (entity) => entity.kind === 'ship' && entity.faction === 'enemy',
  );
}

/** Every sound the game asked for so far ("play", "loop-start", "loop-stop"), in order. */
export function sounds(page: Page): Promise<readonly SoundRecord[]> {
  return page.evaluate(() => (window as unknown as BridgeWindow).__pirateBattle.sounds());
}
