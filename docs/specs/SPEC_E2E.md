# SPEC: Playwright coverage (P7)

Status: written and implemented in one pass at the owner's request to finish the backlog. It was not approved before implementation, unlike the rule in [AGENTS.md](../process/AGENTS.md). Review it with the pull request.

## What the evaluator sees

`npm run e2e` builds the app, serves it with `vite preview` and runs every spec on Chromium desktop (1280 × 720) and Chromium mobile (Pixel 7 landscape). The HTML report and failure traces are written to `playwright-report/` and `test-results/`; CI uploads both as an artifact.

## The 12 challenge areas

| Area | Challenge text (summary)                                                   | Spec and tests                                                                                                                                                      |
| ---- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Navigation, options validation and persistence                             | `menus.spec.ts`: menu, keyboard order, option errors, saved options reach the next match, mute kept, Captain's Log tabs, captain name                               |
| 2    | Asset loading, failures, retry                                             | `match-stage.spec.ts`: loading progress, a failed sprite shows Retry and Retry loads the match, textures reused; `app-shell.spec.ts`: assets served by the build    |
| 3    | Match start, movement, rotation, arena limits, island collision            | `match-stage.spec.ts` (start, one canvas), `movement.spec.ts` (forward, both turns, move and turn together, island, edge, coasting, real-time keys)                 |
| 4    | Front and side fire, damage, cooldown, score without duplicates            | `weapons.spec.ts` (front, both broadsides, cooldown, islands stop shots), `scoring.spec.ts` (shots damage enemies, the score never runs ahead of enemies destroyed) |
| 5    | Chaser and Shooter behaviour, spawn interval                               | `enemies.spec.ts`: a Chaser then a Shooter one interval apart, both sail at the player and hurt it, rams sink the Chaser                                            |
| 6    | End by time and by death, simulation stops, clean restart                  | `match-flow.spec.ts`: time up with points, frozen after the end; sunk player; Play Again starts fresh                                                               |
| 7    | Pause, focus loss, resume without timer drift                              | `pause.spec.ts`: Escape and P, keys pressed while paused, focus loss, hidden tab; `match-ui.spec.ts`: pause dialog focus trap                                       |
| 8    | Result and its persistence after refresh                                   | `result.spec.ts`: result with record status, Last Result after a reload                                                                                             |
| 9    | Abandon, repeated navigation, touch controls                               | `result.spec.ts`: leaving or reloading records nothing, three rounds through every screen; `match-ui.spec.ts`: touch buttons, holding two at once, portrait pause   |
| 10   | Ranking and Match History reads, paging, loading, empty, error             | `captains-log.spec.ts`: order and paging, many pages, slow, empty, ranking-down, history-down, 500, 400, offline, timeout                                           |
| 11   | Record, both tabs refresh, pending recovery after refresh                  | `recording.spec.ts`: recorded match in both tabs, cached tabs refresh, outage then reload then recovery through the Options panel                                   |
| 12   | Resend after timeout without duplicates; late answers never overwrite data | `recording.spec.ts`: `write-timeout` keeps one history entry with two `PUT`s to the same URL; `out-of-order` keeps page 2 when page 1 answers late                  |

Visual regression (TE-14) is `visual.spec.ts`: the main menu, the arena at the start of a seeded match and the last result screen, per project.

## Decisions

1. **Real controls, controlled time.** Tests press the real keys and buttons; the bridge (`?test=1`) only fixes the seed, steps the manual clock and reads a frozen probe (D19, TE-15, TE-16). Recommended and kept.
2. **Network scenarios by URL.** A test opens the app with `?scenario=<id>`; the scenario is stored in that test's own browser context, which Playwright creates fresh for every test (TE-17).
3. **Expected console errors are named.** Failure scenarios allow only the browser's "Failed to load resource" line through `expectedConsoleErrors`; any other console error or uncaught exception still fails the test (DL-09).
4. **Visual baselines come from Linux.** Fonts and WebGL output differ between systems, so `visual.spec.ts` runs only on Linux (CI) unless `VISUAL_ANY_OS=1`. `.github/workflows/visual-baselines.yml` renders new baselines (Actions tab, or a commit message with `[update-baselines]`) and uploads them; they are committed under `e2e/__screenshots__/`. The result screenshot masks the date line.
5. **Both projects run every spec.** Only the touch tests skip the desktop project. The mobile project presses keys too (Playwright sends them to the emulated phone), so every flow, including the Captain's Log and recording, runs on mobile as well (TE-13).

## Out of scope

- Browsers other than Chromium.
- Real devices: multi-touch on a phone is tested through pointer events, not with fingers.
