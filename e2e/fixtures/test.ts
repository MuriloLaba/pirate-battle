import { test as base, expect } from '@playwright/test';

/**
 * Base test for every spec. Each test gets a fresh browser context (isolated storage, TE-17) and
 * fails when the page logs a console error or throws an uncaught exception (DL-09).
 */
export const test = base.extend<{ consoleGuard: undefined }>({
  consoleGuard: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') problems.push(`console.error: ${message.text()}`);
      });
      page.on('pageerror', (error) => {
        problems.push(`uncaught: ${error.message}`);
      });

      await use(undefined);

      expect(problems, 'the page must not log errors during the flow').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
