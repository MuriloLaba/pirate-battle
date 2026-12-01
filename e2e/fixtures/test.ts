import { test as base, expect } from '@playwright/test';

interface ConsoleGuardOptions {
  /**
   * Console errors a test causes on purpose, such as the browser's own "Failed to load resource"
   * line for a request the test fails. Anything else still fails the test.
   */
  expectedConsoleErrors: readonly RegExp[];
}

/**
 * Base test for every spec. Each test gets a fresh browser context (isolated storage, TE-17) and
 * fails when the page logs a console error or throws an uncaught exception (DL-09).
 */
export const test = base.extend<ConsoleGuardOptions & { consoleGuard: undefined }>({
  expectedConsoleErrors: [[], { option: true }],
  consoleGuard: [
    async ({ page, expectedConsoleErrors }, use) => {
      const problems: string[] = [];
      page.on('console', (message) => {
        if (message.type() !== 'error') return;
        const text = message.text();
        if (expectedConsoleErrors.some((pattern) => pattern.test(text))) return;
        problems.push(`console.error: ${text}`);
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
