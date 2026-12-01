# Requirements traceability matrix

Every requirement of [CHALLENGE.md](CHALLENGE.md) has an ID, an acceptance check and the backlog item(s) in [ROADMAP.md](../planning/ROADMAP.md) that deliver it. A requirement is done only when its acceptance check is verified (by a test where the column says so). Status: `todo`, `wip`, `done`.

ID prefixes: `ST` stack, `GP` gameplay, `SC` screens and options, `AR` PixiJS and architecture, `DA` ranking and history, `MS` MSW, `UI` interface and accessibility, `TE` Playwright, `PF` performance, `DL` delivery.

## ST: Mandatory stack (§1)

| ID    | Requirement                                                      | Acceptance check                                                           | Backlog    | Status |
| ----- | ---------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------- | ------ |
| ST-01 | React for interface and menus                                    | All menus, forms, panels, dialogs are React components                     | P0.1, P4   | todo   |
| ST-02 | TypeScript strict mode                                           | `strict: true` plus `noUncheckedIndexedAccess`; `npm run typecheck` clean  | P0.1       | done   |
| ST-03 | PixiJS renders the game                                          | Arena, ships, projectiles, effects, overhead bars are Pixi display objects | P1.6, P3   | todo   |
| ST-04 | TanStack Query for remote ranking/history state                  | All ranking/history reads and the record write go through Query            | P5.3, P5.4 | todo   |
| ST-05 | Axios as HTTP client                                             | Single Axios instance used by every API call                               | P0.4, P5.1 | todo   |
| ST-06 | MSW mocks the APIs                                               | Handlers serve every endpoint in dev, tests and published build            | P0.4, P6   | todo   |
| ST-07 | Playwright for E2E and visual regression                         | `npm run e2e` runs the suite; baselines versioned                          | P0.5, P7   | wip    |
| ST-08 | Single-player, fully in the browser; gameplay and settings local | No backend besides MSW; options in localStorage                            | P0, P4.4   | todo   |

## GP: Gameplay (§2)

| ID    | Requirement                                                                                             | Acceptance check                 | Backlog          | Status |
| ----- | ------------------------------------------------------------------------------------------------------- | -------------------------------- | ---------------- | ------ |
| GP-01 | Player moves forward and rotates both ways                                                              | E2E 3                            | P2.2             | todo   |
| GP-02 | Front shot fires one projectile                                                                         | E2E 4                            | P2.4             | todo   |
| GP-03 | Side shot fires three parallel projectiles, separate left and right commands                            | E2E 4                            | P2.4             | todo   |
| GP-04 | Limited health reduced by enemy projectiles and Chaser impact                                           | E2E 4, E2E 5                     | P2.6             | todo   |
| GP-05 | Movement limited to visible arena, cannot cross islands                                                 | E2E 3                            | P2.1, P2.3       | todo   |
| GP-06 | Keyboard and touch controls for move, rotate, attacks; simultaneous move and fire; controls shown in UI | E2E 9 (touch), menu instructions | P1.5, P4.3, P4.5 | wip    |
| GP-07 | Chaser pursues, damages on collision, explodes on impact                                                | E2E 5                            | P2.7             | todo   |
| GP-08 | Shooter approaches and fires within attack range                                                        | E2E 5                            | P2.7             | todo   |
| GP-09 | Enemies advance, rotate, take damage, respect island collisions                                         | E2E 5                            | P2.3, P2.7       | todo   |
| GP-10 | Both enemy types appear in a default match                                                              | E2E 5 with default seed          | P2.8             | todo   |
| GP-11 | Enemies spawn every configured interval until match end                                                 | E2E 5 (interval)                 | P2.8             | todo   |
| GP-12 | Spawn points free of obstacles and far enough from player                                               | Unit tests on spawn picker       | P2.8             | todo   |
| GP-13 | Arena has water and at least one island blocking ships and projectiles                                  | E2E 3, E2E 4                     | P2.1, P2.3       | todo   |
| GP-14 | Projectiles respect direction, speed, damage, range or lifetime                                         | Unit + E2E 4                     | P2.5             | todo   |
| GP-15 | Player shots hit enemies; enemy shots hit player (no friendly fire)                                     | Unit (faction filter)            | P2.5             | todo   |
| GP-16 | Each projectile damages once; removed on hit, obstacle, expiry or leaving arena                         | Unit + E2E 4                     | P2.5             | todo   |
| GP-17 | Each weapon respects its cooldown                                                                       | E2E 4                            | P2.4             | todo   |
| GP-18 | Destroyed enemies stop damaging, shooting and colliding                                                 | Unit                             | P2.6             | todo   |
| GP-19 | Match duration configurable between 60 and 180 s of active play                                         | E2E 1, E2E 6                     | P1.2, P2.9       | wip    |
| GP-20 | 1 point per enemy destroyed by player attacks; Chaser self-destruct scores 0                            | E2E 4, E2E 5                     | P2.9             | todo   |
| GP-21 | Match ends on time up or player health zero                                                             | E2E 6                            | P2.9             | todo   |
| GP-22 | End stops movement, attacks, damage, spawns and scoring                                                 | E2E 6                            | P2.9             | todo   |
| GP-23 | Restart creates a fresh match (health, score, timer, entities reset)                                    | E2E 6                            | P2.9, P3.6       | todo   |
| GP-24 | Health shown above player and each enemy                                                                | Visual baseline (arena)          | P3.2             | todo   |
| GP-25 | HUD shows score and remaining time                                                                      | E2E 6                            | P4.5             | todo   |
| GP-26 | Manual pause, and automatic pause on blur or hidden tab                                                 | E2E 7                            | P2.10            | todo   |
| GP-27 | While paused: timer, cooldowns, simulation frozen                                                       | E2E 7                            | P1.4, P2.10      | wip    |
| GP-28 | Resume needs a player action; no movement or shots accumulated during pause                             | E2E 7                            | P1.5, P2.10      | todo   |
| GP-29 | Effects for firing, destruction explosion, visual ship deterioration by health                          | Visual check + baseline          | P3.2, P3.4       | todo   |
| GP-30 | Perceptible feedback for attacks, impacts and damage, arena stays readable                              | Manual review                    | P3.4, P3.5       | todo   |

