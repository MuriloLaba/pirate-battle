# Decisions

Every decision that shapes the code, with the reason and the alternative that was rejected. Add new decisions at the end with the date; never rewrite an old one, supersede it with a new entry. The overview is in [ARCHITECTURE.md](../../ARCHITECTURE.md).

| # | Date | Decision | Why | Rejected |
| --- | --- | --- | --- | --- |
| D01 | 2026-11-30 | Everything in the repository is in English (code, UI, docs, commits). The challenge text stays verbatim in Portuguese in `docs/challenge/CHALLENGE.md` | Challenge rule SC-12 | Planning docs in Portuguese |
| D02 | 2026-11-30 | Vite + React 19 + strict TypeScript + PixiJS v8 imperatively (no `@pixi/react`) | Full control of the Pixi lifecycle, no React reconciliation on game objects, simplest Strict Mode story | `@pixi/react` (mixes React renders with game state) |
| D03 | 2026-11-30 | npm with `package-lock.json` | Same toolchain as the owner's other projects; lockfile is a delivery item | pnpm, yarn |
| D04 | 2026-11-30 | Layered folders with one folder per system repeated across layers (`domain`, `application`, `infrastructure`, `presentation`), plus `content` for data, `contracts` for API types, `mocks`, `testing`; boundaries enforced by ESLint | Separation of rules, rendering, input and UI state (AR-02); owner's standard | Feature folders mixing layers |
| D05 | 2026-11-30 | Entities are records with optional typed components; systems are pure functions run in a pipeline whose order is data | New mechanic = new component + new system, no core rewrite; trivially testable | Class hierarchy of ships; a full ECS library (overkill, harder to read) |
| D06 | 2026-11-30 | Fixed timestep 1/60 s, accumulator clamped to 250 ms, accumulator reset on resume | Frame-rate independence (AR-03), deterministic tests, no replay after pause (GP-28) | Variable `delta` stepping |
| D07 | 2026-11-30 | Time and randomness are injected (clock port, seeded `Mulberry32`) | Reproducible E2E and unit tests (TE-15) | `Date.now` / `Math.random` in rules |
| D08 | 2026-11-30 | Domain events (fired, hit, destroyed, spawned, damaged, match ended) are the only channel from rules to feedback | Effects, audio, HUD and records plug in without touching rules | Systems calling views or sounds directly |
| D09 | 2026-11-30 | HUD sync through an external store (`useSyncExternalStore`) that emits only on display-precision change | No React render per frame (AR-04) | Context or state updated every tick |
| D10 | 2026-11-30 | Collision: circles for ships and projectiles, tile grid for islands, spatial hash broad phase, swept test for projectiles | Matches the tile art, cheap, no tunnelling; rules written by us (AR-10) | Physics engine |
| D11 | 2026-11-30 | Enemy AI through a behaviour registry; enemy types are data that name a behaviour | New enemy without code; new behaviour is one file | `switch` on enemy type |
| D12 | 2026-11-30 | Weapons are data: projectile count, lateral spacing, firing angle relative to heading, cooldown, damage, speed, range | Front and both broadsides are one rule with three data entries | One class per weapon |
| D13 | 2026-11-30 | Ship look = class colour × damage stage, from `ship_1..24` (index = stage × 6 + colour + 1) | Visual deterioration by health using the provided art (GP-29) | Tinting a single sprite |
| D14 | 2026-11-30 | Fixed logical world size, letterboxed and scaled to the viewport, resolution from `devicePixelRatio` (capped at 2) | Same rules on every screen, correct input mapping (AR-06) | Arena that grows with the window (changes difficulty) |
| D15 | 2026-11-30 | Mobile supports landscape only; portrait shows a rotate prompt and pauses | Arena is wide; touch controls need both thumbs (UI-03) | Portrait layout with a smaller arena |
| D16 | 2026-11-30 | Match record uses a client-generated `matchId` and an idempotent `PUT /api/matches/:matchId`; pending records live in a persisted outbox | No duplicates on retry or timeout-after-write (DA-08); survives refresh (DA-09) | `POST` with server id (cannot dedupe after timeout) |
| D17 | 2026-11-30 | Ranking groups by config (session seconds + spawn interval); order score desc → playedAt asc → matchId asc | Fair comparison and deterministic ties (DA-03) | Global ranking |
| D18 | 2026-11-30 | MSW worker starts in every build (dev, test, published) before React renders; mock DB persisted in localStorage | Mocks required in the published build (MS-11, MS-12) | Mocks only in dev |
| D19 | 2026-11-30 | Test instrumentation is shipped but inert unless `?test=1`; it observes state and controls the clock, never sets game state | E2E against the real build while keeping rules real (TE-15) | Separate test build with shortcuts |
| D20 | 2026-11-30 | `assets/` holds the upstream files verbatim and read-only; runtime files are served from a generated folder (decided in P0.7) | Upstream can be diffed and refreshed; derived files are reproducible | Editing upstream files in place |
| D21 | 2026-11-30 | Branches: `main` is what is deployed; `package` is integration; work happens on `feat/<topic>` cut from `package` with PRs back to `package` | Owner's workflow; `main` stays deployable for the evaluation URL | Committing to `main` |
