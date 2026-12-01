# Pirate Battle

A top-down 2D naval shooter built with React, strict TypeScript and PixiJS, with ranking and match history served by REST APIs mocked with MSW. This is a solution to the [Jungle Gaming game developer challenge](docs/challenge/CHALLENGE.md).

> **Status:** every gameplay rule is in, with its feedback: the player ship sails, collides and fires its three weapons; Chasers ram and Shooters close in and fire, spawning from the margin every 3 s; shots flash and trail, hits splinter, misses splash, sunk ships explode and go under, damaged ships burn, and every event has a sound (`M` mutes); the match ends when the time runs out or the ship sinks, with the result over the arena and Play Again; Esc / P, the Pause button, window blur, a hidden tab and turning a phone upright pause it. The game opens on a main menu drawn from the atlas, with the controls, a sound toggle and Options, where the session time and spawn time are checked as they are typed and kept on this device; mute is kept too. The HUD, dialogs and touch buttons use the atlas art; touch screens get the helm and gun buttons in the bottom corners. Ranking and history arrive with P5 and P6. Sections marked _(pending)_ are filled in as the matching roadmap item lands.

- **Live demo:** <https://pirate-battle-chi.vercel.app> (Vercel; `pirate-battle.vercel.app` belongs to another project)
- **Estimate:** 16 working days, see [ROADMAP.md](docs/planning/ROADMAP.md#1-estimate)
- **Architecture:** [ARCHITECTURE.md](ARCHITECTURE.md)
- **All documents:** [docs/README.md](docs/README.md)

## Stack

React · TypeScript (strict) · PixiJS · TanStack Query · Axios · MSW · Playwright · Vite · Vitest

## Setup

Requirements: Node.js 22 or newer, npm.

```powershell
npm ci
npx playwright install chromium
npm run dev          # http://localhost:5173
```

## Environment variables

None. The app runs entirely in the browser; ranking and history are served by MSW in every build.

## Commands

| Command               | What it does                                                |
| --------------------- | ----------------------------------------------------------- |
| `npm run dev`         | Sync assets, then development server with MSW               |
| `npm run build`       | Sync assets, typecheck, optimised production build          |
| `npm run preview`     | Serve the production build locally                          |
| `npm run lint`        | ESLint with zero warnings, including layer boundaries       |
| `npm run typecheck`   | TypeScript in strict mode                                   |
| `npm run test`        | Unit tests (Vitest)                                         |
| `npm run e2e`         | Build, preview and run Playwright (desktop + mobile)        |
| `npm run e2e:report`  | Open the last HTML report                                   |
| `npm run format`      | Prettier on the whole repository                            |
| `npm run assets:sync` | Copy runtime assets from `assets/` to `public/game-assets/` |

## Controls

| Action                      | Keyboard             | Touch                       |
| --------------------------- | -------------------- | --------------------------- |
| Sail forward                | `W` / `↑`            | Forward button              |
| Turn left / right           | `A` / `←`, `D` / `→` | Turn buttons                |
| Fire front                  | `Space`              | Front fire button           |
| Fire left / right broadside | `Q` / `E`            | Side fire buttons           |
| Pause / resume              | `Esc` / `P`          | Pause button                |
| Sound on / off              | `M`                  | Sound button (pause dialog) |

Touch buttons appear on touch screens only; several can be held at once, so the ship can sail and fire together. Phones play in landscape: turning one upright pauses the match until it is turned back and resumed.

## Gameplay configuration

All gameplay numbers live in one typed config (`src/content/gameplay/`); defaults and their reasoning are in [GDD.md](docs/planning/GDD.md). The Options screen exposes:

| Option            | Default | Limits                 |
| ----------------- | ------- | ---------------------- |
| Game session time | 120 s   | 60 to 180 s, step 10 s |
| Enemy spawn time  | 3 s     | 1 to 10 s, step 0.5 s  |

A value outside the limits or off the step is refused with the rule it breaks, and Save stays disabled until both values are valid. Saved options are kept in localStorage (`pirate-battle/v1/options`) and apply to every match started afterwards; a match already running keeps the values it started with.

## Network scenarios _(pending, P6.3)_

How to select a scenario, reset the mock database and reproduce each failure will be documented here.

## Tests and reports _(pending, P7, P8)_

Opening the app with `?test=1` exposes `window.__pirateBattle` (`setSeed`, `useManualClock`, `advance`, `probe`): E2E tests fix the seed and drive the simulation clock, but play through the real controls (ARCHITECTURE §10). Playwright HTML report, failure traces and the performance report will be in `docs/reports/`.

## Assets and credits

Game art and sounds come from the challenge repository; see [CREDITS.md](CREDITS.md).