## SC: Screens and options (§3)

| ID    | Requirement                                                                                            | Acceptance check                | Backlog    | Status |
| ----- | ------------------------------------------------------------------------------------------------------ | ------------------------------- | ---------- | ------ |
| SC-01 | Main menu: Play, Options, control instructions, Ranking and Match History tabs                         | E2E 1, visual baseline          | P4.3       | todo   |
| SC-02 | Options: Game session time and Enemy spawn time with validation, save, persistence after refresh       | E2E 1                           | P4.4       | todo   |
| SC-03 | Match screen: Pixi arena, HUD, controls, pause                                                         | E2E 3                           | P4.5       | todo   |
| SC-04 | Result: total score, time played, end reason, record status, Play Again, Main Menu                     | E2E 8, visual baseline          | P4.6       | todo   |
| SC-05 | Ranking: position, player identity, score, pagination                                                  | E2E 10                          | P5.6       | todo   |
| SC-06 | Match History: date, score, duration, end reason, pagination                                           | E2E 10                          | P5.6       | todo   |
| SC-07 | Typed, central gameplay config covering every listed parameter; balancing needs no system logic change | Code review: one config module  | P1.2       | done   |
| SC-08 | Spawn interval positive with documented limits                                                         | README + unit test on validator | P1.2, P4.4 | wip    |
| SC-09 | Each match uses a config snapshot taken at start                                                       | Unit test                       | P1.2, P2.9 | wip    |
| SC-10 | Reload or leaving combat ends the match; abandoned match not recorded                                  | E2E 9                           | P2.9, P5.4 | todo   |
| SC-11 | Persist options and last completed result locally                                                      | E2E 1, E2E 8                    | P4.4, P4.6 | todo   |
| SC-12 | UI, code identifiers and solution docs in English                                                      | Review                          | all        | todo   |
| SC-13 | Menu visual identity coherent with game assets                                                         | Visual baseline                 | P4.1       | todo   |

## AR: PixiJS and architecture (§4)

| ID    | Requirement                                                                                           | Acceptance check                                       | Backlog    | Status |
| ----- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ---------- | ------ |
| AR-01 | Pixi for arena, ships, projectiles, effects, ship indicators; React for menus, forms, panels, dialogs | Review                                                 | P3, P4     | todo   |
| AR-02 | Separation of game rules, rendering, input and UI state                                               | Lint layer boundaries pass                             | P0.2, P0.3 | wip    |
| AR-03 | Time-based simulation independent of frame rate                                                       | Unit: same result at 30/60/144 Hz                      | P1.4       | done   |
| AR-04 | UI synced without React render each frame                                                             | React Profiler check, documented                       | P1.4, P4.5 | todo   |
| AR-05 | Textures loaded and reused, failures handled before combat starts                                     | E2E 2                                                  | P1.7       | done   |
| AR-06 | Canvas fits screen and pixel density, keeps aspect, input coordinates and arena limits                | E2E 9 (mobile), unit on mapping                        | P1.6       | wip    |
| AR-07 | Listeners, ticker, timers, entities and resources released on exit or restart                         | Memory report (PF-03)                                  | P1.6, P3.6 | wip    |
| AR-08 | Correct init and teardown under React Strict Mode                                                     | Dev runs in Strict Mode; no duplicate canvas or ticker | P1.6       | done   |
| AR-09 | Continuous combat state lives in the simulation                                                       | Review                                                 | P1.3       | done   |
| AR-10 | Movement, combat, collision and enemy rules written by us (no physics engine)                         | Review                                                 | P2         | todo   |
| AR-11 | `ARCHITECTURE.md` describes main decisions                                                            | File complete                                          | P8.3       | todo   |

