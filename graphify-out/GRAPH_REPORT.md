# Graph Report - Jungle Gaming  (2026-12-01)

## Corpus Check
- 232 files · ~260,533 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 4, .xml 2, .swf 2)

## Summary
- 1157 nodes · 3130 edges · 53 communities (50 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 44 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `36c04e59`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Desafio React & Pixi JS — Pirate Battle
- docs/README.md
- Architecture
- Game design document
- resolve-sprite-bundle.ts
- arena-art.test.ts
- keyboard-device.ts
- use-sprite-loading.ts
- gameplay-config.ts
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
- event-bus.ts
- snapshot-store.ts
- vite
- SimulationRunner
- Requirements traceability matrix
- match-config.ts
- Pirate Battle
- island-grid.ts
- game-host.ts
- gameplay-config.ts
- use-match-session.ts
- Code standards: reuse, permanence and scale
- Asset catalog
- sync-assets.mjs
- use-game-host.ts
- CREDITS.md
- Challenge source
- projectile.test.ts
- attach-match-view.ts
- sprite-bundles.ts
- MatchSession
- pixi.js
- react
- vec2.ts

## God Nodes (most connected - your core abstractions)
1. `Vec2` - 38 edges
2. `vitest` - 38 edges
3. `World` - 35 edges
4. `queryEntities()` - 27 edges
5. `Entity` - 25 edges
6. `MatchConfig` - 23 edges
7. `System` - 22 edges
8. `createWorld()` - 21 edges
9. `MatchSession` - 20 edges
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
- `6. Resource management _(planned)_` --references--> `Disposer`  [INFERRED]
  ARCHITECTURE.md → src/shared/lifecycle/disposer.ts

## Import Cycles
- None detected.

## Communities (53 total, 3 thin omitted)

### Community 0 - "Desafio React & Pixi JS — Pirate Battle"
Cohesion: 0.11
Nodes (18): 10. Critérios de avaliação, 11. Entrega, 1. Stack obrigatória, 2. Gameplay, 3. Telas e configurações, 4. PixiJS e arquitetura, 5. Ranking e histórico de partidas, 6. Mocking com MSW (+10 more)

### Community 2 - "Architecture"
Cohesion: 0.05
Nodes (40): 11. Balancing decisions and limitations, 1. Big picture, 2. Source layout, 3. React and PixiJS integration _(partly implemented)_, 4. Simulation loop _(implemented)_, 5. Collisions _(implemented)_, 6. Resource management _(planned)_, 7. Local persistence _(planned)_ (+32 more)

### Community 3 - "Game design document"
Cohesion: 0.15
Nodes (13): 10. Damage stages and feedback, 11. Screens, 12. Balancing notes, 1. Pitch, 2. Units, 3. Arena, 4. Controls, 5. Player ship (+5 more)

### Community 4 - "resolve-sprite-bundle.ts"
Cohesion: 0.12
Nodes (21): pixi.js, ServedAssetsConfig, servedAssetsConfig, spriteBundles, SpriteGroup, aliasOf(), fileNamesOf(), pickSpriteSource() (+13 more)

### Community 5 - "arena-art.test.ts"
Cohesion: 0.12
Nodes (23): arenaDecorations, Decoration, mossyRock, plant, rock, terrainIds, TerrainTiles, terrainTiles (+15 more)

### Community 6 - "keyboard-device.ts"
Cohesion: 0.10
Nodes (25): ActionState, createActionState(), ActionSink, KeyboardInputOptions, keyBindings, ControlAction, controlActions, GameCommand (+17 more)

### Community 7 - "use-sprite-loading.ts"
Cohesion: 0.31
Nodes (7): initializeAssets(), loadSpriteBundles(), matchSpriteBundleIds, MatchLoadingOverlayProps, SpriteLoading, SpriteLoadingState, useSpriteLoading()

### Community 8 - "gameplay-config.ts"
Cohesion: 0.07
Nodes (41): Armament, createArmament(), WeaponMount, ProjectileLaunch, Ram, EnemyTypeConfig, ProjectileConfig, ShipStats (+33 more)

### Community 9 - "world.ts"
Cohesion: 0.08
Nodes (61): MatchStatus, enemyTypeIds, islandCollisionSystem, setTrigger(), contactDamageSystem, hitsSystem, weaponsSystem, getEnemyType() (+53 more)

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
Nodes (38): 10. Test instrumentation, msw@^3.0.8, msw, App(), matchConfig, MatchScreen, AppProviders(), AppProvidersProps (+30 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (28): name, runs-on, steps, concurrency, cancel-in-progress, group, name, needs (+20 more)

### Community 15 - "MatchScreen.tsx"
Cohesion: 0.18
Nodes (9): standardRuleset, StageConfig, stageConfig, formatClock(), MatchHud(), MatchLoadingOverlay(), MatchScreen(), MatchScreenProps (+1 more)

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
Cohesion: 0.13
Nodes (19): ConsoleGuardOptions, test, ARENA, stepCount(), fightBack(), wrapAngle(), advance(), BridgeWindow (+11 more)

### Community 24 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

### Community 26 - "ship-art.test.ts"
Cohesion: 0.15
Nodes (20): shipSprites, enemyHealthBar, HealthBarFill, HealthBarLook, playerHealthBar, enemyShipLooks, playerShipLook, ShipLook (+12 more)

### Community 27 - "package.json"
Cohesion: 0.17
Nodes (11): description, eslint-config-prettier@^10.1.9, engines, node, msw, workerDirectory, name, private (+3 more)

### Community 28 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^10.16.0, eslint-import-resolver-typescript@^4.4.5, @playwright/test@^1.65.1, prettier@^3.10.1, @types/node@^24.19.4, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+9 more)

### Community 29 - "event-bus.ts"
Cohesion: 0.22
Nodes (5): createEventBus(), EventBus, EventHandler, TestEvents, Unsubscribe

### Community 30 - "snapshot-store.ts"
Cohesion: 0.28
Nodes (4): createSnapshotStore(), Listener, shallowEqual(), SnapshotStore

### Community 31 - "vite"
Cohesion: 0.40
Nodes (4): vite@^8.4.0, @vitejs/plugin-react@^6.3.0, vite, @vitejs/plugin-react

### Community 33 - "Requirements traceability matrix"
Cohesion: 0.18
Nodes (11): AR: PixiJS and architecture (§4), DA: Ranking and history (§5), DL: Delivery (§10, §11), GP: Gameplay (§2), MS: MSW (§6), PF: Performance (§9), Requirements traceability matrix, SC: Screens and options (§3) (+3 more)

### Community 34 - "match-config.ts"
Cohesion: 0.10
Nodes (29): playerOptionLimits, arenaProblems(), getWeapon(), lookup(), UnknownConfigEntryError, errorCodes(), limits, GameplayConfig (+21 more)

### Community 35 - "Pirate Battle"
Cohesion: 0.20
Nodes (10): Assets and credits, Commands, Controls, Environment variables, Gameplay configuration, Network scenarios _(pending, P6.3)_, Pirate Battle, Setup (+2 more)

### Community 36 - "island-grid.ts"
Cohesion: 0.21
Nodes (8): sand, createIslandGrid(), getIslandGrid(), gridByArena, islandCells(), grid, ArenaConfig, IslandConfig

### Community 37 - "game-host.ts"
Cohesion: 0.26
Nodes (12): createGameHost(), createLayers(), GameHostOptions, StageLayer, stageLayers, computeViewportFit(), renderResolution(), Size (+4 more)

### Community 38 - "gameplay-config.ts"
Cohesion: 0.18
Nodes (15): arenaMap, enemyTypes, spawnTable, chaserShip, playerShip, shooterShip, broadside, weaponIds (+7 more)

### Community 39 - "use-match-session.ts"
Cohesion: 0.22
Nodes (8): createTickerFrameClock(), TickerLike, commandHandlers, useMatchKeyboard(), useMatchSession(), MissingGameServicesError, useGameServices(), createDisposer()

### Community 40 - "Code standards: reuse, permanence and scale"
Cohesion: 0.25
Nodes (8): 1. Principles, 2. Where each thing lives, 3. Reuse, 4. Extension points (follow the pattern), 5. Scaling to new mechanics, 6. Size, cohesion and clarity, 7. PR checklist (reuse and permanence), Code standards: reuse, permanence and scale

### Community 41 - "Asset catalog"
Cohesion: 0.25
Nodes (7): 1. Folder map, 2. Ships: colour × damage stage, 3. Tile sheet, 4. Effects and ship parts, 5. UI atlas frames, 6. Sounds, Asset catalog

### Community 42 - "sync-assets.mjs"
Cohesion: 0.20
Nodes (6): config, configPath, missing, repoRoot, sourceDir, targetDir

### Community 43 - "use-game-host.ts"
Cohesion: 0.31
Nodes (4): GameHostState, useGameHost(), acquireAsyncResource(), AsyncResourceHandle

### Community 44 - "CREDITS.md"
Cohesion: 0.50
Nodes (3): Credits and licences, Derived assets, Game assets

### Community 45 - "Challenge source"
Cohesion: 0.67
Nodes (3): Challenge source, Rules, What was imported

### Community 46 - "projectile.test.ts"
Cohesion: 0.06
Nodes (61): vitest, createFixedStepLoop(), FixedStepLoop, FixedStepLoopOptions, createMatchSession(), MatchSessionOptions, playSeconds(), positions() (+53 more)

### Community 47 - "attach-match-view.ts"
Cohesion: 0.38
Nodes (5): projectileViewFactory, shipViewFactory, attachMatchView(), entityViewFactories, createViewSync()

### Community 48 - "sprite-bundles.ts"
Cohesion: 0.27
Nodes (9): shipOverlaySprites, shipPartSprites, SpriteBundle, SpriteGroupBase, SpriteList, SpriteSeries, tileSprites, ProjectileLook (+1 more)

### Community 49 - "MatchSession"
Cohesion: 0.15
Nodes (7): MatchSession, MatchStatusStore, PauseController, PauseControllerOptions, PauseReason, MatchPauseDialogProps, MatchRun

### Community 51 - "pixi.js"
Cohesion: 0.22
Nodes (9): dependencies, pixi.js@^8.23.0, react@^19.3.1, react-dom@^19.3.1, @tanstack/react-query@^5.108.4, zod@^4.6.7, react-dom, @tanstack/react-query (+1 more)

### Community 52 - "react"
Cohesion: 0.30
Nodes (8): react, endTitle, MatchEndPanel(), MatchEndPanelProps, MatchPauseDialog(), reasonText, useFocusOnOpen(), useKeyCommand()

### Community 54 - "vec2.ts"
Cohesion: 0.06
Nodes (73): arenaRect(), Cell, cellAt(), cellCentre(), cellRect(), isInsideArena(), IslandGrid, clamp() (+65 more)

## Knowledge Gaps
- **3 isolated node(s):** `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 354 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `projectile.test.ts` to `resolve-sprite-bundle.ts`, `arena-art.test.ts`, `keyboard-device.ts`, `gameplay-config.ts`, `world.ts`, `create-game-services.ts`, `MatchScreen.tsx`, `create-http-client.ts`, `ship-art.test.ts`, `package.json`, `devDependencies`, `event-bus.ts`, `snapshot-store.ts`, `match-config.ts`, `island-grid.ts`, `game-host.ts`, `use-match-session.ts`, `use-game-host.ts`, `vec2.ts`?**
  _High betweenness centrality (0.206) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `World` (e.g. with `1. Big picture` and `Decisions`) actually correct?**
  _`World` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Desafio React & Pixi JS — Pirate Battle` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `World` connect `world.ts` to `Architecture`, `gameplay-config.ts`, `projectile.test.ts`, `MatchSession`, `vec2.ts`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `Architecture` be split into smaller, more focused modules?**
  _Cohesion score 0.04609929078014184 - nodes in this community are weakly interconnected._
- **Why does `Decisions` connect `Architecture` to `docs/README.md`, `create-game-services.ts`, `world.ts`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._