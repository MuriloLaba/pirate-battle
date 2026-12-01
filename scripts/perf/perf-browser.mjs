// Shared by the performance scripts (P8.1, P8.2): a Chromium with the GPU on, the app opened with
// the test bridge, and a description of the machine for the report (PF-04).
// Functions passed to page.evaluate run in the browser, where these globals exist.
/* global window, document */
import { cpus, release, totalmem } from 'node:os';

import { chromium } from '@playwright/test';

export const baseUrl = process.env.PERF_BASE_URL ?? 'http://localhost:4173';
export const viewport = { width: 1280, height: 720 };

/** Headless Chromium with hardware WebGL where the system allows it. */
export async function launchBrowser() {
  const browser = await chromium.launch({
    headless: process.env.PERF_HEADED !== '1',
    args: ['--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
  });
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on('pageerror', (error) => {
    console.error('page error:', error.message);
  });
  return { browser, context, page };
}

/** Opens the app; with `bridge` the test bridge is on (`?test=1`), which the probe needs. */
export async function openApp(page, { bridge = true } = {}) {
  await page.goto(bridge ? `${baseUrl}/?test=1` : baseUrl);
  if (bridge) await page.waitForFunction(() => '__pirateBattle' in window);
  await page.getByRole('button', { name: 'Play' }).waitFor();
}

/** Sets the match length and spawn time on the Options screen, as a player would. */
export async function setOptions(page, { sessionSeconds, spawnIntervalSeconds }) {
  await page.getByRole('button', { name: 'Options' }).click();
  await page.getByRole('spinbutton', { name: 'Game session time' }).fill(String(sessionSeconds));
  await page
    .getByRole('spinbutton', { name: 'Enemy spawn time' })
    .fill(String(spawnIntervalSeconds));
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByRole('button', { name: 'Main Menu' }).click();
}

export async function startMatch(page) {
  await page.getByRole('button', { name: 'Play' }).click();
  await page.locator('main[data-match-state="running"]').waitFor({ timeout: 30_000 });
}

export function probe(page) {
  return page.evaluate(() => window.__pirateBattle.probe());
}

/** CPU, memory, OS, browser and the WebGL renderer the page got. */
export async function describeMachine(browser, page) {
  const gpu = await page.evaluate(() => {
    const gl = document.createElement('canvas').getContext('webgl2');
    const info = gl?.getExtension('WEBGL_debug_renderer_info');
    return info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : 'unknown';
  });
  return {
    cpu: `${cpus()[0]?.model ?? 'unknown'} (${String(cpus().length)} logical cores)`,
    memoryGb: Math.round(totalmem() / 2 ** 30),
    os: `${process.platform} ${release()}`,
    browser: `Chromium ${browser.version()}${process.env.PERF_HEADED === '1' ? '' : ' (headless)'}`,
    gpu,
    viewport: `${String(viewport.width)} × ${String(viewport.height)}, device pixel ratio 1`,
  };
}

/** Value at the given fraction (0..1) of a sorted copy. */
export function percentile(values, fraction) {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.floor(fraction * sorted.length))];
}
