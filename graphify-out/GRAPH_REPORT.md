# Graph Report - Jungle Gaming  (2026-12-01)

## Corpus Check
- 379 files · ~309,588 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 8, (none) 4, .xml 2)

## Summary
- 1784 nodes · 5173 edges · 87 communities (80 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 87 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2ad78e7b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Desafio React & Pixi JS — Pirate Battle
- docs/README.md
- ports/match-records-api.ts
- Game design document
- resolve-sprite-bundle.ts
- gameplay-config.ts
- keyboard-device.ts
- event-effects.ts
- entity-view.ts
- world.ts
- CLAUDE.md
- .prettierrc.json
- eslint.config.js
- with
- with
- MatchScreen.tsx
- compilerOptions
- mockServiceWorker.js
- scripts
- compilerOptions
- compilerOptions
- vitest
- compilerOptions
- match-stage.spec.ts
- vercel.json
- tsconfig.json
- ship-art.test.ts
- CaptainsLogScreen.tsx
- devDependencies
- enemy.test.ts
- match-probe.ts
- match-session.ts
- SimulationRunner
- Requirements traceability matrix
- HistoryTab.tsx
- Pirate Battle
- record-outbox.ts
- game-host.ts
- game-services.ts
- useGameServices
- Code standards: reuse, permanence and scale
- Asset catalog
- create-game-services.ts
- projectile.test.ts
- CREDITS.md
- Challenge source
- package.json
- default-gameplay-config.ts
- effect-looks.ts
- vitest
- main.tsx
- pixi.js
- react
- MatchHud.tsx
- audio.test.ts
- vec2.ts
- measure-match.mjs
- 3. Backlog
- match-record.ts
- Working guide for agents and contributors
- createRecordsHandlers
- testing/test-bridge.ts
- movement.test.ts
- entity.ts
- Vec2
- match-record.ts
- heading.ts
- build-match-record.ts
- match-events.ts
- GameHost
- MatchSession
- keyboard-device.ts
- StoredRecord
- shooter-behaviour.ts
- FrameClock
- SPEC: Playwright coverage (P7)
- start-mock-server.ts
- HealthBarView
- effect.test.ts
- ResultScreen.tsx
- randomInt
- options-store.ts
- scenarios/index.ts
- Performance and memory report
- vite
- @eslint/js
- E2E.md

## God Nodes (most connected - your core abstractions)
1. `vitest` - 52 edges
2. `react` - 47 edges
3. `useGameServices()` - 40 edges
4. `World` - 39 edges
5. `Vec2` - 39 edges
6. `GameButton()` - 29 edges
7. `MatchConfig` - 27 edges
8. `queryEntities()` - 27 edges
9. `MatchRecord` - 26 edges
10. `Entity` - 26 edges

## Surprising Connections (you probably didn't know these)
- `1. Big picture` --references--> `World`  [INFERRED]
  ARCHITECTURE.md → src/domain/world/world.ts
- `7. Local persistence _(implemented)_` --references--> `KeyValueStorage`  [INFERRED]
  ARCHITECTURE.md → src/application/ports/key-value-storage.ts
- `4. Extension points (follow the pattern)` --references--> `Entity`  [INFERRED]
  docs/process/CODE_STANDARDS.md → src/domain/world/entity.ts
- `9. MSW and network scenarios _(implemented)_` --references--> `NetworkScenarios`  [INFERRED]
  ARCHITECTURE.md → src/application/ports/network-scenarios.ts
- `3. React and PixiJS integration _(implemented)_` --references--> `MatchSession`  [INFERRED]
  ARCHITECTURE.md → src/application/match/match-session.ts

## Import Cycles
- None detected.

## Communities (87 total, 7 thin omitted)

### Community 0 - "Desafio React & Pixi JS — Pirate Battle"
Cohesion: 0.11
Nodes (18): 10. Critérios de avaliação, 11. Entrega, 1. Stack obrigatória, 2. Gameplay, 3. Telas e configurações, 4. PixiJS e arquitetura, 5. Ranking e histórico de partidas, 6. Mocking com MSW (+10 more)

### Community 2 - "ports/match-records-api.ts"
Cohesion: 0.19
Nodes (11): 8. Ranking and history integration _(implemented)_, axios, ApiFailure, MatchRecordsApi, HistoryPage, LeaderboardPage, LeaderboardQuery, RecordMatchResponse (+3 more)

### Community 3 - "Game design document"
Cohesion: 0.15
Nodes (13): 10. Damage stages and feedback, 11. Screens, 12. Balancing notes, 1. Pitch, 2. Units, 3. Arena, 4. Controls, 5. Player ship (+5 more)

### Community 4 - "resolve-sprite-bundle.ts"
Cohesion: 0.14
Nodes (21): spriteBundles, SpriteGroup, aliasOf(), fileNamesOf(), listAlias(), pickSpriteSource(), ResolvedSprite, resolveSpriteBundle() (+13 more)

### Community 5 - "gameplay-config.ts"
Cohesion: 0.06
Nodes (50): arenaDecorations, Decoration, mossyRock, plant, rock, arenaMap, terrainIds, TerrainTiles (+42 more)

### Community 6 - "keyboard-device.ts"
Cohesion: 0.15
Nodes (17): ActionSink, KeyboardInputOptions, actionLabels, commandLabels, keyLabels, keyBindings, ControlAction, controlActions (+9 more)

### Community 7 - "event-effects.ts"
Cohesion: 0.18
Nodes (14): debrisEffect(), Effect, effectAge(), EffectPlacement, EffectKit, EffectTextures, at(), EventEffect (+6 more)

### Community 8 - "entity-view.ts"
Cohesion: 0.14
Nodes (11): projectileViewFactory, shipViewFactory, StageLayers, EntityView, EntityViewFactory, entityViewFactories, ViewContext, ViewFrame (+3 more)

### Community 9 - "world.ts"
Cohesion: 0.16
Nodes (16): setTrigger(), contactDamageSystem, hitsSystem, playerControlSystem, triggerOf, isAlive(), applyDamage(), withHealth() (+8 more)

### Community 10 - "CLAUDE.md"
Cohesion: 0.40
Nodes (4): Branches and code standards, graphify, Planning docs, Project

### Community 11 - ".prettierrc.json"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

### Community 12 - "eslint.config.js"
Cohesion: 0.12
Nodes (16): LAYER_IMPORTS, LAYERS, PURE_LAYER_GLOBALS, PURE_LAYER_PROPERTIES, eslint-config-prettier@^10.1.9, eslint-plugin-boundaries@^7.4.5, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.8 (+8 more)

### Community 13 - "with"
Cohesion: 0.10
Nodes (19): if, name, runs-on, steps, jobs, baselines, name, on (+11 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (28): name, runs-on, steps, concurrency, cancel-in-progress, group, name, needs (+20 more)

### Community 15 - "MatchScreen.tsx"
Cohesion: 0.13
Nodes (14): standardRuleset, recordMatchEnd(), StageConfig, stageConfig, MatchScreen, MatchEndPanel(), MatchScreen(), MatchScreenProps (+6 more)

### Community 16 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, module, moduleDetection, moduleResolution, noEmit (+12 more)

### Community 17 - "mockServiceWorker.js"
Cohesion: 0.15
Nodes (17): activeClientIds, activeClientIdsRestorePromise, activeClientIdsStorePromise, getResponse(), handleRequest(), IS_MOCKED_RESPONSE, notifyClient(), pendingRequests (+9 more)

### Community 18 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, assets:sync, build, dev, e2e, e2e:report, format, format:check (+10 more)

### Community 19 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, composite, jsx, lib, tsBuildInfoFile, types, exclude, extends (+2 more)

### Community 20 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, composite, jsx, lib, tsBuildInfoFile, types, extends, include (+1 more)

### Community 21 - "vitest"
Cohesion: 0.14
Nodes (21): playerOptionLimits, checkField(), NumericLimit, OptionError, OptionErrorCode, PlayerOptionField, toFixedUnits(), validatePlayerOptions() (+13 more)

### Community 22 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, composite, lib, tsBuildInfoFile, types, extends, include, ./tsconfig.base.json

### Community 23 - "match-stage.spec.ts"
Cohesion: 0.10
Nodes (30): ConsoleGuardOptions, test, ARENA, played(), stepCount(), expectNoAxeViolations(), fightBack(), wrapAngle() (+22 more)

### Community 24 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

### Community 26 - "ship-art.test.ts"
Cohesion: 0.16
Nodes (21): effectLooks, RingLook, enemyHealthBar, HealthBarFill, HealthBarLook, playerHealthBar, enemyShipLooks, playerShipLook (+13 more)

### Community 27 - "CaptainsLogScreen.tsx"
Cohesion: 0.15
Nodes (19): ResultSummary(), useLastResult(), Navigate, ScreenId, ScreenRoute, ResultRoute(), RouteOf, ScreenRenderer (+11 more)

### Community 28 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, @axe-core/playwright@^4.14.1, eslint@^10.16.0, eslint-import-resolver-typescript@^4.4.5, msw@^3.0.8, @playwright/test@^1.65.1, prettier@^3.10.1, @types/react-dom@^19.3.0 (+8 more)

### Community 29 - "enemy.test.ts"
Cohesion: 0.17
Nodes (27): cellCentre(), islandCollisionSystem, runBehaviour(), createEnemyBehaviourSystem(), fight(), ring, ENEMY_WEAPON_SLOT, spawnEnemy() (+19 more)

### Community 30 - "match-probe.ts"
Cohesion: 0.39
Nodes (6): deepFreeze(), EntityKind, EntityProbe, kindOf(), probeMatch(), shipTypeOf()

### Community 31 - "match-session.ts"
Cohesion: 0.17
Nodes (19): MatchRuleset, MatchSessionOptions, SimulationRunnerOptions, createMatchConfig(), MatchConfig, IDLE_INTENTS, PlayerIntents, destructionSystem (+11 more)

### Community 33 - "Requirements traceability matrix"
Cohesion: 0.18
Nodes (11): AR: PixiJS and architecture (§4), DA: Ranking and history (§5), DL: Delivery (§10, §11), GP: Gameplay (§2), MS: MSW (§6), PF: Performance (§9), Requirements traceability matrix, SC: Screens and options (§3) (+3 more)

### Community 34 - "HistoryTab.tsx"
Cohesion: 0.11
Nodes (25): captainsLog, Page, useLeaderboard(), useMatchHistory(), CaptainsLogTab, CaptainsLogScreen(), CaptainsLogScreenProps, tabs (+17 more)

### Community 35 - "Pirate Battle"
Cohesion: 0.18
Nodes (11): AI assistance, Assets and credits, Commands, Controls, Environment variables, Gameplay configuration, Network scenarios, Pirate Battle (+3 more)

### Community 36 - "record-outbox.ts"
Cohesion: 0.13
Nodes (21): zod, createSoundSettings(), createStoredSoundSettings(), soundSettingsSchema, CaptainNameValidation, validateCaptainName(), createPlayerProfileStore(), defaultCaptainName() (+13 more)

### Community 37 - "game-host.ts"
Cohesion: 0.15
Nodes (16): createGameHost(), createLayers(), GameHostOptions, StageLayer, stageLayers, computeViewportFit(), renderResolution(), Size (+8 more)

### Community 38 - "game-services.ts"
Cohesion: 0.11
Nodes (20): 11. Balancing decisions and limitations, 1. Big picture, 2. Source layout, 4. Simulation loop _(implemented)_, 5. Collisions _(implemented)_, 7. Local persistence _(implemented)_, 9. MSW and network scenarios _(implemented)_, Architecture (+12 more)

### Community 39 - "useGameServices"
Cohesion: 0.18
Nodes (14): @tanstack/react-query, App(), RecordState, recordsKeys, RecordOutboxRunner(), RecordStatus(), statusText, usePendingRecords() (+6 more)

### Community 40 - "Code standards: reuse, permanence and scale"
Cohesion: 0.25
Nodes (8): 1. Principles, 2. Where each thing lives, 3. Reuse, 4. Extension points (follow the pattern), 5. Scaling to new mechanics, 6. Size, cohesion and clarity, 7. PR checklist (reuse and permanence), Code standards: reuse, permanence and scale

### Community 41 - "Asset catalog"
Cohesion: 0.29
Nodes (7): 1. Folder map, 2. Ships: colour × damage stage, 3. Tile sheet, 4. Effects and ship parts, 5. UI atlas frames, 6. Sounds, Asset catalog

### Community 42 - "create-game-services.ts"
Cohesion: 0.16
Nodes (16): attachKeyboard(), attachPageFocus(), createGameServices(), createSeed(), createSoundPlayer(), createNetworkScenarios(), FocusLoss, createLastResultStore() (+8 more)

### Community 43 - "projectile.test.ts"
Cohesion: 0.09
Nodes (31): createFixedStepLoop(), FixedStepLoop, FixedStepLoopOptions, createSimulationRunner(), countingLoop(), setup(), matchWorld(), pipeline (+23 more)

### Community 44 - "CREDITS.md"
Cohesion: 0.67
Nodes (3): Credits and licences, Derived assets, Game assets

### Community 45 - "Challenge source"
Cohesion: 0.67
Nodes (3): Challenge source, Rules, What was imported

### Community 46 - "package.json"
Cohesion: 0.14
Nodes (13): description, @types/node@^24.19.4, @types/react@^19.3.3, engines, node, msw, workerDirectory, name (+5 more)

### Community 47 - "default-gameplay-config.ts"
Cohesion: 0.26
Nodes (9): P1 Engine core (2 days), enemyTypeIds, enemyTypes, spawnTable, chaserShip, playerShip, shooterShip, GameplayConfig (+1 more)

### Community 48 - "effect-looks.ts"
Cohesion: 0.14
Nodes (20): explosionSprites, fireSprites, shipOverlaySprites, shipPartSprites, shipSprites, SpriteBundle, SpriteGroupBase, SpriteList (+12 more)

### Community 49 - "vitest"
Cohesion: 0.20
Nodes (12): vitest, createActionState(), createMatchSession(), playSeconds(), positions(), randomSpawner, createPauseController(), setUp() (+4 more)

### Community 50 - "main.tsx"
Cohesion: 0.23
Nodes (9): AppProviders(), browserStorage(), bootstrap(), MissingRootElementError, isRetryable(), createBrowserKeyValueStorage(), createQueryClient(), retry() (+1 more)

### Community 51 - "pixi.js"
Cohesion: 0.25
Nodes (8): dependencies, axios@^1.21.1, pixi.js@^8.23.0, react@^19.3.1, react-dom@^19.3.1, @tanstack/react-query@^5.108.4, zod@^4.6.7, react-dom

### Community 52 - "react"
Cohesion: 0.11
Nodes (29): react, SoundSettings, CaptainNameError, captainNameLimits, SoundToggle(), useFocusOnOpen(), focusableIn(), focusableSelector (+21 more)

### Community 53 - "MatchHud.tsx"
Cohesion: 0.11
Nodes (28): MatchStatus, ServedAssetsConfig, servedAssetsConfig, TouchButton, TouchCluster, touchLayout, TouchSlot, NineSlice (+20 more)

### Community 54 - "audio.test.ts"
Cohesion: 0.07
Nodes (34): context, createCuePlayer(), CuePlayer, soundsOfCues(), cuesForEvent(), EventSound, EventSoundContext, eventSounds (+26 more)

### Community 55 - "vec2.ts"
Cohesion: 0.15
Nodes (17): SpatialHash, clampAxis(), clampCircleInside(), closestPointOnSegment(), Rect, segmentCircleEntry(), add(), clampLength() (+9 more)

### Community 56 - "measure-match.mjs"
Cohesion: 0.05
Nodes (31): after, before, [beforePath, afterPath, filter], rows, aimingPilot(), result, samples, started (+23 more)

### Community 57 - "3. Backlog"
Cohesion: 0.14
Nodes (14): 1. Estimate, 2. In progress, 3. Backlog, 4. Open questions for the project owner, 5. Known debt, P0 Foundation (1 day), P2 Gameplay rules (3 days), P3 Rendering and feedback (1.5 days) (+6 more)

### Community 58 - "match-record.ts"
Cohesion: 0.17
Nodes (19): historyOrder(), historyPageSchema, historyQuerySchema, LeaderboardEntry, leaderboardEntrySchema, leaderboardPageSchema, leaderboardQuerySchema, rankingOrder() (+11 more)

### Community 59 - "Working guide for agents and contributors"
Cohesion: 0.25
Nodes (8): 0. Branches and delivery (read first), 1. Before starting a task, 3. Checks before saying a task is done, 4. Conflict zones, 5. Parallel work, 6. Handoff when finishing, 7. Writing documentation, Working guide for agents and contributors

### Community 60 - "createRecordsHandlers"
Cohesion: 0.19
Nodes (12): apiBasePath, ApiErrorBody, apiErrorBodySchema, apiRoutePatterns, apiRoutes, badRequest(), createRecordsHandlers(), pageOf() (+4 more)

### Community 61 - "testing/test-bridge.ts"
Cohesion: 0.11
Nodes (19): 10. Test instrumentation, MatchInstrumentation, noMatchInstrumentation, SoundLoop, SoundPlayer, SoundId, UNLOCK_EVENTS, WebAudioSoundPlayerOptions (+11 more)

### Community 62 - "movement.test.ts"
Cohesion: 0.10
Nodes (33): defaultGameplayConfig, arenaRect(), Cell, cellAt(), cellRect(), isInsideArena(), sand, createIslandGrid() (+25 more)

### Community 63 - "entity.ts"
Cohesion: 0.20
Nodes (16): Armament, Ram, ProjectileConfig, DamageCause, Wreck, Motion, Projectile, ShipContact (+8 more)

### Community 64 - "Vec2"
Cohesion: 0.19
Nodes (14): Exit, createArmament(), WeaponMount, ProjectileLaunch, ShipStats, WeaponId, KinematicState, ProjectileExpiry (+6 more)

### Community 65 - "match-record.ts"
Cohesion: 0.15
Nodes (14): MatchRecord, MatchSetup, MockDb, captains, FIRST_MATCH, fixtureId(), otherCaptainsMatches(), setups (+6 more)

### Community 66 - "heading.ts"
Cohesion: 0.27
Nodes (13): projectileLaunches(), createHelm(), Helm, run(), stepShipKinematics(), angleDelta(), degreesToRadians(), headingRight() (+5 more)

### Community 67 - "build-match-record.ts"
Cohesion: 0.16
Nodes (8): PlayerProfile, buildMatchRecord(), BuildMatchRecordOptions, MatchNotEndedError, LastResultStore, RecordMatchEndOptions, RecordOutbox, remainingSeconds()

### Community 68 - "match-events.ts"
Cohesion: 0.15
Nodes (9): createMatchEventHub(), MatchEventHub, MatchEvents, DomainEventsByType, createEventBus(), EventBus, EventHandler, TestEvents (+1 more)

### Community 69 - "GameHost"
Cohesion: 0.13
Nodes (7): 3. React and PixiJS integration _(implemented)_, 6. Resource management _(implemented)_, 2. Flow of a task, GameHost, Cleanup, createDisposer(), Disposer

### Community 70 - "MatchSession"
Cohesion: 0.15
Nodes (7): ActionState, MatchSession, PauseController, PauseControllerOptions, PauseReason, MatchPauseDialogProps, MatchRun

### Community 71 - "keyboard-device.ts"
Cohesion: 0.31
Nodes (7): attachKeyboardDevice(), Binding, DuplicateKeyBindingError, indexBindings(), isKeyboardEvent(), FakeKeyboardEvent, setup()

### Community 73 - "shooter-behaviour.ts"
Cohesion: 0.16
Nodes (17): EnemyTypeConfig, BehaviourConfig, BehaviourKind, ChaserBehaviourConfig, ShooterBehaviourConfig, BehaviourContext, BehaviourModule, BehaviourOf (+9 more)

### Community 74 - "FrameClock"
Cohesion: 0.20
Nodes (7): FrameCallback, FrameClock, drawOnDemand(), createTickerFrameClock(), TickerLike, useMatchSession(), ManualFrameClock

### Community 75 - "SPEC: Playwright coverage (P7)"
Cohesion: 0.40
Nodes (5): Decisions, Out of scope, SPEC: Playwright coverage (P7), The 12 challenge areas, What the evaluator sees

### Community 76 - "start-mock-server.ts"
Cohesion: 0.15
Nodes (12): msw, createMockDb(), load(), MockStorage, createHandlers(), isNetworkScenarioId(), NetworkScenarioId, MockScenarioInfo (+4 more)

### Community 78 - "effect.test.ts"
Cohesion: 0.14
Nodes (14): pixi.js, createEffectPlayer(), EffectPlayer, frameTextures, place, pool(), run(), textures (+6 more)

### Community 79 - "ResultScreen.tsx"
Cohesion: 0.36
Nodes (6): EndReason, MatchEndedEvent, ResultSummaryProps, MatchEndPanelProps, endReasonText, endTitle

### Community 80 - "randomInt"
Cohesion: 0.40
Nodes (6): nextEnemyType(), quick(), pickWeighted(), randomInt(), randomRange(), RandomSource

### Community 82 - "options-store.ts"
Cohesion: 0.20
Nodes (11): createOptionsStore(), OptionsStore, OptionsStoreOptions, playerOptionsSchema, OptionsValidation, PlayerOptionLimits, PlayerOptions, createSnapshotStore() (+3 more)

### Community 83 - "scenarios/index.ts"
Cohesion: 0.24
Nodes (6): defaultScenarioId, unavailable, MockFailure, MockRequest, MockRoute, NetworkScenario

### Community 84 - "Performance and memory report"
Cohesion: 0.25
Nodes (7): Frame rate over a 3-minute match (PF-01, PF-02), Investigating the growth, Limitations, Memory over 5 start, play and leave cycles (PF-03, AR-07), Performance and memory report, React stays off the frame loop (AR-04), Reference environment

### Community 85 - "vite"
Cohesion: 0.40
Nodes (4): vite@^8.4.0, @vitejs/plugin-react@^6.3.0, vite, @vitejs/plugin-react

## Knowledge Gaps
- **3 isolated node(s):** `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 498 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `ports/match-records-api.ts`, `gameplay-config.ts`, `keyboard-device.ts`, `entity-view.ts`, `world.ts`, `vitest`, `ship-art.test.ts`, `devDependencies`, `enemy.test.ts`, `match-session.ts`, `HistoryTab.tsx`, `record-outbox.ts`, `game-host.ts`, `create-game-services.ts`, `projectile.test.ts`, `package.json`, `MatchHud.tsx`, `audio.test.ts`, `measure-match.mjs`, `match-record.ts`, `testing/test-bridge.ts`, `movement.test.ts`, `match-record.ts`, `heading.ts`, `match-events.ts`, `GameHost`, `keyboard-device.ts`, `FrameClock`, `effect.test.ts`, `randomInt`, `options-store.ts`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `World` (e.g. with `1. Big picture` and `Decisions`) actually correct?**
  _`World` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Desafio React & Pixi JS — Pirate Battle` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `Decisions` connect `game-services.ts` to `docs/README.md`, `record-outbox.ts`, `GameHost`, `world.ts`, `CaptainsLogScreen.tsx`, `testing/test-bridge.ts`, `match-session.ts`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `resolve-sprite-bundle.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13538461538461538 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `HistoryTab.tsx`, `resolve-sprite-bundle.ts`, `game-host.ts`, `game-services.ts`, `useGameServices`, `FrameClock`, `package.json`, `MatchScreen.tsx`, `main.tsx`, `pixi.js`, `MatchHud.tsx`, `audio.test.ts`, `vitest`, `CaptainsLogScreen.tsx`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._