## DA: Ranking and history (§5)

| ID    | Requirement                                                                                | Acceptance check                 | Backlog    | Status |
| ----- | ------------------------------------------------------------------------------------------ | -------------------------------- | ---------- | ------ |
| DA-01 | Typed contracts: paged ranking sorted by score; record a match; paged player history       | Types shared by client and mocks | P5.1       | todo   |
| DA-02 | Record holds match id, player id, date, score, effective duration, end reason, config used | Contract test                    | P5.1       | todo   |
| DA-03 | Ranking compares matches with the same config; deterministic tie-break                     | Unit test on sorter              | P5.1, P6.1 | todo   |
| DA-04 | Other players are fixtures                                                                 | Fixture file                     | P6.1       | todo   |
| DA-05 | Loading, empty, error, background refresh, cache, invalidation, retries                    | E2E 10                           | P5.3       | todo   |
| DA-06 | Both tabs refresh after recording and when shown again                                     | E2E 11                           | P5.5       | todo   |
| DA-07 | Late responses never overwrite newer data                                                  | E2E 12                           | P5.5       | todo   |
| DA-08 | One history entry and one ranking entry per match; resubmits return existing record        | E2E 12                           | P5.4       | todo   |
| DA-09 | Pending records survive failures and refresh; retry possible                               | E2E 11                           | P5.4       | todo   |
| DA-10 | New match can start while a record is pending                                              | E2E 11                           | P5.4       | todo   |
| DA-11 | API failures never block game, options or combat                                           | E2E 10, E2E 11                   | P5.4       | todo   |

## MS: MSW (§6)

| ID    | Requirement                                                                      | Acceptance check                 | Backlog    | Status |
| ----- | -------------------------------------------------------------------------------- | -------------------------------- | ---------- | ------ |
| MS-01 | Mocks at network layer; contracts, fixtures, handlers shared by dev, tests, demo | One `mocks/` module used by all  | P6.1       | todo   |
| MS-02 | Confirmed records appear in later reads, consistent across both tabs             | E2E 11                           | P6.1       | todo   |
| MS-03 | Scenarios: success, empty lists, many pages                                      | E2E 10                           | P6.2       | todo   |
| MS-04 | Scenarios: slow, variable latency, out-of-order responses                        | E2E 12                           | P6.2       | todo   |
| MS-05 | Scenarios: timeout, connection failure, HTTP 4xx and 5xx                         | E2E 10                           | P6.2       | todo   |
| MS-06 | Scenario: ranking or history read failure                                        | E2E 10                           | P6.2       | todo   |
| MS-07 | Scenario: timeout after a write, recovery without duplicate                      | E2E 12                           | P6.2       | todo   |
| MS-08 | Scenario: API down at match end, record after recovery                           | E2E 11                           | P6.2       | todo   |
| MS-09 | Way to select scenarios and reset initial state                                  | E2E uses it; README documents it | P6.3       | todo   |
| MS-10 | Randomness and latency controlled in tests                                       | Seeded scenarios                 | P6.3       | todo   |
| MS-11 | Mocks work in the published build                                                | Deployed URL check               | P0.4, P8.5 | wip    |
| MS-12 | Confirmed records and pending sends persisted locally                            | E2E 11                           | P5.4, P6.1 | todo   |

## UI: Interface, assets, accessibility (§7)

| ID    | Requirement                                                                          | Acceptance check      | Backlog    | Status |
| ----- | ------------------------------------------------------------------------------------ | --------------------- | ---------- | ------ |
| UI-01 | Provided assets used as visual base; sources and licenses of derived assets included | `CREDITS.md`          | P0.7, P8.4 | todo   |
| UI-02 | Works on desktop and mobile, usable touch controls, no clipping of arena or HUD      | E2E mobile project    | P4.8       | todo   |
| UI-03 | Supported mobile orientation defined; layout adapts to resize without changing rules | E2E 9                 | P4.8       | todo   |
| UI-04 | Visible loading progress for match assets                                            | E2E 2                 | P1.7, P4.5 | wip    |
| UI-05 | Keyboard navigation in menus, visible focus, dialog focus control                    | E2E 1                 | P4.7       | todo   |
| UI-06 | Labels, adequate contrast, accessible error messages                                 | Axe check in E2E      | P4.7       | todo   |
| UI-07 | Score, time and match state exposed semantically, no per-frame announcements         | E2E reads live region | P4.7       | todo   |
| UI-08 | Game keys captured only while gameplay context is active                             | E2E 9                 | P1.5       | wip    |

