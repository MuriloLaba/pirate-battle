# Architecture

Pirate Battle is a top-down 2D naval shooter built with React, strict TypeScript and PixiJS. This file is the overview and index. The reasoning behind each choice is in [docs/architecture/DECISIONS.md](docs/architecture/DECISIONS.md); the rules for writing code are in [docs/process/CODE_STANDARDS.md](docs/process/CODE_STANDARDS.md).

> Status: design baseline written before implementation (phase P0). Sections marked _(planned)_ describe the agreed design and become _(implemented)_ as each roadmap item lands. The challenge asks this file to cover the React/PixiJS integration, simulation loop, collisions, resource management, local persistence, ranking and history integration, limitations and balancing decisions; each has a section below.

## 1. Big picture

```text
                    ┌──────────────── React (presentation/react) ────────────────┐
 keyboard / touch   │ screens · UI kit · HUD (reads MatchStatus) · TanStack Query │
        │           └───────▲───────────────────────────────▲─────────────────────┘
        ▼                   │ throttled snapshots           │ queries / mutation
 infrastructure/input       │ (useSyncExternalStore)        │
        │ intents           │                               │
        ▼                   │                     infrastructure/api (Axios)
 application/match ──► domain systems (pure) ──► domain events ──► MSW (mocks) in every build
  fixed-step loop         world + components          │
        ▲                                             ▼
 Pixi ticker / manual clock          presentation/pixi (views, effects) · audio · record outbox
```

- The **simulation owns all continuous combat state** (positions, health, cooldowns, timer, score). React never holds per-frame state.
- **Domain systems are deterministic, I/O-free steps** that update the `World` they are given in place (D27); the rules inside them are pure value functions. They receive the elapsed fixed step, the player's intents and an injected random source, and they emit **domain events** (fired, hit, destroyed, spawned, match ended).
- **Presentation reacts to state and events**: Pixi views read entity state after each step; effects and sounds subscribe to events; the HUD store publishes only values that changed at display precision.

## 2. Source layout

```text
src/
  app/                    composition root: bootstrap order (MSW → storage → React), providers, routes
  shared/                 math/, random/, ids/, events/, time/   (no rules, no Pixi/DOM/React)
  contracts/              API contracts + runtime schemas shared by client and mocks
  domain/
    config/               GameplayConfig type, option limits, validation, snapshot
    world/                Entity, components, World store, System contract, pipeline order
    arena/                arena geometry (tiles ↔ px), island grid
    ship/                 ship component (role, stats), ship spawning
    control/              control actions, intents, player control system
    movement/             ship kinematics, arena bounds
    collision/            shapes, spatial hash, tile collider, swept projectile test
    combat/               weapons, cooldowns, firing, damage application
    projectile/           lifetime, range, removal rules
    health/               health, destruction, damage stages
    enemy/                EnemyBehaviour contract, registry, chaser, shooter, steering
    navigation/           flow field over water cells, waypoint toward a goal (D39)
    spawn/                spawn scheduler, spawn point picker, weighted table
    match/                match phase, timer, score, end reasons
  content/                typed data: gameplay defaults, ship classes, weapons, enemies, spawn table,
                          arena map, key bindings, touch layout, asset manifest, sound cues
  application/
    match/                MatchSession (create, restart, abandon), FixedStepLoop, MatchStatus store, event fan-out
    audio/                match audio (event and status cues, ambience), cue player, sound settings
    pause/                PauseController (manual, blur, visibility)
    options/              options store (load, validate, save, notify)
    storage/              stored records: versioned key, schema, defaults, migration (D50)
    records/              RecordOutbox (pending records, idempotent submit, retry)
    ports/                StoragePort, ClockPort, MatchRecordsPort, ...
  infrastructure/
    api/                  Axios instance, leaderboard / history / matches API modules
    storage/              versioned localStorage adapters
    input/                keyboard device, touch device, focus and visibility watcher
    audio/                sound player
  presentation/
    pixi/                 stage/ (GameHost, viewport fit, ticker clock), assets/, arena/, ship/, projectile/, effect/, overlay/, sync/
    react/                routing/, ui-kit/, screens/<screen>/, components/, hooks/, queries/, a11y/
  mocks/                  MSW: browser worker, handlers/, fixtures/, db/, scenarios/
  testing/                instrumentation bridge (seed, manual clock, probes), inert unless enabled
e2e/                      Playwright specs, fixtures, page objects, visual baselines
assets/                   upstream challenge assets, read-only (see docs/challenge/SOURCE.md)
```

