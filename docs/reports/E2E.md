# End-to-end test report

The Playwright HTML report of a full CI run is kept in [playwright/index.html](playwright/index.html). Open it in a browser, or run `npx playwright show-report docs/reports/playwright`.

| Item     | Value                                                                                                             |
| -------- | ----------------------------------------------------------------------------------------------------------------- |
| Run      | GitHub Actions, CI run 46653918488, 2026-12-01, branch `feat/e2e-coverage`                                        |
| System   | ubuntu-latest, Chromium from `npx playwright install --with-deps chromium`                                        |
| Projects | `desktop-chromium` (1280 × 720) and `mobile-chromium` (Pixel 7 landscape)                                         |
| Result   | 120 passed, 2 skipped (the touch-only tests on desktop), 0 failed, 0 flaky, in 5.6 minutes with 2 workers         |
| Visual   | 6 screenshots compared with the committed Linux baselines: menu, stable arena and result, on both projects        |
| Console  | Every test fails on an unexpected console error or uncaught exception (`e2e/fixtures/test.ts`); none was reported |

Each CI run uploads its own report and the traces of failed tests as the `playwright-report` artifact, kept 14 days. Locally, `npm run e2e` writes the report to `playwright-report/` and failure traces to `test-results/`. Which test covers which challenge area is in [SPEC_E2E.md](../specs/SPEC_E2E.md).

## Clean checkout (DL-08, P8.5)

On 2026-12-01 a fresh `git clone` of `feat/delivery` on the reference machine (Windows 11, Node 24) ran `npm ci`, `typecheck`, `lint`, `format:check`, `test` (291 passed) and `build` without errors and without any private service or environment variable. Its Playwright run (`CI=1 npm run e2e`) passed 113 tests, skipped 8 (the touch-only tests on desktop and the Linux-only visual spec) and found one flaky test: the outage recovery in `recording.spec.ts` failed once and passed on retry.

Its trace showed a race. Applying a scenario switched the old page to `success` before the reload, so an outbox retry still in flight could store the record from the old page while the new page had already read an empty history. The fix closes the old page's mock API before the reload (D56). After it, that test passed 20 times in a row (`--repeat-each=10` on both projects).
