import { expect, test } from '../fixtures/test';

test.describe('app shell', () => {
  test('boots the app with the mock API worker active', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('Pirate Battle');
    await expect(page.getByRole('heading', { level: 1, name: 'Pirate Battle' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();

    // MSW must run in the published build too (MS-11).
    const workerScript = await page.evaluate(async () => {
      const registration = await navigator.serviceWorker.getRegistration();
      return registration?.active?.scriptURL ?? null;
    });
    expect(workerScript).toMatch(/\/mockServiceWorker\.js$/);
  });

  test('serves the game assets from the build', async ({ request }) => {
    const response = await request.get('/game-assets/png/default/ships/ship_1.png');

    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toContain('image/png');
  });
});
