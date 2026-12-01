# Graph Report - Jungle Gaming  (2026-12-01)

## Corpus Check
- 364 files · ~291,097 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 8, (none) 4, .xml 2)

## Summary
- 1703 nodes · 5049 edges · 75 communities (67 shown, 8 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 85 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f3bb05d9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Desafio React & Pixi JS — Pirate Battle
- docs/README.md
- match-record.ts
- Game design document
- resolve-sprite-bundle.ts
- gameplay-config.ts
- keyboard-device.ts
- event-effects.ts
- entity-view.ts
- health.test.ts
- CLAUDE.md
- .prettierrc.json
- eslint.config.js
- audio.test.ts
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
- effect.test.ts
- MatchRecord
- projectile.test.ts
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
- testing/test-bridge.ts
- CREDITS.md
- Challenge source
- package.json
- config-lookup.ts
- effect-looks.ts
- use-match-session.ts
- main.tsx
- pixi.js
- GameButton
- MatchHud.tsx
- gameplay-config.ts
- 2. Gameplay
- island-grid.ts
- match.test.ts
- eslint-plugin-react-refresh
- Working guide for agents and contributors
- records-handlers.ts
- match-session.ts
- shooter-behaviour.ts
- spawning.test.ts
- vec2.ts
- @types/react@^19.3.3
- match-events.ts
- react
- StoredRecord
- heading.ts
- Vec2
- sync-assets.mjs
- ResultScreen.tsx
- HealthBarView
- SnapshotStore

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
- `1. Big picture` --references--> `World`  [INFERRED]
  ARCHITECTURE.md → src/domain/world/world.ts
- `7. Local persistence _(implemented)_` --references--> `KeyValueStorage`  [INFERRED]
  ARCHITECTURE.md → src/application/ports/key-value-storage.ts
- `4. Extension points (follow the pattern)` --references--> `Entity`  [INFERRED]
  docs/process/CODE_STANDARDS.md → src/domain/world/entity.ts
- `9. MSW and network scenarios _(implemented)_` --references--> `NetworkScenarios`  [INFERRED]
  ARCHITECTURE.md → src/application/ports/network-scenarios.ts
- `8. Ranking and history integration _(implemented)_` --references--> `recordMatchEnd()`  [INFERRED]
  ARCHITECTURE.md → src/application/records/record-match-end.ts

## Import Cycles
- None detected.

## Communities (75 total, 8 thin omitted)

### Community 0 - "Desafio React & Pixi JS — Pirate Battle"
Cohesion: 0.17
Nodes (12): 10. Critérios de avaliação, 11. Entrega, 1. Stack obrigatória, 3. Telas e configurações, 4. PixiJS e arquitetura, 5. Ranking e histórico de partidas, 6. Mocking com MSW, 7. Interface, assets e acessibilidade (+4 more)

### Community 2 - "match-record.ts"
Cohesion: 0.08
Nodes (37): 8. Ranking and history integration _(implemented)_, axios, ApiFailure, MatchRecordsApi, historyOrder(), HistoryPage, historyPageSchema, historyQuerySchema (+29 more)

### Community 3 - "Game design document"
Cohesion: 0.15
Nodes (13): 10. Damage stages and feedback, 11. Screens, 12. Balancing notes, 1. Pitch, 2. Units, 3. Arena, 4. Controls, 5. Player ship (+5 more)

### Community 4 - "resolve-sprite-bundle.ts"
Cohesion: 0.14
Nodes (21): SpriteBundle, SpriteGroup, aliasOf(), fileNamesOf(), listAlias(), pickSpriteSource(), ResolvedSprite, resolveSpriteBundle() (+13 more)

### Community 5 - "gameplay-config.ts"
Cohesion: 0.06
Nodes (44): arenaDecorations, Decoration, mossyRock, plant, rock, arenaMap, terrainIds, TerrainTiles (+36 more)

### Community 6 - "keyboard-device.ts"
Cohesion: 0.10
Nodes (26): ActionSink, KeyboardInputOptions, actionLabels, commandLabels, keyLabels, keyBindings, ControlAction, controlActions (+18 more)

### Community 7 - "event-effects.ts"
Cohesion: 0.17
Nodes (14): debrisEffect(), Effect, effectAge(), EffectPlacement, EffectKit, EffectTextures, at(), EventEffect (+6 more)

### Community 8 - "entity-view.ts"
Cohesion: 0.14
Nodes (12): projectileViewFactory, shipViewFactory, StageLayers, EntityView, EntityViewFactory, entityViewFactories, ViewContext, ViewFrame (+4 more)

### Community 9 - "health.test.ts"
Cohesion: 0.12
Nodes (31): enemyTypeIds, islandCollisionSystem, setTrigger(), contactDamageSystem, weaponsSystem, playerControlSystem, triggerOf, BehaviourContext (+23 more)

### Community 10 - "CLAUDE.md"
Cohesion: 0.40
Nodes (4): Branches and code standards, graphify, Planning docs, Project

### Community 11 - ".prettierrc.json"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

### Community 12 - "eslint.config.js"
Cohesion: 0.12
Nodes (16): LAYER_IMPORTS, LAYERS, PURE_LAYER_GLOBALS, PURE_LAYER_PROPERTIES, eslint-config-prettier@^10.1.9, @eslint/js@^10.0.1, eslint-plugin-boundaries@^7.4.5, eslint-plugin-react-hooks@^7.1.1 (+8 more)

### Community 13 - "audio.test.ts"
Cohesion: 0.09
Nodes (31): context, createCuePlayer(), CuePlayer, soundsOfCues(), cuesForEvent(), EventSound, EventSoundContext, eventSounds (+23 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (28): name, runs-on, steps, concurrency, cancel-in-progress, group, name, needs (+20 more)

### Community 15 - "MatchScreen.tsx"
Cohesion: 0.14
Nodes (13): standardRuleset, recordMatchEnd(), StageConfig, stageConfig, MatchScreen, MatchScreen(), MatchScreenProps, commandHandlers (+5 more)

### Community 16 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, module, moduleDetection, moduleResolution, noEmit (+12 more)

### Community 17 - "mockServiceWorker.js"
Cohesion: 0.15
Nodes (17): activeClientIds, activeClientIdsRestorePromise, activeClientIdsStorePromise, getResponse(), handleRequest(), IS_MOCKED_RESPONSE, notifyClient(), pendingRequests (+9 more)

### Community 18 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, assets:sync, build, dev, e2e, e2e:report, format, format:check (+7 more)

### Community 19 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, composite, jsx, lib, tsBuildInfoFile, types, exclude, extends (+2 more)

### Community 20 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, composite, jsx, lib, tsBuildInfoFile, types, extends, include (+1 more)

### Community 21 - "vitest"
Cohesion: 0.09
Nodes (35): vitest, playerOptionLimits, arenaProblems(), errorCodes(), limits, PlayerLoadout, checkField(), NumericLimit (+27 more)

### Community 22 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, composite, lib, tsBuildInfoFile, types, extends, include, ./tsconfig.base.json

### Community 23 - "match-stage.spec.ts"
Cohesion: 0.13
Nodes (27): ConsoleGuardOptions, test, ARENA, played(), stepCount(), expectNoAxeViolations(), fightBack(), wrapAngle() (+19 more)

### Community 24 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

### Community 26 - "ship-art.test.ts"
Cohesion: 0.16
Nodes (22): pixi.js, shipSprites, RingLook, enemyHealthBar, HealthBarFill, HealthBarLook, playerHealthBar, enemyShipLooks (+14 more)

### Community 27 - "CaptainsLogScreen.tsx"
Cohesion: 0.14
Nodes (25): useFocusOnOpen(), useLastResult(), CaptainsLogTab, Navigate, ScreenId, ScreenRoute, ResultRoute(), RouteOf (+17 more)

### Community 28 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, @axe-core/playwright@^4.14.1, eslint@^10.16.0, msw@^3.0.8, @playwright/test@^1.65.1, @types/node@^24.19.4, typescript@~6.0.3, vite@^8.4.0 (+8 more)

### Community 29 - "effect.test.ts"
Cohesion: 0.14
Nodes (14): EffectLooks, effectLooks, createEffectPlayer(), EffectPlayer, frameTextures, place, pool(), run() (+6 more)

### Community 30 - "MatchRecord"
Cohesion: 0.13
Nodes (11): PlayerProfile, ApiFailureKind, buildMatchRecord(), BuildMatchRecordOptions, MatchNotEndedError, LastResultStore, RecordMatchEndOptions, OutboxEntry (+3 more)

### Community 31 - "projectile.test.ts"
Cohesion: 0.11
Nodes (29): createFixedStepLoop(), FixedStepLoop, FixedStepLoopOptions, createMatchSession(), createMatchStatusStore(), createSimulationRunner(), countingLoop(), setup() (+21 more)

### Community 33 - "Requirements traceability matrix"
Cohesion: 0.18
Nodes (11): AR: PixiJS and architecture (§4), DA: Ranking and history (§5), DL: Delivery (§10, §11), GP: Gameplay (§2), MS: MSW (§6), PF: Performance (§9), Requirements traceability matrix, SC: Screens and options (§3) (+3 more)

### Community 34 - "HistoryTab.tsx"
Cohesion: 0.21
Nodes (14): captainsLog, useLeaderboard(), useMatchHistory(), HistoryTab(), ListState(), ListStateProps, dateFormat, formatDuration() (+6 more)

### Community 35 - "Pirate Battle"
Cohesion: 0.20
Nodes (10): Assets and credits, Commands, Controls, Environment variables, Gameplay configuration, Network scenarios, Pirate Battle, Setup (+2 more)

### Community 36 - "record-outbox.ts"
Cohesion: 0.12
Nodes (31): Decisions, zod, createSoundSettings(), createStoredSoundSettings(), soundSettingsSchema, createOptionsStore(), OptionsStore, OptionsStoreOptions (+23 more)

### Community 37 - "game-host.ts"
Cohesion: 0.05
Nodes (39): 3. React and PixiJS integration _(partly implemented)_, 6. Resource management _(implemented)_, 1. Estimate, 2. In progress, 3. Backlog, 4. Open questions for the project owner, 5. Known debt, P0 Foundation (1 day) (+31 more)

### Community 38 - "game-services.ts"
Cohesion: 0.10
Nodes (21): 11. Balancing decisions and limitations, 1. Big picture, 2. Source layout, 4. Simulation loop _(implemented)_, 5. Collisions _(implemented)_, 7. Local persistence _(implemented)_, 9. MSW and network scenarios _(implemented)_, Architecture (+13 more)

### Community 39 - "useGameServices"
Cohesion: 0.17
Nodes (14): @tanstack/react-query, App(), RecordState, recordsKeys, RecordOutboxRunner(), RecordStatus(), statusText, usePendingRecords() (+6 more)

### Community 40 - "Code standards: reuse, permanence and scale"
Cohesion: 0.25
Nodes (8): 1. Principles, 2. Where each thing lives, 3. Reuse, 4. Extension points (follow the pattern), 5. Scaling to new mechanics, 6. Size, cohesion and clarity, 7. PR checklist (reuse and permanence), Code standards: reuse, permanence and scale

### Community 41 - "Asset catalog"
Cohesion: 0.29
Nodes (7): 1. Folder map, 2. Ships: colour × damage stage, 3. Tile sheet, 4. Effects and ship parts, 5. UI atlas frames, 6. Sounds, Asset catalog

### Community 42 - "create-game-services.ts"
Cohesion: 0.10
Nodes (20): attachKeyboard(), attachPageFocus(), createGameServices(), createSeed(), createSoundPlayer(), createNetworkScenarios(), FocusLoss, SoundLoop (+12 more)

### Community 43 - "testing/test-bridge.ts"
Cohesion: 0.06
Nodes (30): 10. Test instrumentation, FrameCallback, FrameClock, MatchInstrumentation, noMatchInstrumentation, step(), drawOnDemand(), createTickerFrameClock() (+22 more)

### Community 44 - "CREDITS.md"
Cohesion: 0.67
Nodes (3): Credits and licences, Derived assets, Game assets

### Community 45 - "Challenge source"
Cohesion: 0.67
Nodes (3): Challenge source, Rules, What was imported

### Community 46 - "package.json"
Cohesion: 0.12
Nodes (15): description, eslint-import-resolver-typescript@^4.4.5, prettier@^3.10.1, @types/react-dom@^19.3.0, engines, node, msw, workerDirectory (+7 more)

### Community 47 - "config-lookup.ts"
Cohesion: 0.31
Nodes (6): getEnemyType(), getWeapon(), lookup(), UnknownConfigEntryError, WeaponConfig, killPoints()

### Community 48 - "effect-looks.ts"
Cohesion: 0.16
Nodes (17): explosionSprites, fireSprites, shipOverlaySprites, shipPartSprites, SpriteGroupBase, SpriteList, SpriteSeries, woodSprites (+9 more)

### Community 49 - "use-match-session.ts"
Cohesion: 0.11
Nodes (17): ActionState, createActionState(), MatchSession, playSeconds(), positions(), randomSpawner, MatchStatusStore, createPauseController() (+9 more)

### Community 50 - "main.tsx"
Cohesion: 0.24
Nodes (8): browserStorage(), bootstrap(), MissingRootElementError, isRetryable(), createBrowserKeyValueStorage(), createQueryClient(), retry(), retryDelay()

### Community 51 - "pixi.js"
Cohesion: 0.25
Nodes (8): dependencies, axios@^1.21.1, pixi.js@^8.23.0, react@^19.3.1, react-dom@^19.3.1, @tanstack/react-query@^5.108.4, zod@^4.6.7, react-dom

### Community 52 - "GameButton"
Cohesion: 0.17
Nodes (15): CaptainNameError, captainNameLimits, LeaveButton(), MatchLoadingOverlay(), MatchLoadingOverlayProps, SpriteLoadingState, CaptainNameForm(), errorText (+7 more)

### Community 53 - "MatchHud.tsx"
Cohesion: 0.12
Nodes (25): ServedAssetsConfig, TouchButton, TouchCluster, touchLayout, TouchSlot, NineSlice, UiArt, uiArt (+17 more)

### Community 54 - "gameplay-config.ts"
Cohesion: 0.13
Nodes (27): Armament, createArmament(), WeaponMount, ProjectileLaunch, Ram, ProjectileConfig, ShipStats, WeaponId (+19 more)

### Community 55 - "2. Gameplay"
Cohesion: 0.33
Nodes (6): 2. Gameplay, Animações e feedback, Arena, colisões e combate, Inimigos, Jogador, Regras da partida

### Community 56 - "island-grid.ts"
Cohesion: 0.19
Nodes (16): arenaRect(), Cell, cellAt(), isInsideArena(), sand, createIslandGrid(), getIslandGrid(), gridByArena (+8 more)

### Community 57 - "match.test.ts"
Cohesion: 0.52
Nodes (4): matchLengthInSteps(), remainingSeconds(), matchRulesSystem, config

### Community 59 - "Working guide for agents and contributors"
Cohesion: 0.25
Nodes (8): 0. Branches and delivery (read first), 1. Before starting a task, 3. Checks before saying a task is done, 4. Conflict zones, 5. Parallel work, 6. Handoff when finishing, 7. Writing documentation, Working guide for agents and contributors

### Community 60 - "records-handlers.ts"
Cohesion: 0.07
Nodes (38): msw, apiBasePath, ApiErrorBody, apiErrorBodySchema, apiRoutePatterns, apiRoutes, createMockDb(), load() (+30 more)

### Community 61 - "match-session.ts"
Cohesion: 0.22
Nodes (16): MatchRuleset, MatchSessionOptions, SimulationRunnerOptions, MatchConfig, PlayerIntents, MatchPhase, DomainEvent, Pipeline (+8 more)

### Community 62 - "shooter-behaviour.ts"
Cohesion: 0.24
Nodes (9): BehaviourModule, BehaviourOf, PilotedShip, BehaviourRegistry, behaviourRegistry, chaserBehaviour, shooterBehaviour, steerToward() (+1 more)

### Community 63 - "spawning.test.ts"
Cohesion: 0.15
Nodes (24): cellCentre(), createMatchConfig(), ENEMY_WEAPON_SLOT, spawnEnemy(), setUpMatch(), ship(), spawnShip(), blockHasIsland() (+16 more)

### Community 64 - "vec2.ts"
Cohesion: 0.18
Nodes (19): grid, createSpatialHash(), sweepCircleAgainstIslands(), createProjectileSystem(), ShipContact, closestPointOnSegment(), segmentCircleEntry(), segmentRectEntry() (+11 more)

### Community 68 - "match-events.ts"
Cohesion: 0.15
Nodes (9): createMatchEventHub(), MatchEventHub, MatchEvents, DomainEventsByType, createEventBus(), EventBus, EventHandler, TestEvents (+1 more)

### Community 70 - "react"
Cohesion: 0.17
Nodes (13): react, SoundSettings, SoundToggle(), focusableIn(), focusableSelector, useFocusTrap(), useSoundSettings(), MatchPauseDialog() (+5 more)

### Community 75 - "heading.ts"
Cohesion: 0.21
Nodes (17): projectileLaunches(), clampAxis(), clampCircleInside(), atRest, context(), playerShip(), run(), stats (+9 more)

### Community 77 - "Vec2"
Cohesion: 0.17
Nodes (13): cellRect(), IslandGrid, clamp(), Contact, deepestContact(), Exit, pushCircleOutOfIslands(), pushOutOfCell() (+5 more)

### Community 78 - "sync-assets.mjs"
Cohesion: 0.13
Nodes (11): config, configPath, missing, repoRoot, sourceDir, targetDir, spriteBundles, allSprites (+3 more)

### Community 79 - "ResultScreen.tsx"
Cohesion: 0.19
Nodes (11): EndReason, MatchEndedEvent, ResultSummary(), ResultSummaryProps, MatchEndPanel(), MatchEndPanelProps, playedAtFormat, ResultScreenProps (+3 more)

## Knowledge Gaps
- **3 isolated node(s):** `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 448 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `match-record.ts`, `gameplay-config.ts`, `keyboard-device.ts`, `entity-view.ts`, `health.test.ts`, `audio.test.ts`, `ship-art.test.ts`, `devDependencies`, `effect.test.ts`, `projectile.test.ts`, `record-outbox.ts`, `game-host.ts`, `create-game-services.ts`, `testing/test-bridge.ts`, `package.json`, `use-match-session.ts`, `MatchHud.tsx`, `island-grid.ts`, `match.test.ts`, `records-handlers.ts`, `spawning.test.ts`, `vec2.ts`, `match-events.ts`, `heading.ts`, `sync-assets.mjs`, `ResultScreen.tsx`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `World` (e.g. with `1. Big picture` and `Decisions`) actually correct?**
  _`World` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `match-record.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08455625436757512 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `HistoryTab.tsx`, `resolve-sprite-bundle.ts`, `game-host.ts`, `game-services.ts`, `useGameServices`, `audio.test.ts`, `package.json`, `MatchScreen.tsx`, `ResultScreen.tsx`, `use-match-session.ts`, `main.tsx`, `pixi.js`, `GameButton`, `MatchHud.tsx`, `vitest`, `CaptainsLogScreen.tsx`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `resolve-sprite-bundle.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13538461538461538 - nodes in this community are weakly interconnected._
- **Why does `Decisions` connect `record-outbox.ts` to `docs/README.md`, `game-host.ts`, `game-services.ts`, `audio.test.ts`, `CaptainsLogScreen.tsx`, `match-session.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._