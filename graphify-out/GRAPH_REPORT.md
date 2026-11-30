# Graph Report - Jungle Gaming  (2026-11-30)

## Corpus Check
- 180 files · ~248,653 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 4, .xml 2, .swf 2)

## Summary
- 994 nodes · 2322 edges · 46 communities (42 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 34 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e430b7ab`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Desafio React & Pixi JS — Pirate Battle
- docs/README.md
- Architecture
- Game design document
- match-session.ts
- gameplay-config.ts
- keyboard-device.ts
- game-host.ts
- entity.ts
- Vec2
- CLAUDE.md
- .prettierrc.json
- eslint.config.js
- main.tsx
- with
- MatchScreen.tsx
- compilerOptions
- mockServiceWorker.js
- scripts
- compilerOptions
- compilerOptions
- dependencies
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
- vec2.ts
- math.test.ts
- spawn-projectile.ts
- Code standards: reuse, permanence and scale
- Asset catalog
- create-http-client.ts
- start-mock-server.ts
- CREDITS.md
- Challenge source
- FixedStepLoop

## God Nodes (most connected - your core abstractions)
1. `Vec2` - 32 edges
2. `vitest` - 30 edges
3. `World` - 24 edges
4. `compilerOptions` - 20 edges
5. `Entity` - 19 edges
6. `System` - 16 edges
7. `MatchConfig` - 15 edges
8. `scripts` - 15 edges
9. `MatchSession` - 14 edges
10. `createMulberry32()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `1. Big picture` --references--> `World`  [INFERRED]
  ARCHITECTURE.md → src/domain/world/world.ts
- `4. Extension points (follow the pattern)` --references--> `Entity`  [INFERRED]
  docs/process/CODE_STANDARDS.md → src/domain/world/entity.ts
- `3. React and PixiJS integration _(partly implemented)_` --references--> `GameHost`  [INFERRED]
  ARCHITECTURE.md → src/presentation/pixi/stage/game-host.ts
- `P1 Engine core (2 days)` --references--> `GameHost`  [INFERRED]
  docs/planning/ROADMAP.md → src/presentation/pixi/stage/game-host.ts
- `3. React and PixiJS integration _(partly implemented)_` --references--> `MatchSession`  [INFERRED]
  ARCHITECTURE.md → src/application/match/match-session.ts

## Import Cycles
- None detected.

## Communities (46 total, 4 thin omitted)

### Community 0 - "Desafio React & Pixi JS — Pirate Battle"
Cohesion: 0.11
Nodes (18): 10. Critérios de avaliação, 11. Entrega, 1. Stack obrigatória, 2. Gameplay, 3. Telas e configurações, 4. PixiJS e arquitetura, 5. Ranking e histórico de partidas, 6. Mocking com MSW (+10 more)

### Community 2 - "Architecture"
Cohesion: 0.05
Nodes (36): 11. Balancing decisions and limitations, 1. Big picture, 2. Source layout, 3. React and PixiJS integration _(partly implemented)_, 4. Simulation loop _(implemented, pause pending)_, 5. Collisions _(implemented; damage joins in P2.6)_, 6. Resource management _(planned)_, 7. Local persistence _(planned)_ (+28 more)

### Community 3 - "Game design document"
Cohesion: 0.15
Nodes (13): 10. Damage stages and feedback, 11. Screens, 12. Balancing notes, 1. Pitch, 2. Units, 3. Arena, 4. Controls, 5. Player ship (+5 more)

### Community 4 - "match-session.ts"
Cohesion: 0.06
Nodes (81): Decisions, vitest, createFixedStepLoop(), FixedStepLoopOptions, MatchRuleset, createMatchSession(), MatchSessionOptions, playSeconds() (+73 more)

### Community 5 - "gameplay-config.ts"
Cohesion: 0.05
Nodes (60): arenaDecorations, Decoration, mossyRock, plant, rock, arenaMap, terrainIds, TerrainTiles (+52 more)

### Community 6 - "keyboard-device.ts"
Cohesion: 0.10
Nodes (25): ActionState, createActionState(), ActionSink, KeyboardInputOptions, keyBindings, ControlAction, controlActions, GameCommand (+17 more)

### Community 7 - "game-host.ts"
Cohesion: 0.06
Nodes (33): projectileViewFactory, shipViewFactory, createGameHost(), createLayers(), GameHost, GameHostOptions, StageLayers, StageLayer (+25 more)

### Community 8 - "entity.ts"
Cohesion: 0.13
Nodes (25): Armament, createArmament(), setTrigger(), WeaponMount, ShipStats, WeaponId, createHelm(), Helm (+17 more)

### Community 9 - "Vec2"
Cohesion: 0.13
Nodes (18): arenaRect(), Cell, cellAt(), cellRect(), isInsideArena(), IslandGrid, clamp(), Contact (+10 more)

### Community 10 - "CLAUDE.md"
Cohesion: 0.40
Nodes (4): Branches and code standards, graphify, Planning docs, Project

### Community 11 - ".prettierrc.json"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

### Community 12 - "eslint.config.js"
Cohesion: 0.12
Nodes (16): LAYER_IMPORTS, LAYERS, PURE_LAYER_GLOBALS, PURE_LAYER_PROPERTIES, eslint-config-prettier@^10.1.9, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.8 (+8 more)

### Community 13 - "main.tsx"
Cohesion: 0.09
Nodes (25): 10. Test instrumentation, @tanstack/react-query@^5.108.4, react, @tanstack/react-query, AppProviders(), AppProvidersProps, attachKeyboard(), createGameServices() (+17 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (28): name, runs-on, steps, concurrency, cancel-in-progress, group, name, needs (+20 more)

### Community 15 - "MatchScreen.tsx"
Cohesion: 0.07
Nodes (32): config, configPath, missing, repoRoot, sourceDir, targetDir, standardRuleset, ServedAssetsConfig (+24 more)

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

### Community 21 - "dependencies"
Cohesion: 0.25
Nodes (8): dependencies, pixi.js@^8.23.0, react@^19.3.1, react-dom@^19.3.1, zod@^4.6.7, pixi.js, react-dom, zod

### Community 22 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, composite, lib, tsBuildInfoFile, types, extends, include, ./tsconfig.base.json

### Community 23 - "match-stage.spec.ts"
Cohesion: 0.13
Nodes (15): ConsoleGuardOptions, test, advance(), BridgeWindow, holdKeys(), openWithTestBridge(), playerShip(), prepareDeterministicMatch() (+7 more)

### Community 24 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

### Community 26 - "ship-art.test.ts"
Cohesion: 0.08
Nodes (40): shipOverlaySprites, shipPartSprites, shipSprites, SpriteBundle, SpriteGroup, SpriteGroupBase, SpriteList, SpriteSeries (+32 more)

### Community 27 - "package.json"
Cohesion: 0.14
Nodes (13): description, eslint-import-resolver-typescript@^4.4.5, @types/node@^24.19.4, engines, node, msw, workerDirectory, name (+5 more)

### Community 28 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint@^10.16.0, eslint-plugin-boundaries@^7.4.5, @playwright/test@^1.65.1, prettier@^3.10.1, @types/react@^19.3.3, @types/react-dom@^19.3.0, typescript@~6.0.3 (+7 more)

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
Nodes (24): App(), matchConfig, MatchScreen, playerOptionLimits, getEnemyType(), getWeapon(), lookup(), UnknownConfigEntryError (+16 more)

### Community 35 - "Pirate Battle"
Cohesion: 0.20
Nodes (10): Assets and credits, Commands, Controls, Environment variables, Gameplay configuration, Network scenarios _(pending, P6.3)_, Pirate Battle, Setup (+2 more)

### Community 36 - "vec2.ts"
Cohesion: 0.18
Nodes (17): sweepCircleAgainstIslands(), clampAxis(), clampCircleInside(), closestPointOnSegment(), segmentCircleEntry(), segmentRectEntry(), add(), clampLength() (+9 more)

### Community 37 - "math.test.ts"
Cohesion: 0.37
Nodes (11): projectileLaunches(), run(), stepShipKinematics(), angleDelta(), degreesToRadians(), headingRight(), headingToVector(), turnToward() (+3 more)

### Community 38 - "spawn-projectile.ts"
Cohesion: 0.33
Nodes (8): ProjectileLaunch, ProjectileConfig, ProjectileExpiry, ShipContact, SpawnProjectileOptions, DomainEventMap, DomainEventType, EntityId

### Community 40 - "Code standards: reuse, permanence and scale"
Cohesion: 0.25
Nodes (8): 1. Principles, 2. Where each thing lives, 3. Reuse, 4. Extension points (follow the pattern), 5. Scaling to new mechanics, 6. Size, cohesion and clarity, 7. PR checklist (reuse and permanence), Code standards: reuse, permanence and scale

### Community 41 - "Asset catalog"
Cohesion: 0.25
Nodes (7): 1. Folder map, 2. Ships: colour × damage stage, 3. Tile sheet, 4. Effects and ship parts, 5. UI atlas frames, 6. Sounds, Asset catalog

### Community 42 - "create-http-client.ts"
Cohesion: 0.40
Nodes (4): axios@^1.21.1, axios, createHttpClient(), HttpClientOptions

### Community 43 - "start-mock-server.ts"
Cohesion: 0.47
Nodes (4): msw@^3.0.8, msw, handlers, StartMockServerOptions

### Community 44 - "CREDITS.md"
Cohesion: 0.50
Nodes (3): Credits and licences, Derived assets, Game assets

### Community 45 - "Challenge source"
Cohesion: 0.67
Nodes (3): Challenge source, Rules, What was imported

## Knowledge Gaps
- **3 isolated node(s):** `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 334 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `match-session.ts` to `match-config.ts`, `gameplay-config.ts`, `keyboard-device.ts`, `game-host.ts`, `math.test.ts`, `Vec2`, `create-http-client.ts`, `MatchScreen.tsx`, `ship-art.test.ts`, `package.json`, `devDependencies`, `event-bus.ts`, `snapshot-store.ts`?**
  _High betweenness centrality (0.208) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `World` (e.g. with `1. Big picture` and `Decisions`) actually correct?**
  _`World` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Desafio React & Pixi JS — Pirate Battle` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `World` connect `match-session.ts` to `Architecture`, `spawn-projectile.ts`, `game-host.ts`, `entity.ts`, `main.tsx`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `Architecture` be split into smaller, more focused modules?**
  _Cohesion score 0.05405405405405406 - nodes in this community are weakly interconnected._
- **Why does `Decisions` connect `match-session.ts` to `docs/README.md`, `game-host.ts`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._