Import rules per layer: [CODE_STANDARDS.md §2](docs/process/CODE_STANDARDS.md). ESLint enforces them. Presentation never imports infrastructure: React query hooks call ports from `application/ports/` (leaderboard, history, match records, storage), and `app/` injects the Axios and localStorage implementations through a services context (decision D22). Mocks depend only on `contracts` and `shared`, so they behave like an independent fake server.

## 3. React and PixiJS integration _(partly implemented)_

- _(implemented)_ `presentation/pixi/stage/game-host.ts` creates the `GameHost`: it owns the Pixi `Application`, the world container and its draw layers (`stage-layers.ts`), the letterbox fit and pointer mapping (`viewport-fit.ts`, pure and unit-tested) and a `Disposer`. Whatever attaches to the ticker or stage registers with `host.onDestroy`, so it is detached before Pixi destroys them, whichever React cleanup runs first. The match screen mounts it through `useGameHost(containerRef, options)`.
- _(implemented)_ **Strict Mode safety:** Pixi v8 init is async. `shared/lifecycle/async-resource.ts` creates the host; if React releases it before init resolves, the host is destroyed as soon as init finishes. Mount → unmount → mount therefore leaves exactly one canvas and one ticker (AR-08: unit test, plus an E2E that holds Pixi's renderer chunk, leaves while init is pending and checks that exactly one game canvas stays attached; it fails if the release path stops destroying the host).
- _(implemented)_ `presentation/pixi/sync/attach-match-view.ts` draws the match: the static arena (`arena/arena-view.ts`: tiled water, islands from their terrain art, decorations) and one view per entity from the factory registry (ships with damage-stage art and a level health bar in the overlay layer, cannonballs), kept in step by `view-sync.ts` once per frame between the simulation and the render (D38). Its cleanup is registered with the host, so every view goes on exit.
- _(implemented)_ The ticker does not run while sprites load; it starts with the match (D30). `presentation/react/screens/match/use-match-session.ts` creates the `MatchSession` once the host and every texture are ready.
- React renders the match screen once. HUD widgets subscribe to the match status store (`application/match/match-status.ts`) with `useSyncExternalStore`; the store emits only when a display value changes (phase, pause reason, score, whole seconds, end reason), so React renders at most a few times per second (AR-04, D44).
- _(implemented)_ Feedback (P3.3 to P3.5): the match session fans its domain events out by type (`application/match/match-events.ts`, D08). `presentation/pixi/effect/event-effects.ts` maps events to effects (flash, burst, splinters, splash, dust, explosion, sinking hull) that run on match time (D46); ship views add flames and the player's wreck, cannonball views a trail. `application/audio/match-audio.ts` maps the same events, plus start, pause, resume and the time warning from the status store, to sound cues (D47).
- _(implemented)_ Screens are routed in memory by `presentation/react/routing/ScreenRouter.tsx` from a registry keyed by route (D48); the match screen is a lazy chunk. The menus use the atlas UI kit (`presentation/react/ui-kit/`, D49).
- _(implemented)_ The match screen's React layers (`presentation/react/screens/match/`): the atlas HUD reading the status store, touch controls feeding the same action sink as the keyboard (D51), a polite live region for the match's moments and modal dialogs with a focus trap (D53), and a portrait pause on touch screens (D52). Edges keep clear of notches with the safe-area insets.
- Menus, dialogs, Options, Result and Captain's Log are React only; Pixi is not mounted outside the match screen.

## 4. Simulation loop _(implemented)_

- **Fixed timestep** of 1/60 s with an accumulator. Each tick adds real elapsed time (clamped to 250 ms per real frame to avoid a spiral after a stall) and runs as many fixed steps as fit. All speeds are per second and multiplied by the step, so results do not depend on frame rate (AR-03).
- **System pipeline** (order is data in `domain/world/pipeline.ts`): input intents → enemy behaviours → movement → collision with islands and bounds → weapons and firing → projectiles → hits and damage → destruction → spawning → match rules. A new mechanic adds a system at a named position. `application/match/match-ruleset.ts` lists the systems of a standard match and the world set-up (player ship at its spawn tile); systems are created per match (D33).
- **Clock port:** exactly one clock drives the simulation per match, chosen when the match is created (D28). Production uses the Pixi ticker (whose own `minFPS` cap is set to match the 250 ms clamp); tests use a manual clock that feeds the loop in slices of one step, so `advance(60_000)` runs exactly 3600 steps and is never clamped. The Pixi ticker always renders; it only steps the simulation when it is the chosen clock.
- **Pause** stops stepping, freezes timer and cooldowns (they are simulation time, not wall time), clears one-shot intents and **resets the accumulator on resume**, so nothing from the paused period is replayed (GP-27, GP-28).
- **End of match** switches the phase to `ended`; every system checks the phase through the pipeline guard, so movement, attacks, damage, spawns and scoring stop in the same step (GP-22), and match time stops advancing (D42). Time is counted in whole steps; the sinking of the player's ship ends the match in the destruction system, time up in the last system.
- **Pause policy** (`application/pause/pause-controller.ts`, D43): the pause keys, window blur and a hidden tab pause a running match (`AttachPageFocus` port); only the player resumes it (dialog button or pause key). The game keyboard is detached while paused or ended.
- **Restart** creates a new session (the match screen bumps an attempt number); its cleanup unregisters from the host, so nothing of the old match stays (GP-23, D44).

## 5. Collisions _(implemented)_

- Ships and projectiles are circles; islands are rectangles of whole tiles in the arena config, turned once into a grid of blocking cells (`domain/arena/island-grid.ts`, D32).
- Broad phase: uniform spatial hash of ships rebuilt per step (`domain/collision/spatial-hash.ts`). Narrow phase: swept circle vs ship circle, circle vs cell rectangle.
- Projectiles use a swept segment test from the previous to the current position, so fast shots cannot tunnel through ships or thin islands.
- Ships against islands are pushed out along the contact normal, deepest overlap first, so a ship slides along a straight shore without being nudged at the seams between cells (`circle-vs-islands.ts`); the arena edge clamps each axis apart (`movement/arena-bounds.ts`).
- The projectile system (`domain/projectile/projectile-system.ts`) flags the first ship of the other faction its path touches; an island, the arena edge or the end of its range removes it with a `projectile-expired` event. The hits system then reports `projectile-hit` and removes the ball in the same step, so it counts once (GP-15, GP-16), and applies its damage through `domain/health/apply-damage.ts`, the one place health goes down. Rams (`combat/contact-damage-system.ts`) damage the touched ship once and sink the rammer. A ship at 0 health stops steering, firing, ramming and being hit from that step (`health/alive.ts`, GP-18); the destruction system then removes enemies and keeps the player as a wreck (D41).

## 6. Resource management _(implemented)_

- _(implemented)_ `scripts/sync-assets.mjs` copies the runtime subset of `assets/` into the git-ignored `public/game-assets/` before `dev` and `build`; `src/content/assets/served-assets.json` is the single definition of what is copied and where it is served (D24).
- _(implemented)_ `content/assets/sprite-bundles.ts` lists the sprite bundles (arena, ships, ship-parts, effects, ship-overlay) as numbered series or named lists; `presentation/pixi/assets/resolve-sprite-bundle.ts` expands them to aliases and URLs at 1× and 2×. A unit test checks that every sprite exists upstream and is served.
- _(implemented)_ `presentation/pixi/assets/sprite-loader.ts` loads the match bundles through Pixi `Assets` (strategy `throw`) with a progress callback shown on screen; a failure shows an accessible error with Retry, and combat never starts with missing textures (AR-05, UI-04). Pixi drops a failed file from its cache, so Retry fetches only what is missing.
- _(implemented)_ Textures are loaded once and reused across matches (the host is destroyed with `texture: false`; an E2E checks that a second match makes no sprite request). Per-match objects (views, pools, listeners, timers, ticker callback) are destroyed on exit or restart through a single `Disposer` that every creator registers with (AR-07).
- _(implemented)_ Cannonball and effect sprites come from per-match pools (`presentation/pixi/pool/sprite-pool.ts`) prewarmed to the sizes in `content/effects/effect-looks.ts`; a released sprite is hidden and reused, and the pools are destroyed with the match. At most `maxEffects` effects play at once; past that the oldest ends early (D46).
- _(implemented)_ Sounds are fetched and decoded once by the Web Audio player and reused; a sound that fails to load is skipped quietly (D47).
- _(implemented)_ Stage resize: the world has a fixed logical size; the stage is scaled to fit the viewport (letterbox), with renderer resolution set from `devicePixelRatio` (capped). Pointer coordinates go through the inverse transform, so input and arena limits stay correct at any size (AR-06).

## 7. Local persistence _(partly implemented)_

Versioned keys in localStorage, each read through a schema with defaults and a migration step: `pirate-battle/v1/options`, `.../sound`, `.../last-result`, `.../player`, `.../pending-records`, and the mock database `.../mock-db` with `.../mock-scenario`. A corrupt value falls back to defaults and never crashes the app.

_(implemented)_ `application/storage/stored-record.ts` reads and writes one key through the `KeyValueStorage` port (D50); `infrastructure/storage/browser-key-value-storage.ts` wraps localStorage and swallows its errors (private mode, full quota). Options (`application/options/options-store.ts`) and mute (`application/audio/stored-sound-settings.ts`) are stored; the keys live in `application/storage/storage-keys.ts`.

## 8. Ranking and history integration _(planned)_

- Contracts in `src/contracts/` (types plus runtime schemas) are used by the Axios API modules and by the MSW handlers.
- Endpoints: `GET /api/leaderboard?sessionSeconds&spawnIntervalSeconds&page&pageSize`, `GET /api/players/:playerId/matches?page&pageSize`, `PUT /api/matches/:matchId` (idempotent upsert: creates once, returns the existing record afterwards).
- Ranking compares only matches with the same configuration; order is score desc, then playedAt asc, then matchId asc (deterministic).
- TanStack Query: query keys include every parameter; `placeholderData` keeps the previous page while the next loads; retries with backoff on network and 5xx only; refetch on window focus and when a tab is shown again. Because each key keeps its own latest response, a late answer for an old key never overwrites the current view (DA-07).
- **Record outbox:** when a match ends, the record (with a client-generated `matchId`) is written to the pending list before any request. A mutation sends it; success removes it and invalidates both tabs. Failures keep it pending across refresh, a retry button and app start resend it, and the idempotent `PUT` makes resends safe (DA-08, DA-09). The outbox runs independently of the screens, so a new match can start while a record is pending (DA-10).

## 9. MSW and network scenarios _(planned)_

The service worker file ships in `public/` and starts before React in every build, including the published one (MS-11). Handlers read and write a mock database persisted in localStorage and seeded from fixtures. A scenario registry modifies handlers (latency, failure, empty, paging, out-of-order, timeout after write, outage then recovery) with a seeded random source; scenarios are selected through a dev panel or `?scenario=` and reset through the same panel.

## 10. Test instrumentation

With `?test=1` `src/testing/test-bridge.ts` exposes `window.__pirateBattle` with: set seed, switch to the manual clock and advance it, read a frozen state probe (`match-probe.ts`: seed, phase, time, steps, score, end reason, remaining time, and entities with faction, ship type, position, health and wreck state). `app/create-game-services.ts` installs it and hands its `MatchInstrumentation` (an application port) to the screens; production gets an inert one. It never sets state directly; Playwright still presses the real controls, so rules, input, collisions and rendering run for real (TE-15, TE-16). Under the manual clock the stage draws one frame after each advance instead of every display frame (D45).

## 11. Balancing decisions and limitations

Default numbers and their reasoning are in [docs/planning/GDD.md](docs/planning/GDD.md). Known limitations are listed in [docs/planning/ROADMAP.md](docs/planning/ROADMAP.md) under "Known debt" and will be summarised here at delivery.
