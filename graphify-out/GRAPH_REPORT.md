# Graph Report - Jungle Gaming  (2026-12-01)

## Corpus Check
- 262 files · ~269,228 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 4, .xml 2, .swf 2)

## Summary
- 1302 nodes · 3648 edges · 63 communities (58 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 59 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dbfb7b7f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Desafio React & Pixi JS — Pirate Battle
- docs/README.md
- 3. Backlog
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
- create-game-services.ts
- with
- MatchScreen.tsx
- compilerOptions
- mockServiceWorker.js
- scripts
- compilerOptions
- compilerOptions
- create-http-client.ts
- compilerOptions
- match-stage.spec.ts
- vercel.json
- tsconfig.json
- ship-art.test.ts
- package.json
- devDependencies
- effect.test.ts
- snapshot-store.ts
- vite
- SimulationRunner
- Requirements traceability matrix
- gameplay-config.ts
- Pirate Battle
- spawn-picker.ts
- game-host.ts
- game-services.ts
- use-match-session.ts
- Code standards: reuse, permanence and scale
- Asset catalog
- sync-assets.mjs
- vitest
- CREDITS.md
- Challenge source
- FrameClock
- attach-match-view.ts
- effect-looks.ts
- MatchSession
- main.tsx
- pixi.js
- react
- resolve-sprite-bundle.ts
- entity.ts
- GameHost
- island-tile-layout.ts
- match-instrumentation.ts
- Architecture
- Working guide for agents and contributors
- start-mock-server.ts
- FixedStepLoop
- ArenaView

## God Nodes (most connected - your core abstractions)
1. `vitest` - 43 edges
2. `Vec2` - 39 edges
3. `World` - 36 edges
4. `queryEntities()` - 27 edges
5. `Entity` - 25 edges
6. `MatchConfig` - 23 edges
7. `MatchSession` - 22 edges
8. `System` - 22 edges
9. `createWorld()` - 22 edges
10. `compilerOptions` - 20 edges

## Surprising Connections (you probably didn't know these)
- `1. Big picture` --references--> `World`  [INFERRED]
  ARCHITECTURE.md → src/domain/world/world.ts
- `4. Simulation loop _(implemented)_` --references--> `AttachPageFocus`  [INFERRED]
  ARCHITECTURE.md → src/application/ports/page-focus.ts
- `4. Extension points (follow the pattern)` --references--> `Entity`  [INFERRED]
  docs/process/CODE_STANDARDS.md → src/domain/world/entity.ts
- `3. React and PixiJS integration _(partly implemented)_` --references--> `MatchSession`  [INFERRED]
  ARCHITECTURE.md → src/application/match/match-session.ts
- `Decisions` --references--> `SoundPlayer`  [INFERRED]
  docs/architecture/DECISIONS.md → src/application/ports/sound-player.ts

## Import Cycles
- None detected.

## Communities (63 total, 5 thin omitted)

### Community 0 - "Desafio React & Pixi JS — Pirate Battle"
Cohesion: 0.11
Nodes (18): 10. Critérios de avaliação, 11. Entrega, 1. Stack obrigatória, 2. Gameplay, 3. Telas e configurações, 4. PixiJS e arquitetura, 5. Ranking e histórico de partidas, 6. Mocking com MSW (+10 more)

### Community 2 - "3. Backlog"
Cohesion: 0.14
Nodes (14): 1. Estimate, 2. In progress, 3. Backlog, 4. Open questions for the project owner, 5. Known debt, P0 Foundation (1 day), P2 Gameplay rules (3 days), P3 Rendering and feedback (1.5 days) (+6 more)

### Community 3 - "Game design document"
Cohesion: 0.15
Nodes (13): 10. Damage stages and feedback, 11. Screens, 12. Balancing notes, 1. Pitch, 2. Units, 3. Arena, 4. Controls, 5. Player ship (+5 more)

### Community 4 - "resolve-sprite-bundle.ts"
Cohesion: 0.17
Nodes (13): ServedAssetsConfig, servedAssetsConfig, spriteBundles, pickSpriteSource(), served, servedRelativePathOf(), sourceFileOf(), initializeAssets() (+5 more)

### Community 5 - "arena-art.test.ts"
Cohesion: 0.16
Nodes (14): arenaDecorations, Decoration, mossyRock, plant, rock, arenaMap, terrainIds, TerrainTiles (+6 more)

### Community 6 - "keyboard-device.ts"
Cohesion: 0.15
Nodes (17): ActionSink, KeyboardInputOptions, ControlAction, controlActions, GameCommand, gameCommands, KeyBindings, attachKeyboardDevice() (+9 more)

### Community 7 - "event-effects.ts"
Cohesion: 0.17
Nodes (14): debrisEffect(), Effect, effectAge(), EffectPlacement, EffectKit, EffectTextures, at(), EventEffect (+6 more)

### Community 8 - "entity-view.ts"
Cohesion: 0.14
Nodes (11): projectileViewFactory, shipViewFactory, StageLayers, EntityView, EntityViewFactory, entityViewFactories, ViewContext, ViewFrame (+3 more)

### Community 9 - "world.ts"
Cohesion: 0.06
Nodes (98): createFixedStepLoop(), FixedStepLoopOptions, MatchRuleset, createMatchSession(), MatchSessionOptions, playSeconds(), positions(), randomSpawner (+90 more)

### Community 10 - "CLAUDE.md"
Cohesion: 0.40
Nodes (4): Branches and code standards, graphify, Planning docs, Project

### Community 11 - ".prettierrc.json"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

### Community 12 - "eslint.config.js"
Cohesion: 0.12
Nodes (16): LAYER_IMPORTS, LAYERS, PURE_LAYER_GLOBALS, PURE_LAYER_PROPERTIES, @eslint/js@^10.0.1, eslint-plugin-boundaries@^7.4.5, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.8 (+8 more)

### Community 13 - "create-game-services.ts"
Cohesion: 0.06
Nodes (50): attachKeyboard(), attachPageFocus(), createGameServices(), createSeed(), createSoundPlayer(), context, createCuePlayer(), CuePlayer (+42 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (28): name, runs-on, steps, concurrency, cancel-in-progress, group, name, needs (+20 more)

### Community 15 - "MatchScreen.tsx"
Cohesion: 0.12
Nodes (17): standardRuleset, StageConfig, stageConfig, matchSpriteBundleIds, SoundToggle(), useSoundSettings(), formatClock(), MatchEndPanel() (+9 more)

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

### Community 21 - "create-http-client.ts"
Cohesion: 0.40
Nodes (4): axios@^1.21.1, axios, createHttpClient(), HttpClientOptions

### Community 22 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, composite, lib, tsBuildInfoFile, types, extends, include, ./tsconfig.base.json

### Community 23 - "match-stage.spec.ts"
Cohesion: 0.10
Nodes (28): ConsoleGuardOptions, test, ARENA, played(), stepCount(), fightBack(), wrapAngle(), advance() (+20 more)

### Community 24 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

### Community 26 - "ship-art.test.ts"
Cohesion: 0.14
Nodes (21): shipSprites, enemyHealthBar, HealthBarFill, HealthBarLook, playerHealthBar, enemyShipLooks, playerShipLook, ShipLook (+13 more)

### Community 27 - "package.json"
Cohesion: 0.17
Nodes (11): description, eslint-config-prettier@^10.1.9, engines, node, msw, workerDirectory, name, private (+3 more)

### Community 28 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^10.16.0, eslint-import-resolver-typescript@^4.4.5, @playwright/test@^1.65.1, prettier@^3.10.1, @types/node@^24.19.4, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+9 more)

### Community 29 - "effect.test.ts"
Cohesion: 0.11
Nodes (16): pixi.js, createMatchEventHub(), MatchEventHub, MatchEvents, DomainEventsByType, frameTextures, place, pool() (+8 more)

### Community 30 - "snapshot-store.ts"
Cohesion: 0.19
Nodes (6): SoundSettings, SoundSettingsStore, createSnapshotStore(), Listener, shallowEqual(), SnapshotStore

### Community 31 - "vite"
Cohesion: 0.40
Nodes (4): vite@^8.4.0, @vitejs/plugin-react@^6.3.0, vite, @vitejs/plugin-react

### Community 33 - "Requirements traceability matrix"
Cohesion: 0.18
Nodes (11): AR: PixiJS and architecture (§4), DA: Ranking and history (§5), DL: Delivery (§10, §11), GP: Gameplay (§2), MS: MSW (§6), PF: Performance (§9), Requirements traceability matrix, SC: Screens and options (§3) (+3 more)

### Community 34 - "gameplay-config.ts"
Cohesion: 0.08
Nodes (35): enemyTypes, spawnTable, playerOptionLimits, chaserShip, playerShip, shooterShip, broadside, weaponIds (+27 more)

### Community 35 - "Pirate Battle"
Cohesion: 0.20
Nodes (10): Assets and credits, Commands, Controls, Environment variables, Gameplay configuration, Network scenarios _(pending, P6.3)_, Pirate Battle, Setup (+2 more)

### Community 36 - "spawn-picker.ts"
Cohesion: 0.07
Nodes (51): arenaRect(), Cell, cellAt(), cellCentre(), cellRect(), isInsideArena(), arenaProblems(), sand (+43 more)

### Community 37 - "game-host.ts"
Cohesion: 0.15
Nodes (16): createGameHost(), createLayers(), GameHostOptions, StageLayer, stageLayers, computeViewportFit(), renderResolution(), Size (+8 more)

### Community 38 - "game-services.ts"
Cohesion: 0.24
Nodes (11): AppProvidersProps, AttachKeyboard, AttachPageFocus, commandHandlers, useMatchKeyboard(), GameServices, GameServicesContext, GameServicesProvider() (+3 more)

### Community 39 - "use-match-session.ts"
Cohesion: 0.33
Nodes (5): createPauseController(), createTickerFrameClock(), TickerLike, useMatchSession(), createDisposer()

### Community 40 - "Code standards: reuse, permanence and scale"
Cohesion: 0.25
Nodes (8): 1. Principles, 2. Where each thing lives, 3. Reuse, 4. Extension points (follow the pattern), 5. Scaling to new mechanics, 6. Size, cohesion and clarity, 7. PR checklist (reuse and permanence), Code standards: reuse, permanence and scale

### Community 41 - "Asset catalog"
Cohesion: 0.29
Nodes (7): 1. Folder map, 2. Ships: colour × damage stage, 3. Tile sheet, 4. Effects and ship parts, 5. UI atlas frames, 6. Sounds, Asset catalog

### Community 42 - "sync-assets.mjs"
Cohesion: 0.20
Nodes (6): config, configPath, missing, repoRoot, sourceDir, targetDir

### Community 43 - "vitest"
Cohesion: 0.23
Nodes (8): vitest, createActionState(), setUp(), intentsFromActions(), FakeKeyboardEvent, setup(), FakePointerEvent, pointer()

### Community 44 - "CREDITS.md"
Cohesion: 0.67
Nodes (3): Credits and licences, Derived assets, Game assets

### Community 45 - "Challenge source"
Cohesion: 0.67
Nodes (3): Challenge source, Rules, What was imported

### Community 46 - "FrameClock"
Cohesion: 0.29
Nodes (4): FrameCallback, FrameClock, drawOnDemand(), ManualFrameClock

### Community 47 - "attach-match-view.ts"
Cohesion: 0.18
Nodes (7): createEffectPlayer(), EffectPlayer, attachEventEffects(), attachMatchView(), createFeedbackClock(), FeedbackClock, createViewSync()

### Community 48 - "effect-looks.ts"
Cohesion: 0.14
Nodes (21): explosionSprites, fireSprites, shipOverlaySprites, shipPartSprites, SpriteBundle, SpriteGroupBase, SpriteList, SpriteSeries (+13 more)

### Community 49 - "MatchSession"
Cohesion: 0.14
Nodes (7): ActionState, MatchSession, MatchStatusStore, PauseController, PauseControllerOptions, PauseReason, MatchRun

### Community 50 - "main.tsx"
Cohesion: 0.22
Nodes (9): App(), matchConfig, MatchScreen, AppProviders(), bootstrap(), MissingRootElementError, optionsFromConfig(), startMockServer() (+1 more)

### Community 51 - "pixi.js"
Cohesion: 0.22
Nodes (9): dependencies, pixi.js@^8.23.0, react@^19.3.1, react-dom@^19.3.1, @tanstack/react-query@^5.108.4, zod@^4.6.7, react-dom, @tanstack/react-query (+1 more)

### Community 52 - "react"
Cohesion: 0.22
Nodes (11): react, keyBindings, EndReason, MatchEndedEvent, endTitle, MatchEndPanelProps, MatchPauseDialog(), MatchPauseDialogProps (+3 more)

### Community 53 - "resolve-sprite-bundle.ts"
Cohesion: 0.23
Nodes (12): SpriteGroup, createArenaView(), tileSprite(), aliasOf(), fileNamesOf(), ResolvedSprite, resolveSpriteBundle(), seriesAlias() (+4 more)

### Community 54 - "entity.ts"
Cohesion: 0.05
Nodes (79): Armament, createArmament(), WeaponMount, ProjectileLaunch, projectileLaunches(), Ram, ProjectileConfig, ShipStats (+71 more)

### Community 55 - "GameHost"
Cohesion: 0.18
Nodes (7): 3. React and PixiJS integration _(partly implemented)_, 6. Resource management _(implemented)_, Decisions, P1 Engine core (2 days), 2. Flow of a task, GameHost, Disposer

### Community 56 - "island-tile-layout.ts"
Cohesion: 0.29
Nodes (8): IslandConfig, cycle(), EmptyTilePatternError, fitsTerrain(), islandTileLayout(), PlacedTile, TerrainSizeError, tileAt()

### Community 57 - "match-instrumentation.ts"
Cohesion: 0.22
Nodes (5): 10. Test instrumentation, MatchInstrumentation, noMatchInstrumentation, Cleanup, TestBridge

### Community 58 - "Architecture"
Cohesion: 0.22
Nodes (9): 11. Balancing decisions and limitations, 1. Big picture, 2. Source layout, 4. Simulation loop _(implemented)_, 5. Collisions _(implemented)_, 7. Local persistence _(planned)_, 8. Ranking and history integration _(planned)_, 9. MSW and network scenarios _(planned)_ (+1 more)

### Community 59 - "Working guide for agents and contributors"
Cohesion: 0.25
Nodes (8): 0. Branches and delivery (read first), 1. Before starting a task, 3. Checks before saying a task is done, 4. Conflict zones, 5. Parallel work, 6. Handoff when finishing, 7. Writing documentation, Working guide for agents and contributors

### Community 60 - "start-mock-server.ts"
Cohesion: 0.47
Nodes (4): msw@^3.0.8, msw, handlers, StartMockServerOptions

## Knowledge Gaps
- **3 isolated node(s):** `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 378 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `resolve-sprite-bundle.ts`, `arena-art.test.ts`, `entity-view.ts`, `world.ts`, `create-game-services.ts`, `MatchScreen.tsx`, `create-http-client.ts`, `ship-art.test.ts`, `package.json`, `devDependencies`, `effect.test.ts`, `snapshot-store.ts`, `gameplay-config.ts`, `spawn-picker.ts`, `game-host.ts`, `use-match-session.ts`, `FrameClock`, `attach-match-view.ts`, `entity.ts`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `World` (e.g. with `1. Big picture` and `Decisions`) actually correct?**
  _`World` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Desafio React & Pixi JS — Pirate Battle` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `Decisions` connect `GameHost` to `game-services.ts`, `docs/README.md`, `create-game-services.ts`, `world.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `3. Backlog` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `World` connect `world.ts` to `entity-view.ts`, `attach-match-view.ts`, `MatchSession`, `entity.ts`, `GameHost`, `Architecture`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._