import { defineConfig, devices } from '@playwright/test';

const PREVIEW_PORT = 4173;
const isCi = Boolean(process.env['CI']);

/**
 * E2E and visual regression run against the optimised build served by `vite preview`, the same
 * bundle that is deployed (DL-03). Projects: Chromium desktop and Chromium mobile (TE-13).
 */
export default defineConfig({
  testDir: 'e2e/specs',
  outputDir: 'test-results',
  snapshotPathTemplate: 'e2e/__screenshots__/{projectName}/{testFilePath}/{arg}{ext}',
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 1 : 0,
  // Every test runs a WebGL stage; more parallel browsers than this starve each other's GPU and
  // Pixi init stalls past the loading timeout.
  workers: isCi ? 2 : 4,
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }], ['list']],
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: 'disabled' },
  },
  use: {
    baseURL: `http://localhost:${PREVIEW_PORT}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'desktop-chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 720 } },
    },
    {
      // Landscape is the supported mobile orientation (D15).
      name: 'mobile-chromium',
      use: { ...devices['Pixel 7 landscape'] },
    },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${PREVIEW_PORT}`,
    url: `http://localhost:${PREVIEW_PORT}`,
    reuseExistingServer: !isCi,
    timeout: 240_000,
  },
});
