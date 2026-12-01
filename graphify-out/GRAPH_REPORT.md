# Graph Report - Jungle Gaming  (2026-11-30)

## Corpus Check
- 160 files · ~243,965 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 4, .xml 2, .swf 2)

## Summary
- 896 nodes · 2022 edges · 47 communities (43 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 34 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f23167ef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Desafio React & Pixi JS — Pirate Battle
- docs/README.md
- 3. Backlog
- Game design document
- match-session.ts
- gameplay-config.ts
- keyboard-device.ts
- game-host.ts
- entity.ts
- vec2.ts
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
- MatchSession
- package.json
- devDependencies
- event-bus.ts
- snapshot-store.ts
- vite
- SimulationRunner
- Requirements traceability matrix
- use-match-session.ts
- Pirate Battle
- Architecture
- Working guide for agents and contributors
- MatchScreen.tsx
- use-game-host.ts
- Code standards: reuse, permanence and scale
- Asset catalog
- create-http-client.ts
- start-mock-server.ts
- CREDITS.md
- Challenge source
- FixedStepLoop

## God Nodes (most connected - your core abstractions)
1. `Vec2` - 30 edges
2. `vitest` - 27 edges
3. `World` - 23 edges
4. `compilerOptions` - 20 edges
5. `Entity` - 16 edges
6. `System` - 16 edges
7. `MatchConfig` - 15 edges
8. `scripts` - 15 edges
9. `createMulberry32()` - 14 edges
10. `MatchSession` - 13 edges

## Surprising Connections (you probably didn't know these)
- `4. Extension points (follow the pattern)` --references--> `Entity`  [INFERRED]
  docs/process/CODE_STANDARDS.md → src/domain/world/entity.ts
- `1. Big picture` --references--> `World`  [INFERRED]
  ARCHITECTURE.md → src/domain/world/world.ts
- `2. Flow of a task` --references--> `Disposer`  [INFERRED]
  docs/process/AGENTS.md → src/shared/lifecycle/disposer.ts
- `P1 Engine core (2 days)` --references--> `GameplayConfig`  [INFERRED]
  docs/planning/ROADMAP.md → src/domain/config/gameplay-config.ts
- `6. Resource management _(planned)_` --references--> `Disposer`  [INFERRED]
  ARCHITECTURE.md → src/shared/lifecycle/disposer.ts

## Import Cycles
- None detected.

## Communities (47 total, 4 thin omitted)

### Community 0 - "Desafio React & Pixi JS — Pirate Battle"
Cohesion: 0.11
Nodes (18): 10. Critérios de avaliação, 11. Entrega, 1. Stack obrigatória, 2. Gameplay, 3. Telas e configurações, 4. PixiJS e arquitetura, 5. Ranking e histórico de partidas, 6. Mocking com MSW (+10 more)

### Community 2 - "3. Backlog"
Cohesion: 0.14
Nodes (14): 1. Estimate, 2. In progress, 3. Backlog, 4. Open questions for the project owner, 5. Known debt, P0 Foundation (1 day), P2 Gameplay rules (3 days), P3 Rendering and feedback (1.5 days) (+6 more)

### Community 3 - "Game design document"
Cohesion: 0.15
Nodes (13): 10. Damage stages and feedback, 11. Screens, 12. Balancing notes, 1. Pitch, 2. Units, 3. Arena, 4. Controls, 5. Player ship (+5 more)

### Community 4 - "match-session.ts"
Cohesion: 0.06
Nodes (70): Decisions, vitest, createFixedStepLoop(), FixedStepLoopOptions, MatchRuleset, createMatchSession(), MatchSessionOptions, randomSpawner (+62 more)

### Community 5 - "gameplay-config.ts"
Cohesion: 0.05
Nodes (59): App(), matchConfig, MatchScreen, arenaMap, terrainIds, enemyTypeIds, enemyTypes, spawnTable (+51 more)

### Community 6 - "keyboard-device.ts"
Cohesion: 0.10
Nodes (25): ActionState, createActionState(), ActionSink, KeyboardInputOptions, keyBindings, ControlAction, controlActions, GameCommand (+17 more)

### Community 7 - "game-host.ts"
Cohesion: 0.26
Nodes (12): createGameHost(), createLayers(), GameHostOptions, StageLayer, stageLayers, computeViewportFit(), renderResolution(), Size (+4 more)

### Community 8 - "entity.ts"
Cohesion: 0.13
Nodes (25): Armament, createArmament(), setTrigger(), WeaponMount, EnemyTypeId, ShipStats, WeaponId, createHelm() (+17 more)

### Community 9 - "vec2.ts"
Cohesion: 0.06
Nodes (66): arenaRect(), Cell, cellAt(), cellRect(), isInsideArena(), arenaProblems(), sand, createIslandGrid() (+58 more)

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
Cohesion: 0.08
Nodes (31): 10. Test instrumentation, @tanstack/react-query@^5.108.4, react, @tanstack/react-query, AppProviders(), AppProvidersProps, attachKeyboard(), createGameServices() (+23 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (28): name, runs-on, steps, concurrency, cancel-in-progress, group, name, needs (+20 more)

### Community 15 - "MatchScreen.tsx"
Cohesion: 0.07
Nodes (34): config, configPath, missing, repoRoot, sourceDir, targetDir, ServedAssetsConfig, servedAssetsConfig (+26 more)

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

### Community 26 - "MatchSession"
Cohesion: 0.12
Nodes (7): 3. React and PixiJS integration _(partly implemented)_, 6. Resource management _(planned)_, P1 Engine core (2 days), MatchSession, GameHost, Cleanup, Disposer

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

### Community 34 - "use-match-session.ts"
Cohesion: 0.33
Nodes (5): createTickerFrameClock(), TickerLike, useMatchSession(), useGameServices(), createDisposer()

### Community 35 - "Pirate Battle"
Cohesion: 0.20
Nodes (10): Assets and credits, Commands, Controls, Environment variables, Gameplay configuration, Network scenarios _(pending, P6.3)_, Pirate Battle, Setup (+2 more)

### Community 36 - "Architecture"
Cohesion: 0.22
Nodes (9): 11. Balancing decisions and limitations, 1. Big picture, 2. Source layout, 4. Simulation loop _(implemented, pause pending)_, 5. Collisions _(implemented; damage joins in P2.6)_, 7. Local persistence _(planned)_, 8. Ranking and history integration _(planned)_, 9. MSW and network scenarios _(planned)_ (+1 more)

### Community 37 - "Working guide for agents and contributors"
Cohesion: 0.22
Nodes (9): 0. Branches and delivery (read first), 1. Before starting a task, 2. Flow of a task, 3. Checks before saying a task is done, 4. Conflict zones, 5. Parallel work, 6. Handoff when finishing, 7. Writing documentation (+1 more)

### Community 38 - "MatchScreen.tsx"
Cohesion: 0.31
Nodes (6): standardRuleset, StageConfig, stageConfig, MatchLoadingOverlay(), MatchScreen(), MatchScreenProps

### Community 39 - "use-game-host.ts"
Cohesion: 0.31
Nodes (4): GameHostState, useGameHost(), acquireAsyncResource(), AsyncResourceHandle

### Community 40 - "Code standards: reuse, permanence and scale"
Cohesion: 0.25
Nodes (8): 1. Principles, 2. Where each thing lives, 3. Reuse, 4. Extension points (follow the pattern), 5. Scaling to new mechanics, 6. Size, cohesion and clarity, 7. PR checklist (reuse and permanence), Code standards: reuse, permanence and scale

### Community 41 - "Asset catalog"
Cohesion: 0.33
Nodes (6): 1. Folder map, 2. Ships: colour × damage stage, 3. Effects and ship parts, 4. UI atlas frames, 5. Sounds, Asset catalog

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 316 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `match-session.ts` to `use-match-session.ts`, `gameplay-config.ts`, `keyboard-device.ts`, `game-host.ts`, `use-game-host.ts`, `vec2.ts`, `create-http-client.ts`, `MatchScreen.tsx`, `package.json`, `devDependencies`, `event-bus.ts`, `snapshot-store.ts`?**
  _High betweenness centrality (0.234) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `World` (e.g. with `1. Big picture` and `Decisions`) actually correct?**
  _`World` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Desafio React & Pixi JS — Pirate Battle` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `World` connect `match-session.ts` to `entity.ts`, `vec2.ts`, `MatchSession`, `Architecture`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `3. Backlog` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `Decisions` connect `match-session.ts` to `docs/README.md`, `MatchSession`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._