## TE: Playwright (§8)

| ID    | Requirement                                                                         | Backlog      | Status |
| ----- | ----------------------------------------------------------------------------------- | ------------ | ------ |
| TE-01 | E2E 1: navigation, options validation and persistence                               | P7.2         | todo   |
| TE-02 | E2E 2: asset loading, failures, retry                                               | P7.3         | todo   |
| TE-03 | E2E 3: match start, movement, rotation, arena limits, island collision              | P7.4         | todo   |
| TE-04 | E2E 4: front and side fire, damage, cooldown, score without duplicates              | P7.5         | todo   |
| TE-05 | E2E 5: Chaser and Shooter behaviour, spawn interval                                 | P7.6         | todo   |
| TE-06 | E2E 6: end by time and death, simulation stops, clean restart                       | P7.7         | todo   |
| TE-07 | E2E 7: pause, focus loss, resume without timer drift                                | P7.8         | todo   |
| TE-08 | E2E 8: result display and persistence after refresh                                 | P7.9         | todo   |
| TE-09 | E2E 9: abandon match, repeated navigation, touch controls                           | P7.10        | todo   |
| TE-10 | E2E 10: Ranking and History reads, pagination, loading, empty, error                | P7.11        | todo   |
| TE-11 | E2E 11: record, both tabs refresh, pending recovery after refresh                   | P7.12        | todo   |
| TE-12 | E2E 12: resend after timeout without duplicate; late responses ignored              | P7.13        | todo   |
| TE-13 | Main flows on Chromium desktop and mobile                                           | P7.15        | todo   |
| TE-14 | Visual regression of menu, stable arena, result; versioned baselines                | P7.14        | todo   |
| TE-15 | Seeded scenarios and controlled sim clock; real rules, input, collisions, rendering | P1.8, P7.1   | wip    |
| TE-16 | Combat tests press game controls and check effects                                  | P7.4 to P7.7 | todo   |
| TE-17 | Each test starts from isolated state                                                | P7.1         | todo   |
| TE-18 | HTML report and traces of failures delivered                                        | P0.5, P8.5   | wip    |

## PF: Performance (§9)

| ID    | Requirement                                                                  | Acceptance check              | Backlog    | Status |
| ----- | ---------------------------------------------------------------------------- | ----------------------------- | ---------- | ------ |
| PF-01 | 60 FPS target in optimized build on documented reference machine             | Report                        | P8.1       | todo   |
| PF-02 | Record FPS, p95 frame time and entity count over a 3-minute match            | Report with data              | P8.1       | todo   |
| PF-03 | Memory after 5 start/play/exit cycles, investigate continuous growth         | Heap snapshots in report      | P8.2       | todo   |
| PF-04 | Profiling evidence: hardware, browser, resolution, match config, limitations | `docs/reports/PERFORMANCE.md` | P8.1, P8.2 | todo   |

## DL: Delivery (§10, §11)

| ID    | Requirement                                                                                                                                                                                  | Acceptance check                                                                                                          | Backlog    | Status |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ---------- | ------ |
| DL-01 | Time estimate given before starting                                                                                                                                                          | Estimate written in [ROADMAP.md](../planning/ROADMAP.md) "Estimate"; the owner sends it to Jungle Gaming before P0 starts | P0         | wip    |
| DL-02 | Repo has source, lockfile, assets, mocks, fixtures, tests                                                                                                                                    | Clean checkout check                                                                                                      | P8.5       | todo   |
| DL-03 | Public, working deploy that matches the code and runs the mocks; works on open and reload                                                                                                    | Deployed URL check                                                                                                        | P0.6, P8.5 | wip    |
| DL-04 | README: setup, env vars, controls, gameplay config, network scenarios select and reset, commands, how to reproduce failures                                                                  | File complete                                                                                                             | P8.3       | todo   |
| DL-05 | Scripts for dev, build, preview, lint, typecheck, Playwright                                                                                                                                 | `package.json`                                                                                                            | P0.1       | done   |
| DL-06 | ARCHITECTURE: React/Pixi integration, sim loop, collisions, resources, local persistence, ranking/history integration (contracts, cache, pending recovery), limitations, balancing decisions | File complete                                                                                                             | P8.3       | todo   |
| DL-07 | Test and profiling reports included                                                                                                                                                          | `docs/reports/`                                                                                                           | P8.1, P8.5 | todo   |
| DL-08 | Runs from a clean checkout with no private services                                                                                                                                          | CI from scratch                                                                                                           | P0.6       | wip    |
| DL-09 | No unhandled console errors during expected flows                                                                                                                                            | E2E fixture fails on console error                                                                                        | P7.1       | wip    |
