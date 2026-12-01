# Pirate Battle

A top-down 2D naval shooter built with React, strict TypeScript and PixiJS, with ranking and match history served by REST APIs mocked with MSW. This is a solution to the [Jungle Gaming game developer challenge](docs/challenge/CHALLENGE.md).

> **Status:** feature complete. The match has every rule of the challenge: the player ship sails and collides, its three weapons have their own cooldowns, Chasers ram and Shooters close in and fire, and the match ends on time or when the ship sinks. Pauses never count against the clock. Every event has its effects and sounds. Around the match:
>
> - the menus and Options use the atlas art;
> - the HUD and touch controls work on phones held sideways;
> - finished matches are recorded through a persisted outbox;
> - the Captain's Log shows the Ranking and your Match History.
>
> The API behind them is mocked with MSW, with 14 selectable network scenarios. Every backlog item is done and deployed; the owner decisions are recorded in [ROADMAP.md](docs/planning/ROADMAP.md#4-open-questions-for-the-project-owner).

- **Live demo:** <https://pirate-battle-chi.vercel.app> (Vercel; `pirate-battle.vercel.app` belongs to another project)
- **Estimate:** 16 working days, made before starting for work by hand ([ROADMAP.md](docs/planning/ROADMAP.md#1-estimate)). **Delivered in 2 days** (2026-11-30 to 2026-12-01), with an AI coding agent (see [AI assistance](#ai-assistance)).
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

| Command               | What it does                                                                    |
| --------------------- | ------------------------------------------------------------------------------- |
| `npm run dev`         | Sync assets, then development server with MSW                                   |
| `npm run build`       | Sync assets, typecheck, optimised production build                              |
| `npm run preview`     | Serve the production build locally                                              |
| `npm run lint`        | ESLint with zero warnings, including layer boundaries                           |
| `npm run typecheck`   | TypeScript in strict mode                                                       |
| `npm run test`        | Unit tests (Vitest)                                                             |
| `npm run e2e`         | Build, preview and run Playwright (desktop + mobile)                            |
| `npm run e2e:report`  | Open the last HTML report                                                       |
| `npm run format`      | Prettier on the whole repository                                                |
| `npm run assets:sync` | Copy runtime assets from `assets/` to `public/game-assets/`                     |
| `npm run perf:match`  | Record FPS, p95 frame time and entities over a 3-minute match (needs `preview`) |
| `npm run perf:memory` | Five start, play and leave cycles with heap readings (needs `preview`)          |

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

A value outside the limits or off the step is refused with a message under the field that names the allowed values ("Too high. Allowed: 60 s to 180 s."), and Save stays disabled, with a note saying why, until both values are valid. Saved options are kept in localStorage (`pirate-battle/v1/options`) and apply to every match started afterwards; a match already running keeps the values it started with.

## Network scenarios

The ranking and history API is mocked with MSW in every build, including the published one. Pick a network scenario in **Options → Mock network** (the page reloads), or open the app with `?scenario=<id>`; the choice is kept until you change it. **Reset Data** forgets every recorded match, pending record and the last result, and goes back to `success`. `?mockSeed=<n>` changes the seed that draws latencies.

| Id                 | What happens                                                                |
| ------------------ | --------------------------------------------------------------------------- |
| `success`          | Every request answers within 200 ms (default)                               |
| `empty`            | No other captains: empty ranking until you record a match                   |
| `many-pages`       | Ten times the usual captains, for paging                                    |
| `slow`             | Every answer takes 2.5 s                                                    |
| `variable-latency` | Answers take 0.1 s to 2 s                                                   |
| `out-of-order`     | Page 1 answers after 1.5 s, other pages at once, so answers cross           |
| `timeout`          | No request answers; the client gives up after 3 s                           |
| `offline`          | Every request loses its connection                                          |
| `client-error`     | Every request answers HTTP 400                                              |
| `server-error`     | Every request answers HTTP 500                                              |
| `ranking-down`     | The ranking answers 503; history and recording work                         |
| `history-down`     | The history answers 503; ranking and recording work                         |
| `write-timeout`    | A new match is stored but its first answer never comes; the resend finds it |
| `outage`           | Everything answers 503 until you switch back; pending records are sent then |

To reproduce a recovery: choose `outage`, finish a match (the result says it is not recorded yet and offers Retry), then switch back to `success`: the page reloads and the record is sent.

While a scenario other than `success` is active, the main menu names it. The failures are deliberate, and the browser logs each failed request in the console (`Failed to load resource: net::ERR_FAILED` for `offline`, or the HTTP status for the others), up to three per read because of the retries. The app handles every one of them; choose `success` or **Reset Data** for a clean console.

## Tests and reports

| Command              | What it does                                                                |
| -------------------- | --------------------------------------------------------------------------- |
| `npm run test`       | Unit tests (Vitest)                                                         |
| `npm run e2e`        | Builds, serves the build and runs Playwright on Chromium desktop and mobile |
| `npm run e2e:report` | Opens the last Playwright HTML report (`playwright-report/`)                |

Every challenge test area and the spec that covers it are listed in [docs/specs/SPEC_E2E.md](docs/specs/SPEC_E2E.md). Opening the app with `?test=1` exposes `window.__pirateBattle` (`setSeed`, `useManualClock`, `advance`, `probe`, `sounds`): tests fix the seed and drive the simulation clock, but play through the real controls (ARCHITECTURE §10). Failure traces are kept in `test-results/`; CI uploads them with the report.

Visual baselines (`e2e/__screenshots__/`) are rendered on Linux by CI, so `visual.spec.ts` is skipped on other systems. The menu and result screens use the system font stack, so a Linux machine with other fonts installed than the CI image (or a run with `VISUAL_ANY_OS=1`) can differ by a few pixels of text; CI is the reference. To render them again, run the **Visual baselines** workflow from the Actions tab (or push a commit whose message contains `[update-baselines]`), download its artifact into `e2e/__screenshots__/` and commit it.

## AI assistance

This project was built with an AI coding agent, and every commit it wrote says so (`Co-Authored-By: Claude`).

- **Tools:** [Claude Code](https://claude.com/claude-code) (Anthropic) as the coding agent, and graphify, a knowledge graph of the code and docs (`graphify-out/`) that the agent queries before reading files. The rules the agent works by are in [CLAUDE.md](CLAUDE.md), [AGENTS.md](docs/process/AGENTS.md) and [CODE_STANDARDS.md](docs/process/CODE_STANDARDS.md).
- **What the agent did:** wrote the code, the unit and Playwright tests and the documentation, one backlog slice per pull request, from the challenge text, the requirements list and the code standards; proposed the decisions recorded in [DECISIONS.md](docs/architecture/DECISIONS.md); ran the checks and the performance and memory measurements.
- **What the owner did:** set the plan, the slice order, the code standards and the branch workflow; made the calls the agent could not (asset use and publication, balancing, the E2E spec); reviewed and merged every pull request into `package` and promoted it to `main`; and played the published build, reporting the fixes in the last pull request (clearer Options messages, the notice for failing network scenarios).

### What it cost

Everything was built in one Claude Code session with Claude Opus 5.5, from 2026-11-30 14:28 to 2026-12-01 13:34 (UTC−3). The token counts below are summed from that session's transcript, one count per model response.

| Tokens                         |           Count | At API list price (Opus 5.5) |
| ------------------------------ | --------------: | ---------------------------: |
| Output (code, docs, reasoning) |       1 091 900 |       $21.84 (at $20 per 1M) |
| Cache writes                   |       2 441 502 |   $19.53 (at $8 per 1M, 1 h) |
| Cache reads (context re-read)  |     223 730 963 |     $44.75 (at $0.20 per 1M) |
| Uncached input                 |           2 114 |         $0.01 (at $4 per 1M) |
| **Total**                      | **227 266 479** |                    **≈ $86** |

- **Money actually spent:** none beyond the owner's Claude Pro subscription. Extra usage is turned off on the account, so the work ran inside the plan's usage limits and nothing was billed per token. The $86 is what the same tokens would cost on the Claude API; with 5-minute cache writes it would be about $79.
- **Not counted:** calls to the advisor model, which are not in the transcript.
- **Other services:** free tiers only. GitHub (public repository and Actions) and Vercel (Hobby plan) cost nothing.

## Assets and credits

Game art and sounds come from the challenge repository; see [CREDITS.md](CREDITS.md).
