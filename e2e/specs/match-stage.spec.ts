import type { Page, Route } from '@playwright/test';

import { expect, test } from '../fixtures/test';
import {
  advance,
  openWithTestBridge,
  prepareDeterministicMatch,
  probe,
} from '../support/test-bridge';

const SPRITES = '**/game-assets/png/**';
const MENU_ART = /\/ui\/(menu|controls)\//;
/** Loading every sprite is network-bound; under parallel test load it can take several seconds. */
const LOADING_TIMEOUT_MS = 20_000;

async function startMatch(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Play' }).click();
}

async function expectMatchRunning(page: Page): Promise<void> {
  await expect(page.locator('main[data-match-state="running"]')).toBeVisible({
    timeout: LOADING_TIMEOUT_MS,
  });
  await expect(page.locator('canvas')).toHaveCount(1);
}

test.describe('match stage', () => {
  test('mounts one canvas and steps the match from the manual clock', async ({ page }) => {
    await openWithTestBridge(page);
    await prepareDeterministicMatch(page, 42);
    await startMatch(page);
    await expectMatchRunning(page);

    await advance(page, 1000);

    expect(await probe(page)).toMatchObject({ seed: 42, phase: 'running', stepCount: 60 });
  });

  test('leaving and starting again quickly leaves exactly one live renderer (AR-08)', async ({
    page,
    context,
  }) => {
    // A leaked host would append its canvas to the stage <div> of a screen that already left, so
    // counting canvases in the document cannot see it. Record every canvas the page creates and
    // count the game canvases still attached to any parent: a destroyed host removes its own.
    await page.addInitScript(() => {
      const created: HTMLCanvasElement[] = [];
      Object.assign(window, { __createdCanvases: created });
      const prototype = Document.prototype as unknown as {
        createElement: (this: Document, ...args: unknown[]) => unknown;
      };
      const original = prototype.createElement;
      prototype.createElement = function (this: Document, ...args: unknown[]) {
        const element = original.apply(this, args);
        if (element instanceof HTMLCanvasElement) created.push(element);
        return element;
      };
    });
    // Hold Pixi's renderer chunk so the first Leave happens while the host is still initialising.
    let heldRendererChunks = 0;
    await context.route(
      /\/assets\/(WebGLRenderer|WebGPURenderer|browserAll)-[^/]*\.js$/,
      async (route) => {
        heldRendererChunks += 1;
        await new Promise((resolve) => setTimeout(resolve, 1000));
        await route.continue();
      },
    );
    await page.goto('/');
    for (let round = 0; round < 3; round += 1) {
      await startMatch(page);
      await page.getByRole('button', { name: 'Leave match' }).click();
    }
    await startMatch(page);
    await expectMatchRunning(page);

    const liveGameCanvases = await page.evaluate(() => {
      const created = (window as unknown as { __createdCanvases: HTMLCanvasElement[] })
        .__createdCanvases;
      return created.filter(
        (canvas) => canvas.classList.contains('game-canvas') && canvas.parentNode !== null,
      ).length;
    });
    expect(heldRendererChunks, 'the renderer chunk must have been held').toBeGreaterThan(0);
    expect(liveGameCanvases).toBe(1);
  });

  test('shows loading progress until every sprite is in (UI-04)', async ({ page, context }) => {
    let requests = 0;
    await context.route(SPRITES, async (route: Route) => {
      requests += 1;
      await new Promise((resolve) => setTimeout(resolve, 150));
      await route.continue();
    });
    await page.goto('/');
    await startMatch(page);

    await expect(page.getByRole('progressbar', { name: 'Loading the fleet…' })).toBeVisible();
    await expectMatchRunning(page);
    await expect(page.getByRole('progressbar')).toHaveCount(0);
    expect(requests, 'the route must see the sprite requests').toBeGreaterThan(0);
  });

  test('a second match reuses the loaded textures (AR-05)', async ({ page, context }) => {
    let requests = 0;
    await context.route(SPRITES, async (route: Route) => {
      // Menu art is the stylesheet's, fetched the first time a state shows (D49); not a texture.
      if (!MENU_ART.test(route.request().url())) requests += 1;
      await route.continue();
    });
    await page.goto('/');
    await startMatch(page);
    await expectMatchRunning(page);
    const firstMatchRequests = requests;

    await page.getByRole('button', { name: 'Pause' }).click();
    await page.getByRole('button', { name: 'Leave match' }).click();
    await startMatch(page);
    await expectMatchRunning(page);

    expect(firstMatchRequests).toBeGreaterThan(0);
    expect(requests).toBe(firstMatchRequests);
  });

  test.describe('with a sprite that fails once', () => {
    test.use({ expectedConsoleErrors: [/Failed to load resource/] });

    test('shows an error with Retry, and Retry loads the match (AR-05)', async ({
      page,
      context,
    }) => {
      let failures = 0;
      let retries = 0;
      await context.route('**/game-assets/png/*/ships/ship_1.png', async (route: Route) => {
        if (failures === 0) {
          failures += 1;
          await route.fulfill({ status: 503, body: 'unavailable' });
          return;
        }
        retries += 1;
        await route.continue();
      });
      await page.goto('/');
      await startMatch(page);

      const alert = page.getByRole('alert');
      await expect(alert).toContainText('could not be loaded', { timeout: LOADING_TIMEOUT_MS });
      await expect(page.locator('main')).toHaveAttribute('data-match-state', 'preparing');

      await alert.getByRole('button', { name: 'Retry' }).click();

      await expectMatchRunning(page);
      expect(failures).toBe(1);
      expect(retries).toBe(1);
    });
  });
});
