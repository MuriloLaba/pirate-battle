# Graph Report - Jungle Gaming  (2026-12-01)

## Corpus Check
- 378 files · ~308,904 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 8, (none) 4, .xml 2)

## Summary
- 1780 nodes · 5155 edges · 89 communities (81 shown, 8 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 87 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `731d4ba4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Desafio React & Pixi JS — Pirate Battle
- docs/README.md
- api/match-records-api.ts
- Game design document
- resolve-sprite-bundle.ts
- arena-art.test.ts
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
- SoundPlayer
- match-config.ts
- vitest
- SimulationRunner
- Requirements traceability matrix
- HistoryTab.tsx
- Pirate Battle
- options-store.ts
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
- audio.test.ts
- effect-looks.ts
- match-session.ts
- main.tsx
- pixi.js
- react
- MatchHud.tsx
- audio.test.ts
- 2. Gameplay
- measure-match.mjs
- 3. Backlog
- match-record.ts
- Working guide for agents and contributors
- createRecordsHandlers
- testing/test-bridge.ts
- vec2.ts
- entity.ts
- validate-gameplay-config.ts
- match-record.ts
- island-tile-layout.ts
- config-lookup.ts
- match-events.ts
- GameHost
- MatchPauseDialog.tsx
- use-game-host.ts
- NetworkScenarioId
- behaviour-config.ts
- FrameClock
- SPEC: Playwright coverage (P7)
- start-mock-server.ts
- disposer.ts
- effect.test.ts
- ResultScreen.tsx
- randomInt
- EffectPlayer
- player-profile.ts
- scenarios/index.ts
- Performance and memory report
- vite
- @eslint/js
- E2E.md
- FixedStepLoop

## God Nodes (most connected - your core abstractions)
1. `vitest` - 52 edges
2. `react` - 47 edges
3. `Vec2` - 39 edges
4. `World` - 39 edges
5. `useGameServices()` - 38 edges
6. `GameButton()` - 29 edges
7. `MatchConfig` - 27 edges
8. `queryEntities()` - 27 edges
9. `Entity` - 26 edges
10. `MatchRecord` - 26 edges

## Surprising Connections (you probably didn't know these)
- `1. Big picture` --references--> `World`  [INFERRED]
  ARCHITECTURE.md → src/domain/world/world.ts
- `7. Local persistence _(implemented)_` --references--> `KeyValueStorage`  [INFERRED]
  ARCHITECTURE.md → src/application/ports/key-value-storage.ts
- `4. Extension points (follow the pattern)` --references--> `Entity`  [INFERRED]
  docs/process/CODE_STANDARDS.md → src/domain/world/entity.ts
- `3. React and PixiJS integration _(implemented)_` --references--> `MatchSession`  [INFERRED]
  ARCHITECTURE.md → src/application/match/match-session.ts
- `4. Simulation loop _(implemented)_` --references--> `AttachPageFocus`  [INFERRED]
  ARCHITECTURE.md → src/application/ports/page-focus.ts

## Import Cycles
- None detected.

## Communities (89 total, 8 thin omitted)

### Community 0 - "Desafio React & Pixi JS — Pirate Battle"
Cohesion: 0.17
Nodes (12): 10. Critérios de avaliação, 11. Entrega, 1. Stack obrigatória, 3. Telas e configurações, 4. PixiJS e arquitetura, 5. Ranking e histórico de partidas, 6. Mocking com MSW, 7. Interface, assets e acessibilidade (+4 more)

### Community 2 - "api/match-records-api.ts"
Cohesion: 0.24
Nodes (9): axios, zod, ApiFailure, historyPageSchema, leaderboardPageSchema, recordMatchResponseSchema, toApiFailure(), call() (+1 more)

### Community 3 - "Game design document"
Cohesion: 0.15
Nodes (13): 10. Damage stages and feedback, 11. Screens, 12. Balancing notes, 1. Pitch, 2. Units, 3. Arena, 4. Controls, 5. Player ship (+5 more)

### Community 4 - "resolve-sprite-bundle.ts"
Cohesion: 0.12
Nodes (23): spriteBundles, SpriteGroup, aliasOf(), fileNamesOf(), listAlias(), pickSpriteSource(), ResolvedSprite, resolveSpriteBundle() (+15 more)

### Community 5 - "arena-art.test.ts"
Cohesion: 0.14
Nodes (16): arenaDecorations, Decoration, mossyRock, plant, rock, terrainIds, TerrainTiles, terrainTiles (+8 more)

### Community 6 - "keyboard-device.ts"
Cohesion: 0.08
Nodes (31): ActionState, createActionState(), PauseController, ActionSink, KeyboardInputOptions, actionLabels, commandLabels, keyLabels (+23 more)

### Community 7 - "event-effects.ts"
Cohesion: 0.18
Nodes (14): debrisEffect(), Effect, effectAge(), EffectPlacement, EffectKit, EffectTextures, at(), EventEffect (+6 more)

### Community 8 - "entity-view.ts"
Cohesion: 0.13
Nodes (15): EffectLooks, effectLooks, damageStage(), healthFraction(), projectileViewFactory, shipViewFactory, StageLayers, EntityView (+7 more)

### Community 9 - "world.ts"
Cohesion: 0.14
Nodes (27): islandCollisionSystem, contactDamageSystem, hitsSystem, weaponsSystem, BehaviourContext, runBehaviour(), createEnemyBehaviourSystem(), ring (+19 more)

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
Cohesion: 0.18
Nodes (12): recordMatchEnd(), StageConfig, stageConfig, MatchScreen(), MatchScreenProps, useMatchSession(), useMatchStatus(), portraitQuery (+4 more)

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
Cohesion: 0.15
Nodes (20): errorCodes(), checkField(), NumericLimit, OptionError, OptionErrorCode, PlayerOptionField, toFixedUnits(), validatePlayerOptions() (+12 more)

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
Cohesion: 0.17
Nodes (19): shipSprites, enemyTypeIds, enemyHealthBar, HealthBarFill, HealthBarLook, playerHealthBar, enemyShipLooks, playerShipLook (+11 more)

### Community 27 - "CaptainsLogScreen.tsx"
Cohesion: 0.11
Nodes (28): useFocusOnOpen(), useLastResult(), CaptainsLogTab, Navigate, ScreenId, ScreenRoute, MatchScreen, ResultRoute() (+20 more)

### Community 28 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, @axe-core/playwright@^4.14.1, eslint@^10.16.0, eslint-import-resolver-typescript@^4.4.5, msw@^3.0.8, @playwright/test@^1.65.1, prettier@^3.10.1, @types/react-dom@^19.3.0 (+8 more)

### Community 29 - "SoundPlayer"
Cohesion: 0.16
Nodes (10): createSoundSettings(), SoundSettingsStore, soundSettingsSchema, SoundLoop, SoundPlayer, SoundId, UNLOCK_EVENTS, WebAudioSoundPlayerOptions (+2 more)

### Community 30 - "match-config.ts"
Cohesion: 0.19
Nodes (13): PlayerProfile, buildMatchRecord(), BuildMatchRecordOptions, MatchNotEndedError, createMatchConfig(), matchLengthInSteps(), remainingSeconds(), deepFreeze() (+5 more)

### Community 31 - "vitest"
Cohesion: 0.21
Nodes (7): vitest, arenaProblems(), sand, createIslandGrid(), gridByArena, islandCells(), grid

### Community 33 - "Requirements traceability matrix"
Cohesion: 0.18
Nodes (11): AR: PixiJS and architecture (§4), DA: Ranking and history (§5), DL: Delivery (§10, §11), GP: Gameplay (§2), MS: MSW (§6), PF: Performance (§9), Requirements traceability matrix, SC: Screens and options (§3) (+3 more)

### Community 34 - "HistoryTab.tsx"
Cohesion: 0.22
Nodes (14): captainsLog, Page, useLeaderboard(), useMatchHistory(), HistoryTab(), dateFormat, formatDuration(), formatPlayedAt() (+6 more)

### Community 35 - "Pirate Battle"
Cohesion: 0.20
Nodes (10): Assets and credits, Commands, Controls, Environment variables, Gameplay configuration, Network scenarios, Pirate Battle, Setup (+2 more)

### Community 36 - "options-store.ts"
Cohesion: 0.12
Nodes (15): OptionsStore, OptionsStoreOptions, playerOptionsSchema, PlayerProfileStoreOptions, KeyValueStorage, createMemoryKeyValueStorage(), storageKeys, schema (+7 more)

### Community 37 - "game-host.ts"
Cohesion: 0.26
Nodes (12): createGameHost(), createLayers(), GameHostOptions, StageLayer, stageLayers, computeViewportFit(), renderResolution(), Size (+4 more)

### Community 38 - "game-services.ts"
Cohesion: 0.24
Nodes (9): 9. MSW and network scenarios _(implemented)_, AppProvidersProps, AttachKeyboard, NetworkScenarioInfo, NetworkScenarios, GameServices, GameServicesContext, GameServicesProvider() (+1 more)

### Community 39 - "useGameServices"
Cohesion: 0.17
Nodes (13): @tanstack/react-query, SoundSettings, RecordState, recordsKeys, RecordStatus(), statusText, usePendingRecords(), useRecordState() (+5 more)

### Community 40 - "Code standards: reuse, permanence and scale"
Cohesion: 0.25
Nodes (8): 1. Principles, 2. Where each thing lives, 3. Reuse, 4. Extension points (follow the pattern), 5. Scaling to new mechanics, 6. Size, cohesion and clarity, 7. PR checklist (reuse and permanence), Code standards: reuse, permanence and scale

### Community 41 - "Asset catalog"
Cohesion: 0.29
Nodes (7): 1. Folder map, 2. Ships: colour × damage stage, 3. Tile sheet, 4. Effects and ship parts, 5. UI atlas frames, 6. Sounds, Asset catalog

### Community 42 - "create-game-services.ts"
Cohesion: 0.13
Nodes (22): 4. Simulation loop _(implemented)_, Decisions, attachKeyboard(), attachPageFocus(), createGameServices(), createSeed(), createSoundPlayer(), createNetworkScenarios() (+14 more)

### Community 43 - "projectile.test.ts"
Cohesion: 0.09
Nodes (47): createFixedStepLoop(), FixedStepLoopOptions, createSimulationRunner(), SimulationRunnerOptions, countingLoop(), setup(), setTrigger(), matchWorld() (+39 more)

### Community 44 - "CREDITS.md"
Cohesion: 0.67
Nodes (3): Credits and licences, Derived assets, Game assets

### Community 45 - "Challenge source"
Cohesion: 0.67
Nodes (3): Challenge source, Rules, What was imported

### Community 46 - "package.json"
Cohesion: 0.14
Nodes (13): description, @types/node@^24.19.4, @types/react@^19.3.3, engines, node, msw, workerDirectory, name (+5 more)

### Community 47 - "audio.test.ts"
Cohesion: 0.15
Nodes (17): arenaMap, enemyTypes, spawnTable, chaserShip, playerShip, shooterShip, broadside, weaponIds (+9 more)

### Community 48 - "effect-looks.ts"
Cohesion: 0.13
Nodes (20): explosionSprites, fireSprites, shipOverlaySprites, shipPartSprites, SpriteBundle, SpriteGroupBase, SpriteList, SpriteSeries (+12 more)

### Community 49 - "match-session.ts"
Cohesion: 0.10
Nodes (23): MatchRuleset, standardRuleset, createMatchSession(), MatchSession, MatchSessionOptions, playSeconds(), positions(), randomSpawner (+15 more)

### Community 50 - "main.tsx"
Cohesion: 0.18
Nodes (13): App(), AppProviders(), browserStorage(), bootstrap(), MissingRootElementError, isRetryable(), createBrowserKeyValueStorage(), createQueryClient() (+5 more)

### Community 51 - "pixi.js"
Cohesion: 0.25
Nodes (8): dependencies, axios@^1.21.1, pixi.js@^8.23.0, react@^19.3.1, react-dom@^19.3.1, @tanstack/react-query@^5.108.4, zod@^4.6.7, react-dom

### Community 52 - "react"
Cohesion: 0.15
Nodes (18): react, CaptainNameError, captainNameLimits, ListState(), ListStateProps, LeaveButton(), MatchLoadingOverlay(), MatchLoadingOverlayProps (+10 more)

### Community 53 - "MatchHud.tsx"
Cohesion: 0.10
Nodes (28): ServedAssetsConfig, servedAssetsConfig, TouchButton, TouchCluster, touchLayout, TouchSlot, NineSlice, UiArt (+20 more)

### Community 54 - "audio.test.ts"
Cohesion: 0.08
Nodes (38): context, createCuePlayer(), CuePlayer, soundsOfCues(), cuesForEvent(), EventSound, EventSoundContext, eventSounds (+30 more)

### Community 55 - "2. Gameplay"
Cohesion: 0.33
Nodes (6): 2. Gameplay, Animações e feedback, Arena, colisões e combate, Inimigos, Jogador, Regras da partida

### Community 56 - "measure-match.mjs"
Cohesion: 0.06
Nodes (27): after, before, [beforePath, afterPath, filter], rows, aimingPilot(), result, samples, started (+19 more)

### Community 57 - "3. Backlog"
Cohesion: 0.14
Nodes (14): 1. Estimate, 2. In progress, 3. Backlog, 4. Open questions for the project owner, 5. Known debt, P0 Foundation (1 day), P2 Gameplay rules (3 days), P3 Rendering and feedback (1.5 days) (+6 more)

### Community 58 - "match-record.ts"
Cohesion: 0.10
Nodes (30): 8. Ranking and history integration _(implemented)_, ApiFailureKind, MatchRecordsApi, LastResultStore, RecordMatchEndOptions, OutboxEntry, OutboxSnapshot, RecordOutbox (+22 more)

### Community 59 - "Working guide for agents and contributors"
Cohesion: 0.25
Nodes (8): 0. Branches and delivery (read first), 1. Before starting a task, 3. Checks before saying a task is done, 4. Conflict zones, 5. Parallel work, 6. Handoff when finishing, 7. Writing documentation, Working guide for agents and contributors

### Community 60 - "createRecordsHandlers"
Cohesion: 0.16
Nodes (15): msw, apiBasePath, ApiErrorBody, apiErrorBodySchema, apiRoutePatterns, apiRoutes, historyQuerySchema, leaderboardQuerySchema (+7 more)

### Community 61 - "testing/test-bridge.ts"
Cohesion: 0.11
Nodes (16): 10. Test instrumentation, 11. Balancing decisions and limitations, 1. Big picture, 2. Source layout, 5. Collisions _(implemented)_, 7. Local persistence _(implemented)_, Architecture, MatchInstrumentation (+8 more)

### Community 62 - "vec2.ts"
Cohesion: 0.05
Nodes (77): arenaRect(), Cell, cellAt(), cellCentre(), cellRect(), isInsideArena(), getIslandGrid(), IslandGrid (+69 more)

### Community 63 - "entity.ts"
Cohesion: 0.13
Nodes (24): Armament, createArmament(), Ram, getEnemyType(), ProjectileConfig, ENEMY_WEAPON_SLOT, spawnEnemy(), DamageCause (+16 more)

### Community 64 - "validate-gameplay-config.ts"
Cohesion: 0.39
Nodes (10): checkArena(), checkPlayerSpawn(), checkProjectile(), checkShip(), checkWeapon(), ConfigProblem, nonNegative(), positive() (+2 more)

### Community 65 - "match-record.ts"
Cohesion: 0.17
Nodes (10): MatchSetup, MockDb, captains, FIRST_MATCH, fixtureId(), otherCaptainsMatches(), setups, mine() (+2 more)

### Community 66 - "island-tile-layout.ts"
Cohesion: 0.29
Nodes (8): IslandConfig, cycle(), EmptyTilePatternError, fitsTerrain(), islandTileLayout(), PlacedTile, TerrainSizeError, tileAt()

### Community 67 - "config-lookup.ts"
Cohesion: 0.36
Nodes (5): getWeapon(), lookup(), UnknownConfigEntryError, limits, GameplayConfig

### Community 68 - "match-events.ts"
Cohesion: 0.17
Nodes (8): createMatchEventHub(), MatchEventHub, MatchEvents, createEventBus(), EventBus, EventHandler, TestEvents, Unsubscribe

### Community 69 - "GameHost"
Cohesion: 0.18
Nodes (6): 3. React and PixiJS integration _(implemented)_, 6. Resource management _(implemented)_, P1 Engine core (2 days), 2. Flow of a task, GameHost, Disposer

### Community 70 - "MatchPauseDialog.tsx"
Cohesion: 0.21
Nodes (11): SoundToggle(), focusableIn(), focusableSelector, useFocusTrap(), useSoundSettings(), MatchPauseDialog(), MatchPauseDialogProps, reasonText (+3 more)

### Community 71 - "use-game-host.ts"
Cohesion: 0.31
Nodes (4): GameHostState, useGameHost(), acquireAsyncResource(), AsyncResourceHandle

### Community 72 - "NetworkScenarioId"
Cohesion: 0.25
Nodes (3): NetworkScenarioId, MockScenarioInfo, MockServerControl

### Community 73 - "behaviour-config.ts"
Cohesion: 0.32
Nodes (6): EnemyTypeConfig, BehaviourConfig, BehaviourKind, ChaserBehaviourConfig, ShooterBehaviourConfig, Pilot

### Community 74 - "FrameClock"
Cohesion: 0.20
Nodes (6): FrameCallback, FrameClock, drawOnDemand(), createTickerFrameClock(), TickerLike, ManualFrameClock

### Community 75 - "SPEC: Playwright coverage (P7)"
Cohesion: 0.40
Nodes (5): Decisions, Out of scope, SPEC: Playwright coverage (P7), The 12 challenge areas, What the evaluator sees

### Community 76 - "start-mock-server.ts"
Cohesion: 0.25
Nodes (9): createMockDb(), load(), MockStorage, createHandlers(), defaultScenarioId, isNetworkScenarioId(), seedFrom(), startMockServer() (+1 more)

### Community 78 - "effect.test.ts"
Cohesion: 0.18
Nodes (13): pixi.js, createEffectPlayer(), frameTextures, place, pool(), run(), textures, attachEventEffects() (+5 more)

### Community 79 - "ResultScreen.tsx"
Cohesion: 0.30
Nodes (8): EndReason, MatchEndedEvent, ResultSummary(), ResultSummaryProps, MatchEndPanel(), MatchEndPanelProps, endReasonText, endTitle

### Community 80 - "randomInt"
Cohesion: 0.38
Nodes (5): quick(), pickWeighted(), randomInt(), randomRange(), sequence()

### Community 82 - "player-profile.ts"
Cohesion: 0.19
Nodes (9): CaptainNameValidation, validateCaptainName(), createPlayerProfileStore(), defaultCaptainName(), PlayerProfileStore, profileSchema, createSnapshotStore(), shallowEqual() (+1 more)

### Community 83 - "scenarios/index.ts"
Cohesion: 0.22
Nodes (9): fixtureCopies, networkScenarios, unavailable, MockDataset, MockFailure, MockRequest, MockRoute, NetworkScenario (+1 more)

### Community 84 - "Performance and memory report"
Cohesion: 0.25
Nodes (7): Frame rate over a 3-minute match (PF-01, PF-02), Investigating the growth, Limitations, Memory over 5 start, play and leave cycles (PF-03, AR-07), Performance and memory report, React stays off the frame loop (AR-04), Reference environment

### Community 85 - "vite"
Cohesion: 0.40
Nodes (4): vite@^8.4.0, @vitejs/plugin-react@^6.3.0, vite, @vitejs/plugin-react

## Knowledge Gaps
- **3 isolated node(s):** `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 497 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `api/match-records-api.ts`, `resolve-sprite-bundle.ts`, `arena-art.test.ts`, `keyboard-device.ts`, `entity-view.ts`, `world.ts`, `vitest`, `ship-art.test.ts`, `devDependencies`, `options-store.ts`, `game-host.ts`, `create-game-services.ts`, `projectile.test.ts`, `package.json`, `match-session.ts`, `MatchHud.tsx`, `audio.test.ts`, `match-record.ts`, `vec2.ts`, `validate-gameplay-config.ts`, `match-record.ts`, `config-lookup.ts`, `match-events.ts`, `use-game-host.ts`, `FrameClock`, `disposer.ts`, `effect.test.ts`, `randomInt`, `player-profile.ts`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `World` (e.g. with `1. Big picture` and `Decisions`) actually correct?**
  _`World` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `resolve-sprite-bundle.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1206896551724138 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `HistoryTab.tsx`, `game-services.ts`, `MatchPauseDialog.tsx`, `useGameServices`, `use-game-host.ts`, `package.json`, `MatchScreen.tsx`, `match-session.ts`, `main.tsx`, `pixi.js`, `MatchHud.tsx`, `audio.test.ts`, `vitest`, `CaptainsLogScreen.tsx`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `arena-art.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14153846153846153 - nodes in this community are weakly interconnected._
- **Why does `Decisions` connect `create-game-services.ts` to `docs/README.md`, `options-store.ts`, `GameHost`, `projectile.test.ts`, `match-session.ts`, `CaptainsLogScreen.tsx`, `SoundPlayer`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._