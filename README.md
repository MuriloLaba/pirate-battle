# Pirate Battle

A top-down 2D naval shooter built with React, strict TypeScript and PixiJS, with ranking and match history served by REST APIs mocked with MSW. This is a solution to the [Jungle Gaming game developer challenge](docs/challenge/CHALLENGE.md).

> **Status:** planning baseline. The repository holds the challenge, the assets and the full plan; application code starts with roadmap phase P0. Sections marked *(pending)* are filled in as the matching roadmap item lands.

- **Live demo:** *(pending, P0.6)*
- **Estimate:** 16 working days, see [ROADMAP.md](docs/planning/ROADMAP.md#1-estimate)
- **Architecture:** [ARCHITECTURE.md](ARCHITECTURE.md)
- **All documents:** [docs/README.md](docs/README.md)

## Stack

React · TypeScript (strict) · PixiJS · TanStack Query · Axios · MSW · Playwright · Vite · Vitest

## Setup *(pending, P0.1)*

Requirements: Node.js 22 or newer, npm.

```powershell
npm ci
npx playwright install chromium
npm run dev
```

## Environment variables *(pending, P0.4)*

None are required. Optional variables will be listed in `.env.example`.

## Commands *(pending, P0.1)*

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with MSW |
| `npm run build` | Optimised production build |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint with zero warnings, including layer boundaries |
| `npm run typecheck` | TypeScript in strict mode |
| `npm run test` | Unit tests (Vitest) |
| `npm run e2e` | Playwright suite (Chromium desktop and mobile) |
| `npm run e2e:report` | Open the last HTML report |

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Sail forward | `W` / `↑` | Forward button |
| Turn left / right | `A` / `←`, `D` / `→` | Turn buttons |
| Fire front | `Space` | Front fire button |
| Fire left / right broadside | `Q` / `E` | Side fire buttons |
| Pause | `Esc` / `P` | Pause button |

## Gameplay configuration

All gameplay numbers live in one typed config (`src/content/gameplay/`); defaults and their reasoning are in [GDD.md](docs/planning/GDD.md). The Options screen exposes:

| Option | Default | Limits |
| --- | --- | --- |
| Game session time | 120 s | 60 to 180 s, step 10 s |
| Enemy spawn time | 3 s | 1 to 10 s, step 0.5 s |

## Network scenarios *(pending, P6.3)*

How to select a scenario, reset the mock database and reproduce each failure will be documented here.

## Tests and reports *(pending, P7, P8)*

Playwright HTML report, failure traces and the performance report will be in `docs/reports/`.

## Assets and credits

Game art and sounds come from the challenge repository; see [CREDITS.md](CREDITS.md).
