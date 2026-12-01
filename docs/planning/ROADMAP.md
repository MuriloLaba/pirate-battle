# Roadmap and project state

The working board: what the challenge asks, what exists, what is missing and in what order to build it. Read this before picking a task and update it when you start and finish one. Requirements and their IDs are in [REQUIREMENTS.md](../challenge/REQUIREMENTS.md); game design and default numbers in [GDD.md](GDD.md); how to work in [AGENTS.md](../process/AGENTS.md).

Last update: 2026-12-01 (every backlog item is built, on stacked branches up to `feat/delivery`; what is left needs the owner: see section 4. The repository is public. Vercel: `main` deploys to https://pirate-battle-chi.vercel.app, PRs get previews behind a Vercel login.)

Legend: ✅ done · 🟡 partial · ✅ not started · 🔒 waits on another item. Size: S (half a day or less), M (about a day), L (more than a day, needs a short spec).

## 1. Estimate

The challenge asks for an estimate before starting (DL-01). **Estimate: 16 working days of focused work (about 3½ calendar weeks), with a 20% margin to 19 days.** It includes the full Playwright suite, the performance report and the deploy.

| Phase | Scope                                                                                    |   Days |
| ----- | ---------------------------------------------------------------------------------------- | -----: |
| P0    | Foundation: scaffold, tooling, CI, deploy, MSW boot, asset pipeline                      |      1 |
| P1    | Engine core: config, world, loop, clock, input, Pixi stage, assets, instrumentation      |      2 |
| P2    | Gameplay rules: movement, collision, weapons, projectiles, enemies, spawns, match, pause |      3 |
| P3    | Rendering and feedback: arena, ships, bars, effects, audio                               |    1.5 |
| P4    | Screens and UI: UI kit, menus, options, HUD, result, touch, a11y, responsive             |      2 |
| P5    | Ranking and history: contracts, Axios, Query, outbox, Captain's Log                      |    1.5 |
| P6    | MSW scenarios and selector                                                               |      1 |
| P7    | Playwright: 12 E2E areas, visual regression, mobile                                      |    2.5 |
| P8    | Performance, memory, docs, final deploy                                                  |    1.5 |
|       | **Total**                                                                                | **16** |

Order rule: a playable vertical slice (P0 → P1 → P2.1 to P2.4 → P3.1 to P3.2) comes first so the riskiest part, gameplay feel, is seen early. P5 and P6 can run in parallel with P3 and P4 because they touch different folders.

## 2. In progress

Fill in when you start and delete the row when the item is merged. Two rows must not touch the same files (conflict zones in [AGENTS.md](../process/AGENTS.md)).

| Item                              | Who    | Branch               | State                                                                                                                                                               |
| --------------------------------- | ------ | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1                                | Claude | `feat/engine-core`   | PR open, base `feat/foundation` (retarget to `package` after PR #1 merges)                                                                                          |
| P2.1 to P2.4, part of P2.5        | Claude | `feat/gameplay-core` | PR open, base `feat/engine-core`. P2.5 so far: flight, range, faction filter, removal on island, edge, range and hit; damage applies with P2.6                      |
| P3.1, P3.2, part of P3.3 and P3.6 | Claude | `feat/arena-view`    | PR open, base `feat/gameplay-core`. P3.3 so far: plain cannonball sprite (no pool, no trail). P3.6 so far: view sync and cleanup on exit; restart arrives with P2.9 |
| P2.5 to P2.8                      | Claude | `feat/enemies`       | PR open, base `feat/arena-view`                                                                                                                                     |
| P2.9, P2.10                       | Claude | `feat/match-flow`    | PR open, base `feat/enemies`. HUD, pause dialog and end panel are plain stand-ins (Known debt)                                                                      |
| P3.3 to P3.5                      | Claude | `feat/feedback`      | PR open, base `feat/match-flow`                                                                                                                                     |
| P4.2 to P4.4, part of P4.1        | Claude | `feat/menus`         | PR open, base `feat/feedback`. P4.1 so far: panel, primary, secondary and round buttons, title banner, backdrop; tabs, pagination and dialog still to come          |
| P4.1, P4.5, P4.7, P4.8            | Claude | `feat/match-ui`      | PR open, base `feat/menus`. The result is still the end panel without a record (P4.6 with P5)                                                                       |
| P4.6, P5, P6                      | Claude | `feat/records`       | PR open, base `feat/match-ui`. Includes the E2E specs for areas 8 to 12 (part of P7.9 to P7.13)                                                                     |
| P7                                | Claude | `feat/e2e-coverage`  | PR open, base `feat/records`. Spec `docs/specs/SPEC_E2E.md` written without prior approval; visual baselines rendered on Linux by CI                                |
| P8                                | Claude | `feat/delivery`      | PR open, base `feat/e2e-coverage`. P8.4 waits on the licence name and authorship; P8.5 waits on the deploy check after `package` reaches `main`                     |

## 3. Backlog

### P0 Foundation (1 day)

| Code | Item                                                                                                                        | Size | Req                        | State |
| ---- | --------------------------------------------------------------------------------------------------------------------------- | ---- | -------------------------- | ----- |
| P0.1 | Vite + React + strict TS scaffold; scripts `dev`, `build`, `preview`, `lint`, `typecheck`, `test`, `e2e`, `e2e:report`      | S    | ST-01, ST-02, DL-05        | ✅    |
| P0.2 | ESLint (layer boundaries, zero warnings), Prettier, Vitest                                                                  | S    | AR-02                      | ✅    |
| P0.3 | Folder skeleton from ARCHITECTURE §2, composition root, Strict Mode on                                                      | S    | AR-02, AR-08               | ✅    |
| P0.4 | MSW worker in `public/` started before React in every build; Axios instance; QueryClient provider                           | S    | ST-05, ST-06, MS-11        | ✅    |
| P0.5 | Playwright config: Chromium desktop and mobile projects, HTML report, traces on failure, console-error guard                | S    | ST-07, TE-13, TE-18, DL-09 | ✅    |
| P0.6 | Vercel project with SPA rewrite; GitHub Actions: typecheck, lint, unit, build, E2E                                          | S    | DL-03, DL-08               | ✅    |
| P0.7 | Asset pipeline: script that copies the runtime subset of `assets/` to the served folder; typed asset manifest; `CREDITS.md` | S    | UI-01                      | ✅    |

### P1 Engine core (2 days)

| Code | Item                                                                                                                   | Size | Req                        | State |
| ---- | ---------------------------------------------------------------------------------------------------------------------- | ---- | -------------------------- | ----- |
| P1.1 | `shared/`: vec2, angle, segment math; `Mulberry32`; branded IDs; typed event bus                                       | S    | AR-03                      | ✅    |
| P1.2 | `GameplayConfig` type, defaults in `content/gameplay`, option limits and validator, match snapshot                     | S    | SC-07, SC-08, SC-09, GP-19 | ✅    |
| P1.3 | World store, components, `System` contract, pipeline order, phase guard                                                | M    | AR-09                      | ✅    |
| P1.4 | Fixed-step loop, clock port, ticker clock, manual clock                                                                | S    | AR-03, GP-27               | ✅    |
| P1.5 | Input: action map data, keyboard and touch devices, intent snapshot, capture only in gameplay context                  | M    | GP-06, UI-08               | ✅    |
| P1.6 | `GameHost`: async init with abort, Strict Mode safe teardown, resize, DPR, letterbox, screen↔world mapping, `Disposer` | M    | AR-06, AR-07, AR-08        | ✅    |
| P1.7 | Asset loading: bundles, progress, failure and retry, texture reuse                                                     | S    | AR-05, UI-04               | ✅    |
| P1.8 | Test instrumentation bridge (`?test=1`): seed, manual clock, state probe                                               | S    | TE-15                      | ✅    |

### P2 Gameplay rules (3 days)

| Code  | Item                                                                                                 | Size | Req                   | State |
| ----- | ---------------------------------------------------------------------------------------------------- | ---- | --------------------- | ----- |
| P2.1  | Arena map data (tiles, island cells), arena bounds                                                   | S    | GP-05, GP-13          | ✅    |
| P2.2  | Ship kinematics: thrust, turn, drag; clamp to bounds                                                 | S    | GP-01                 | ✅    |
| P2.3  | Collision: shapes, spatial hash, ship vs island and bounds, swept projectile vs ship and island      | M    | GP-05, GP-09, GP-13   | ✅    |
| P2.4  | Weapons as data (front, broadside left, broadside right, shooter cannon), cooldowns, firing          | S    | GP-02, GP-03, GP-17   | ✅    |
| P2.5  | Projectiles: speed, range or lifetime, factions, damage once, removal rules                          | S    | GP-14, GP-15, GP-16   | ✅    |
| P2.6  | Health, damage, destruction, damage stage                                                            | S    | GP-04, GP-18          | ✅    |
| P2.7  | Behaviour registry; Chaser (pursue, ram, explode) and Shooter (approach, hold range, fire)           | M    | GP-07, GP-08, GP-09   | ✅    |
| P2.8  | Spawner: interval, weighted table guaranteeing both types, safe spawn picker                         | S    | GP-10, GP-11, GP-12   | ✅    |
| P2.9  | Match rules: timer, score only from player kills, end reasons, freeze on end, clean restart, abandon | M    | GP-19 to GP-23, SC-10 | ✅    |
| P2.10 | Pause controller: manual, blur, hidden tab; resume needs action; no accumulation                     | S    | GP-26, GP-27, GP-28   | ✅    |

### P3 Rendering and feedback (1.5 days)

| Code | Item                                                                           | Size | Req          | State |
| ---- | ------------------------------------------------------------------------------ | ---- | ------------ | ----- |
| P3.1 | Arena renderer from map data (tile sheet, decorations)                         | S    | ST-03        | ✅    |
| P3.2 | Ship view (colour × damage stage), overhead health bars for player and enemies | S    | GP-24, GP-29 | ✅    |
| P3.3 | Projectile views with pooling, trails                                          | S    | GP-30        | ✅    |
| P3.4 | Effects: muzzle flash, impact, explosion, fire on damaged ships, sinking       | M    | GP-29, GP-30 | ✅    |
| P3.5 | Audio: event → sound cues, ambience loops, mute, autoplay unlock               | S    | GP-30        | ✅    |
| P3.6 | View sync and cleanup on exit and restart                                      | S    | AR-07, GP-23 | ✅    |

### P4 Screens and UI (2 days)

| Code | Item                                                                                                                    | Size | Req                 | State |
| ---- | ----------------------------------------------------------------------------------------------------------------------- | ---- | ------------------- | ----- |
| P4.1 | UI kit from the atlas: 9-slice panel, primary, secondary and round buttons with states, icons, tabs, pagination, dialog | M    | SC-13               | ✅    |
| P4.2 | Screen routing (menu, options, match, result, captain's log)                                                            | S    | SC-01               | ✅    |
| P4.3 | Main menu: Play, Options, controls help, Ranking and Match History entries                                              | S    | SC-01, GP-06        | ✅    |
| P4.4 | Options: session time and spawn interval with validation, save, persistence                                             | S    | SC-02, SC-08, SC-11 | ✅    |
| P4.5 | Match screen: loading progress, asset error with retry, HUD, pause dialog, on-screen touch controls                     | M    | SC-03, GP-25, UI-04 | ✅    |
| P4.6 | Result screen and last-result persistence; record status                                                                | S    | SC-04, SC-11        | ✅    |
| P4.7 | Accessibility: keyboard nav, focus ring, focus trap, labels, contrast, throttled live region, semantic match status     | M    | UI-05, UI-06, UI-07 | ✅    |
| P4.8 | Responsive and mobile: landscape, rotate prompt, safe areas, no clipping                                                | S    | UI-02, UI-03        | ✅    |

### P5 Ranking and history (1.5 days)

| Code | Item                                                                                                       | Size | Req                   | State |
| ---- | ---------------------------------------------------------------------------------------------------------- | ---- | --------------------- | ----- |
| P5.1 | Contracts and runtime schemas; API modules on the Axios instance                                           | S    | DA-01, DA-02          | ✅    |
| P5.2 | Local player identity (id and captain name)                                                                | S    | DA-02                 | ✅    |
| P5.3 | Queries: leaderboard by config and page, history by page; loading, empty, error, retry, background refresh | M    | DA-05                 | ✅    |
| P5.4 | Record outbox: persist before send, idempotent PUT, retry, non-blocking, abandoned matches never recorded  | M    | DA-08 to DA-11, SC-10 | ✅    |
| P5.5 | Invalidation after record and on tab show; late-response protection                                        | S    | DA-06, DA-07          | ✅    |
| P5.6 | Captain's Log screen: Ranking and Match History tabs with pagination                                       | S    | SC-05, SC-06          | ✅    |

### P6 MSW (1 day)

| Code | Item                                                                                                                                                           | Size | Req                 | State |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ------------------- | ----- |
| P6.1 | Handlers, fixtures (other captains), mock DB persisted, shared by dev, tests, demo                                                                             | S    | MS-01, MS-02, DA-04 | ✅    |
| P6.2 | Scenario registry: success, empty, many pages, slow, jitter, out-of-order, timeout, offline, 4xx, 5xx, read failure, timeout after write, outage then recovery | M    | MS-03 to MS-08      | ✅    |
| P6.3 | Scenario selector panel and `?scenario=`, reset to initial state, seeded latency                                                                               | S    | MS-09, MS-10        | ✅    |

### P7 Playwright (2.5 days)

| Code          | Item                                                                                      | Size | Req            | State |
| ------------- | ----------------------------------------------------------------------------------------- | ---- | -------------- | ----- |
| P7.1          | Harness: isolated storage per test, scenario helper, seed and clock helpers, page objects | M    | TE-15, TE-17   | ✅    |
| P7.2 to P7.13 | One spec per challenge test area 1 to 12 (P7.2 = area 1 ... P7.13 = area 12)              | L    | TE-01 to TE-12 | ✅    |
| P7.14         | Visual regression: menu, stable arena, result; baselines committed                        | S    | TE-14          | ✅    |
| P7.15         | Main flows on the mobile project                                                          | S    | TE-13          | ✅    |

### P8 Performance, docs and delivery (1.5 days)

| Code | Item                                                                        | Size | Req                 | State |
| ---- | --------------------------------------------------------------------------- | ---- | ------------------- | ----- |
| P8.1 | Frame recorder (FPS, p95 frame time, entity counts) and 3-minute run report | S    | PF-01, PF-02, PF-04 | ✅    |
| P8.2 | Memory over 5 start/play/exit cycles with heap snapshots; fix growth        | S    | PF-03               | ⬜    |
| P8.3 | README and ARCHITECTURE complete, balancing and limitations                 | S    | DL-04, DL-06, AR-11 | ⬜    |
| P8.4 | Asset credits and licences                                                  | S    | UI-01               | 🟡    |
| P8.5 | Final deploy check from a clean checkout; reports in `docs/reports/`        | S    | DL-02, DL-03, DL-07 | 🟡    |

## 4. Open questions for the project owner

- Asset licence: use and publication confirmed by the owner on 2026-11-30. The licence name and original authorship are still to be filled in, in [CREDITS.md](../../CREDITS.md).
- Balancing: a pilot that only turns and holds the front cannon survives a 120 s match and sinks about 39 enemies (GDD §12). Should the game be made harder before delivery, and how (Shooter range or health, weaving Chasers, a slower front cannon)?
- Spec [SPEC_E2E.md](../specs/SPEC_E2E.md) (P7, an L item) was implemented before approval, at the owner's request to finish the backlog.
- Deploy check (P8.5): Vercel previews ask for a Vercel login, so the published build can be checked only after `package` is promoted to `main`.

## 5. Known debt

Temporary code must be listed here with its reason and the item that removes it (CODE_STANDARDS principle 1).

| Where  | Why temporary | Removed by |
| ------ | ------------- | ---------- |
| _none_ |               |            |
