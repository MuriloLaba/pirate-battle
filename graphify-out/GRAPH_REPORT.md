# Graph Report - Jungle Gaming  (2026-12-01)

## Corpus Check
- 377 files · ~301,448 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 8, (none) 4, .xml 2)

## Summary
- 1775 nodes · 5149 edges · 88 communities (82 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 85 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e4fe35cf`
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
- projectile.test.ts
- MatchRecord
- vitest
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
- match-session.ts
- CREDITS.md
- Challenge source
- package.json
- audio.test.ts
- effect-looks.ts
- use-match-session.ts
- main.tsx
- pixi.js
- react
- MatchHud.tsx
- match-audio.ts
- 2. Gameplay
- measure-match.mjs
- 3. Backlog
- records-handlers.ts
- Working guide for agents and contributors
- createRecordsHandlers
- testing/test-bridge.ts
- heading.ts
- entity.ts
- vec2.ts
- match-record.ts
- Architecture
- match-status.ts
- match-events.ts
- GameHost
- MatchPauseDialog.tsx
- use-game-host.ts
- StoredRecord
- behaviour-module.ts
- FrameClock
- SPEC: Playwright coverage (P7)
- start-mock-server.ts
- use-match-session.ts
- attach-match-view.ts
- ResultScreen.tsx
- spawn-ship.ts
- Vec2
- player-profile.ts
- scenarios/index.ts
- Performance and memory report
- vite
- @eslint/js
- eslint-plugin-react-hooks

## God Nodes (most connected - your core abstractions)
1. `vitest` - 52 edges
2. `react` - 47 edges
3. `World` - 39 edges
4. `Vec2` - 39 edges
5. `useGameServices()` - 38 edges
6. `GameButton()` - 29 edges
7. `MatchConfig` - 27 edges
8. `queryEntities()` - 27 edges
9. `MatchRecord` - 26 edges
10. `Entity` - 26 edges

## Surprising Connections (you probably didn't know these)
- `7. Local persistence _(implemented)_` --references--> `KeyValueStorage`  [INFERRED]
  ARCHITECTURE.md → src/application/ports/key-value-storage.ts
- `4. Simulation loop _(implemented)_` --references--> `AttachPageFocus`  [INFERRED]
  ARCHITECTURE.md → src/application/ports/page-focus.ts
- `4. Extension points (follow the pattern)` --references--> `Entity`  [INFERRED]
  docs/process/CODE_STANDARDS.md → src/domain/world/entity.ts
- `1. Big picture` --references--> `World`  [INFERRED]
  ARCHITECTURE.md → src/domain/world/world.ts
- `Decisions` --references--> `MatchRuleset`  [INFERRED]
  docs/architecture/DECISIONS.md → src/application/match/match-ruleset.ts

## Import Cycles
- None detected.

## Communities (88 total, 6 thin omitted)

### Community 0 - "Desafio React & Pixi JS — Pirate Battle"
Cohesion: 0.17
Nodes (12): 10. Critérios de avaliação, 11. Entrega, 1. Stack obrigatória, 3. Telas e configurações, 4. PixiJS e arquitetura, 5. Ranking e histórico de partidas, 6. Mocking com MSW, 7. Interface, assets e acessibilidade (+4 more)

### Community 2 - "ports/match-records-api.ts"
Cohesion: 0.18
Nodes (12): 8. Ranking and history integration _(implemented)_, axios, ApiFailure, MatchRecordsApi, HistoryPage, LeaderboardPage, LeaderboardQuery, RecordMatchResponse (+4 more)

### Community 3 - "Game design document"
Cohesion: 0.15
Nodes (13): 10. Damage stages and feedback, 11. Screens, 12. Balancing notes, 1. Pitch, 2. Units, 3. Arena, 4. Controls, 5. Player ship (+5 more)

### Community 4 - "resolve-sprite-bundle.ts"
Cohesion: 0.11
Nodes (25): spriteBundles, SpriteGroup, aliasOf(), fileNamesOf(), listAlias(), pickSpriteSource(), ResolvedSprite, resolveSpriteBundle() (+17 more)

### Community 5 - "gameplay-config.ts"
Cohesion: 0.05
Nodes (61): arenaDecorations, Decoration, mossyRock, plant, rock, arenaMap, terrainIds, TerrainTiles (+53 more)

### Community 6 - "keyboard-device.ts"
Cohesion: 0.12
Nodes (22): ActionSink, KeyboardInputOptions, actionLabels, commandLabels, keyLabels, keyBindings, ControlAction, controlActions (+14 more)

### Community 7 - "event-effects.ts"
Cohesion: 0.16
Nodes (17): debrisEffect(), Effect, effectAge(), EffectPlacement, EffectKit, frameTextures, place, textures (+9 more)

### Community 8 - "entity-view.ts"
Cohesion: 0.18
Nodes (9): StageLayers, EntityView, EntityViewFactory, ViewContext, ViewFrame, createViewSync(), context, frame (+1 more)

### Community 9 - "world.ts"
Cohesion: 0.05
Nodes (99): MatchRuleset, MatchSessionOptions, SimulationRunnerOptions, enemyTypeIds, arenaRect(), Cell, cellAt(), cellCentre() (+91 more)

### Community 10 - "CLAUDE.md"
Cohesion: 0.40
Nodes (4): Branches and code standards, graphify, Planning docs, Project

### Community 11 - ".prettierrc.json"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

### Community 12 - "eslint.config.js"
Cohesion: 0.13
Nodes (14): LAYER_IMPORTS, LAYERS, PURE_LAYER_GLOBALS, PURE_LAYER_PROPERTIES, eslint-config-prettier@^10.1.9, eslint-plugin-boundaries@^7.4.5, eslint-plugin-react-refresh@^0.5.8, globals@^17.14.0 (+6 more)

### Community 13 - "with"
Cohesion: 0.10
Nodes (19): if, name, runs-on, steps, jobs, baselines, name, on (+11 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (28): name, runs-on, steps, concurrency, cancel-in-progress, group, name, needs (+20 more)

### Community 15 - "MatchScreen.tsx"
Cohesion: 0.18
Nodes (11): recordMatchEnd(), StageConfig, stageConfig, MatchScreen, MatchScreen(), MatchScreenProps, commandHandlers, useMatchKeyboard() (+3 more)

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
Nodes (21): playerOptionLimits, errorCodes(), checkField(), NumericLimit, OptionError, OptionErrorCode, PlayerOptionField, toFixedUnits() (+13 more)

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
Cohesion: 0.15
Nodes (21): shipSprites, enemyHealthBar, HealthBarFill, HealthBarLook, playerHealthBar, enemyShipLooks, playerShipLook, ShipLook (+13 more)

### Community 27 - "CaptainsLogScreen.tsx"
Cohesion: 0.15
Nodes (17): CaptainsLogTab, Navigate, ScreenId, ScreenRoute, ResultRoute(), RouteOf, ScreenRenderer, screens (+9 more)

### Community 28 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, @axe-core/playwright@^4.14.1, eslint@^10.16.0, eslint-import-resolver-typescript@^4.4.5, msw@^3.0.8, @playwright/test@^1.65.1, prettier@^3.10.1, @types/node@^24.19.4 (+8 more)

### Community 29 - "projectile.test.ts"
Cohesion: 0.14
Nodes (19): EventSound, EventSoundContext, eventSounds, expirySounds, weaponSounds, ProjectileLaunch, ProjectileConfig, ProjectileExpiry (+11 more)

### Community 30 - "MatchRecord"
Cohesion: 0.14
Nodes (9): PlayerProfile, ApiFailureKind, buildMatchRecord(), BuildMatchRecordOptions, MatchNotEndedError, LastResultStore, RecordMatchEndOptions, OutboxEntry (+1 more)

### Community 31 - "vitest"
Cohesion: 0.21
Nodes (9): vitest, createActionState(), setUp(), IDLE_INTENTS, intentsFromActions(), FakeKeyboardEvent, setup(), FakePointerEvent (+1 more)

### Community 33 - "Requirements traceability matrix"
Cohesion: 0.18
Nodes (11): AR: PixiJS and architecture (§4), DA: Ranking and history (§5), DL: Delivery (§10, §11), GP: Gameplay (§2), MS: MSW (§6), PF: Performance (§9), Requirements traceability matrix, SC: Screens and options (§3) (+3 more)

### Community 34 - "HistoryTab.tsx"
Cohesion: 0.27
Nodes (11): captainsLog, useLeaderboard(), useMatchHistory(), HistoryTab(), dateFormat, formatDuration(), formatPlayedAt(), setupText() (+3 more)

### Community 35 - "Pirate Battle"
Cohesion: 0.20
Nodes (10): Assets and credits, Commands, Controls, Environment variables, Gameplay configuration, Network scenarios, Pirate Battle, Setup (+2 more)

### Community 36 - "record-outbox.ts"
Cohesion: 0.19
Nodes (12): zod, createStoredSoundSettings(), soundSettingsSchema, KeyValueStorage, OutboxSnapshot, storedSchema, createMemoryKeyValueStorage(), storageKeys (+4 more)

### Community 37 - "game-host.ts"
Cohesion: 0.26
Nodes (12): createGameHost(), createLayers(), GameHostOptions, StageLayer, stageLayers, computeViewportFit(), renderResolution(), Size (+4 more)

### Community 38 - "game-services.ts"
Cohesion: 0.19
Nodes (10): 9. MSW and network scenarios _(implemented)_, AppProvidersProps, SoundSettingsStore, AttachKeyboard, NetworkScenarioInfo, NetworkScenarios, GameServices, GameServicesContext (+2 more)

### Community 39 - "useGameServices"
Cohesion: 0.16
Nodes (15): createCuePlayer(), CaptainNameError, captainNameLimits, RecordState, RecordStatus(), statusText, usePendingRecords(), useRecordState() (+7 more)

### Community 40 - "Code standards: reuse, permanence and scale"
Cohesion: 0.25
Nodes (8): 1. Principles, 2. Where each thing lives, 3. Reuse, 4. Extension points (follow the pattern), 5. Scaling to new mechanics, 6. Size, cohesion and clarity, 7. PR checklist (reuse and permanence), Code standards: reuse, permanence and scale

### Community 41 - "Asset catalog"
Cohesion: 0.29
Nodes (7): 1. Folder map, 2. Ships: colour × damage stage, 3. Tile sheet, 4. Effects and ship parts, 5. UI atlas frames, 6. Sounds, Asset catalog

### Community 42 - "create-game-services.ts"
Cohesion: 0.11
Nodes (19): Decisions, attachKeyboard(), attachPageFocus(), createGameServices(), createSeed(), createSoundPlayer(), createNetworkScenarios(), AttachPageFocus (+11 more)

### Community 43 - "match-session.ts"
Cohesion: 0.13
Nodes (20): createFixedStepLoop(), FixedStepLoop, FixedStepLoopOptions, createMatchEventHub(), createMatchSession(), playSeconds(), positions(), randomSpawner (+12 more)

### Community 44 - "CREDITS.md"
Cohesion: 0.67
Nodes (3): Credits and licences, Derived assets, Game assets

### Community 45 - "Challenge source"
Cohesion: 0.67
Nodes (3): Challenge source, Rules, What was imported

### Community 46 - "package.json"
Cohesion: 0.14
Nodes (13): description, @types/react@^19.3.3, typescript@~6.0.3, engines, node, msw, workerDirectory, name (+5 more)

### Community 47 - "audio.test.ts"
Cohesion: 0.17
Nodes (14): context, cuesForEvent(), attachMatchAudio(), cuesForStatus(), standardRuleset, enemyTypes, spawnTable, chaserShip (+6 more)

### Community 48 - "effect-looks.ts"
Cohesion: 0.14
Nodes (21): explosionSprites, fireSprites, shipOverlaySprites, shipPartSprites, SpriteBundle, SpriteGroupBase, SpriteList, SpriteSeries (+13 more)

### Community 49 - "use-match-session.ts"
Cohesion: 0.14
Nodes (7): ActionState, MatchSession, MatchStatusStore, PauseController, PauseControllerOptions, PauseReason, MatchRun

### Community 50 - "main.tsx"
Cohesion: 0.18
Nodes (13): App(), AppProviders(), browserStorage(), bootstrap(), MissingRootElementError, isRetryable(), createBrowserKeyValueStorage(), createQueryClient() (+5 more)

### Community 51 - "pixi.js"
Cohesion: 0.20
Nodes (10): dependencies, axios@^1.21.1, pixi.js@^8.23.0, react@^19.3.1, react-dom@^19.3.1, @tanstack/react-query@^5.108.4, zod@^4.6.7, react-dom (+2 more)

### Community 52 - "react"
Cohesion: 0.15
Nodes (23): react, useFocusOnOpen(), useLastResult(), ListState(), ListStateProps, LeaveButton(), MatchLoadingOverlay(), MatchLoadingOverlayProps (+15 more)

### Community 53 - "MatchHud.tsx"
Cohesion: 0.10
Nodes (29): ServedAssetsConfig, servedAssetsConfig, TouchButton, TouchCluster, touchLayout, TouchSlot, NineSlice, UiArt (+21 more)

### Community 54 - "match-audio.ts"
Cohesion: 0.12
Nodes (19): CuePlayer, soundsOfCues(), createSoundSettings(), SoundLoop, SoundPlayer, ambienceLoop, menuCues, SoundCue (+11 more)

### Community 55 - "2. Gameplay"
Cohesion: 0.33
Nodes (6): 2. Gameplay, Animações e feedback, Arena, colisões e combate, Inimigos, Jogador, Regras da partida

### Community 56 - "measure-match.mjs"
Cohesion: 0.06
Nodes (27): after, before, [beforePath, afterPath, filter], rows, aimingPilot(), result, samples, started (+19 more)

### Community 57 - "3. Backlog"
Cohesion: 0.14
Nodes (14): 1. Estimate, 2. In progress, 3. Backlog, 4. Open questions for the project owner, 5. Known debt, P0 Foundation (1 day), P2 Gameplay rules (3 days), P3 Rendering and feedback (1.5 days) (+6 more)

### Community 58 - "records-handlers.ts"
Cohesion: 0.19
Nodes (18): historyOrder(), historyPageSchema, historyQuerySchema, LeaderboardEntry, leaderboardEntrySchema, leaderboardPageSchema, leaderboardQuerySchema, rankingOrder() (+10 more)

### Community 59 - "Working guide for agents and contributors"
Cohesion: 0.25
Nodes (8): 0. Branches and delivery (read first), 1. Before starting a task, 3. Checks before saying a task is done, 4. Conflict zones, 5. Parallel work, 6. Handoff when finishing, 7. Writing documentation, Working guide for agents and contributors

### Community 60 - "createRecordsHandlers"
Cohesion: 0.13
Nodes (15): apiBasePath, ApiErrorBody, apiErrorBodySchema, apiRoutePatterns, apiRoutes, badRequest(), createRecordsHandlers(), pageOf() (+7 more)

### Community 61 - "testing/test-bridge.ts"
Cohesion: 0.20
Nodes (13): step(), deepFreeze(), EntityKind, kindOf(), probeMatch(), shipTypeOf(), createRecordingSoundPlayer(), createTestBridge() (+5 more)

### Community 62 - "heading.ts"
Cohesion: 0.22
Nodes (17): projectileLaunches(), ShipStats, steerToward(), atRest, context(), playerShip(), run(), stats (+9 more)

### Community 63 - "entity.ts"
Cohesion: 0.15
Nodes (17): Armament, Ram, getEnemyType(), DamageCause, Wreck, killPoints(), Helm, Motion (+9 more)

### Community 64 - "vec2.ts"
Cohesion: 0.27
Nodes (12): closestPointOnSegment(), segmentCircleEntry(), add(), clampLength(), dot(), length(), lengthSquared(), normalize() (+4 more)

### Community 65 - "match-record.ts"
Cohesion: 0.14
Nodes (17): endReasons, MatchRecord, MatchSetup, matchSetupSchema, recordMatchResponseSchema, MockDb, captains, FIRST_MATCH (+9 more)

### Community 66 - "Architecture"
Cohesion: 0.29
Nodes (7): 11. Balancing decisions and limitations, 1. Big picture, 2. Source layout, 4. Simulation loop _(implemented)_, 5. Collisions _(implemented)_, 7. Local persistence _(implemented)_, Architecture

### Community 67 - "match-status.ts"
Cohesion: 0.17
Nodes (10): MatchStatus, readMatchStatus(), MatchAlerts, matchAlerts, remainingSeconds(), findPlayerShip(), announcementFor(), isPlayed() (+2 more)

### Community 68 - "match-events.ts"
Cohesion: 0.16
Nodes (8): MatchEventHub, MatchEvents, DomainEventsByType, createEventBus(), EventBus, EventHandler, TestEvents, Unsubscribe

### Community 69 - "GameHost"
Cohesion: 0.22
Nodes (6): 3. React and PixiJS integration _(implemented)_, 6. Resource management _(implemented)_, P1 Engine core (2 days), 2. Flow of a task, GameHost, Disposer

### Community 70 - "MatchPauseDialog.tsx"
Cohesion: 0.19
Nodes (11): SoundSettings, SoundToggle(), focusableIn(), focusableSelector, useFocusTrap(), useSoundSettings(), MatchPauseDialog(), MatchPauseDialogProps (+3 more)

### Community 71 - "use-game-host.ts"
Cohesion: 0.31
Nodes (4): GameHostState, useGameHost(), acquireAsyncResource(), AsyncResourceHandle

### Community 73 - "behaviour-module.ts"
Cohesion: 0.18
Nodes (13): EnemyTypeConfig, BehaviourConfig, BehaviourKind, ChaserBehaviourConfig, ShooterBehaviourConfig, BehaviourModule, BehaviourOf, PilotedShip (+5 more)

### Community 74 - "FrameClock"
Cohesion: 0.14
Nodes (8): 10. Test instrumentation, FrameCallback, FrameClock, MatchInstrumentation, noMatchInstrumentation, Cleanup, ManualFrameClock, TestBridge

### Community 75 - "SPEC: Playwright coverage (P7)"
Cohesion: 0.40
Nodes (5): Decisions, Out of scope, SPEC: Playwright coverage (P7), The 12 challenge areas, What the evaluator sees

### Community 76 - "start-mock-server.ts"
Cohesion: 0.25
Nodes (9): msw, createMockDb(), load(), MockStorage, createHandlers(), isNetworkScenarioId(), seedFrom(), startMockServer() (+1 more)

### Community 77 - "use-match-session.ts"
Cohesion: 0.30
Nodes (6): createPauseController(), drawOnDemand(), createTickerFrameClock(), TickerLike, useMatchSession(), createDisposer()

### Community 78 - "attach-match-view.ts"
Cohesion: 0.15
Nodes (13): pixi.js, createArenaView(), tileSprite(), createEffectPlayer(), EffectPlayer, pool(), run(), attachEventEffects() (+5 more)

### Community 79 - "ResultScreen.tsx"
Cohesion: 0.35
Nodes (7): EndReason, ResultSummary(), ResultSummaryProps, MatchEndPanel(), MatchEndPanelProps, endReasonText, endTitle

### Community 80 - "spawn-ship.ts"
Cohesion: 0.33
Nodes (8): createArmament(), WeaponMount, WeaponId, createHelm(), ship(), spawnShip(), SpawnShipOptions, EntityComponents

### Community 81 - "Vec2"
Cohesion: 0.15
Nodes (7): SpatialHash, clampAxis(), clampCircleInside(), Projectile, HealthBarView, Rect, Vec2

### Community 82 - "player-profile.ts"
Cohesion: 0.14
Nodes (18): createOptionsStore(), OptionsStore, OptionsStoreOptions, playerOptionsSchema, CaptainNameValidation, validateCaptainName(), createPlayerProfileStore(), defaultCaptainName() (+10 more)

### Community 83 - "scenarios/index.ts"
Cohesion: 0.27
Nodes (5): defaultScenarioId, unavailable, MockFailure, MockRequest, NetworkScenario

### Community 84 - "Performance and memory report"
Cohesion: 0.25
Nodes (7): Frame rate over a 3-minute match (PF-01, PF-02), Investigating the growth, Limitations, Memory over 5 start, play and leave cycles (PF-03, AR-07), Performance and memory report, React stays off the frame loop (AR-04), Reference environment

### Community 85 - "vite"
Cohesion: 0.40
Nodes (4): vite@^8.4.0, @vitejs/plugin-react@^6.3.0, vite, @vitejs/plugin-react

## Knowledge Gaps
- **3 isolated node(s):** `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 495 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `ports/match-records-api.ts`, `resolve-sprite-bundle.ts`, `gameplay-config.ts`, `keyboard-device.ts`, `event-effects.ts`, `entity-view.ts`, `world.ts`, `vitest`, `ship-art.test.ts`, `devDependencies`, `projectile.test.ts`, `HistoryTab.tsx`, `record-outbox.ts`, `game-host.ts`, `create-game-services.ts`, `match-session.ts`, `package.json`, `audio.test.ts`, `MatchHud.tsx`, `match-audio.ts`, `records-handlers.ts`, `testing/test-bridge.ts`, `heading.ts`, `match-record.ts`, `match-status.ts`, `match-events.ts`, `use-game-host.ts`, `FrameClock`, `use-match-session.ts`, `attach-match-view.ts`, `player-profile.ts`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `World` (e.g. with `1. Big picture` and `Decisions`) actually correct?**
  _`World` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `resolve-sprite-bundle.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11088709677419355 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `HistoryTab.tsx`, `match-status.ts`, `resolve-sprite-bundle.ts`, `game-services.ts`, `MatchPauseDialog.tsx`, `useGameServices`, `use-game-host.ts`, `use-match-session.ts`, `package.json`, `MatchScreen.tsx`, `main.tsx`, `pixi.js`, `MatchHud.tsx`, `vitest`, `records-handlers.ts`, `CaptainsLogScreen.tsx`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `gameplay-config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.050156739811912224 - nodes in this community are weakly interconnected._
- **Why does `Decisions` connect `create-game-services.ts` to `docs/README.md`, `record-outbox.ts`, `world.ts`, `match-audio.ts`, `CaptainsLogScreen.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._