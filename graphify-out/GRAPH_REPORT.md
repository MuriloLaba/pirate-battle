# Graph Report - Jungle Gaming  (2026-11-30)

## Corpus Check
- 127 files · ~234,653 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 4, .xml 2, .swf 2)

## Summary
- 768 nodes · 1437 edges · 34 communities (31 shown, 3 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `50dd8245`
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
- vitest
- match-config.ts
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
- testing/test-bridge.ts
- package.json
- devDependencies
- event-bus.ts
- snapshot-store.ts
- vite
- SimulationRunner
- eslint-plugin-react-refresh

## God Nodes (most connected - your core abstractions)
1. `vitest` - 22 edges
2. `compilerOptions` - 20 edges
3. `World` - 15 edges
4. `scripts` - 15 edges
5. `MatchSession` - 13 edges
6. `FrameClock` - 13 edges
7. `System` - 13 edges
8. `Game design document` - 13 edges
9. `Architecture` - 12 edges
10. `MatchConfig` - 12 edges

## Surprising Connections (you probably didn't know these)
- `1. Big picture` --references--> `World`  [INFERRED]
  ARCHITECTURE.md → src/domain/world/world.ts
- `3. React and PixiJS integration _(partly implemented)_` --references--> `MatchSession`  [INFERRED]
  ARCHITECTURE.md → src/application/match/match-session.ts
- `3. React and PixiJS integration _(partly implemented)_` --references--> `GameHost`  [INFERRED]
  ARCHITECTURE.md → src/presentation/pixi/stage/game-host.ts
- `6. Resource management _(planned)_` --references--> `Disposer`  [INFERRED]
  ARCHITECTURE.md → src/shared/lifecycle/disposer.ts
- `10. Test instrumentation` --references--> `MatchInstrumentation`  [INFERRED]
  ARCHITECTURE.md → src/application/ports/match-instrumentation.ts

## Import Cycles
- None detected.

## Communities (34 total, 3 thin omitted)

### Community 0 - "Desafio React & Pixi JS — Pirate Battle"
Cohesion: 0.11
Nodes (18): 10. Critérios de avaliação, 11. Entrega, 1. Stack obrigatória, 2. Gameplay, 3. Telas e configurações, 4. PixiJS e arquitetura, 5. Ranking e histórico de partidas, 6. Mocking com MSW (+10 more)

### Community 1 - "docs/README.md"
Cohesion: 0.06
Nodes (35): Credits and licences, Derived assets, Game assets, Decisions, 1. Folder map, 2. Ships: colour × damage stage, 3. Effects and ship parts, 4. UI atlas frames (+27 more)

### Community 2 - "Architecture"
Cohesion: 0.05
Nodes (36): 11. Balancing decisions and limitations, 1. Big picture, 2. Source layout, 3. React and PixiJS integration _(partly implemented)_, 4. Simulation loop _(planned)_, 5. Collisions _(planned)_, 6. Resource management _(planned)_, 7. Local persistence _(planned)_ (+28 more)

### Community 3 - "Game design document"
Cohesion: 0.15
Nodes (13): 10. Damage stages and feedback, 11. Screens, 12. Balancing notes, 1. Pitch, 2. Units, 3. Arena, 4. Controls, 5. Player ship (+5 more)

### Community 4 - "match-session.ts"
Cohesion: 0.07
Nodes (53): createFixedStepLoop(), FixedStepLoop, FixedStepLoopOptions, createMatchSession(), MatchSessionOptions, playSeconds(), positions(), randomSpawner (+45 more)

### Community 5 - "gameplay-config.ts"
Cohesion: 0.08
Nodes (39): enemyTypeIds, enemyTypes, spawnTable, chaserShip, playerShip, shooterShip, broadside, weaponIds (+31 more)

### Community 6 - "keyboard-device.ts"
Cohesion: 0.10
Nodes (24): ActionState, createActionState(), ActionSink, keyBindings, ControlAction, controlActions, GameCommand, gameCommands (+16 more)

### Community 7 - "vitest"
Cohesion: 0.11
Nodes (20): vitest@^5.1.2, vitest, createGameHost(), createLayers(), GameHost, GameHostOptions, StageLayer, stageLayers (+12 more)

### Community 8 - "match-config.ts"
Cohesion: 0.08
Nodes (32): 1. Principles, 2. Where each thing lives, 3. Reuse, 4. Extension points (follow the pattern), 5. Scaling to new mechanics, 6. Size, cohesion and clarity, 7. PR checklist (reuse and permanence), Code standards: reuse, permanence and scale (+24 more)

### Community 9 - "vec2.ts"
Cohesion: 0.15
Nodes (23): angleDelta(), degreesToRadians(), headingRight(), headingToVector(), turnToward(), vectorToHeading(), wrapAngle(), closestPointOnSegment() (+15 more)

### Community 10 - "CLAUDE.md"
Cohesion: 0.40
Nodes (4): Branches and code standards, graphify, Planning docs, Project

### Community 11 - ".prettierrc.json"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

### Community 12 - "eslint.config.js"
Cohesion: 0.13
Nodes (14): LAYER_IMPORTS, LAYERS, PURE_LAYER_GLOBALS, PURE_LAYER_PROPERTIES, eslint-config-prettier@^10.1.9, @eslint/js@^10.0.1, eslint-plugin-boundaries@^7.4.5, globals@^17.14.0 (+6 more)

### Community 13 - "main.tsx"
Cohesion: 0.11
Nodes (22): @tanstack/react-query@^5.108.4, msw@^3.0.8, msw, react, @tanstack/react-query, App(), matchConfig, MatchScreen (+14 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (28): name, runs-on, steps, concurrency, cancel-in-progress, group, name, needs (+20 more)

### Community 15 - "MatchScreen.tsx"
Cohesion: 0.06
Nodes (40): config, configPath, missing, repoRoot, sourceDir, targetDir, ServedAssetsConfig, servedAssetsConfig (+32 more)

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
Cohesion: 0.15
Nodes (12): dependencies, axios@^1.21.1, pixi.js@^8.23.0, react@^19.3.1, react-dom@^19.3.1, zod@^4.6.7, axios, pixi.js (+4 more)

### Community 22 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, composite, lib, tsBuildInfoFile, types, extends, include, ./tsconfig.base.json

### Community 23 - "match-stage.spec.ts"
Cohesion: 0.13
Nodes (11): ConsoleGuardOptions, test, advance(), BridgeWindow, openWithTestBridge(), prepareDeterministicMatch(), probe(), isCi (+3 more)

### Community 24 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

### Community 26 - "testing/test-bridge.ts"
Cohesion: 0.11
Nodes (16): 10. Test instrumentation, createGameServices(), createSeed(), MatchSession, MatchInstrumentation, noMatchInstrumentation, Cleanup, vec2() (+8 more)

### Community 27 - "package.json"
Cohesion: 0.14
Nodes (13): description, @types/node@^24.19.4, typescript@~6.0.3, engines, node, msw, workerDirectory, name (+5 more)

### Community 28 - "devDependencies"
Cohesion: 0.14
Nodes (14): devDependencies, eslint@^10.16.0, eslint-import-resolver-typescript@^4.4.5, eslint-plugin-react-hooks@^7.1.1, @playwright/test@^1.65.1, prettier@^3.10.1, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+6 more)

### Community 29 - "event-bus.ts"
Cohesion: 0.22
Nodes (5): createEventBus(), EventBus, EventHandler, TestEvents, Unsubscribe

### Community 30 - "snapshot-store.ts"
Cohesion: 0.28
Nodes (4): createSnapshotStore(), Listener, shallowEqual(), SnapshotStore

### Community 31 - "vite"
Cohesion: 0.40
Nodes (4): vite@^8.4.0, @vitejs/plugin-react@^6.3.0, vite, @vitejs/plugin-react

## Knowledge Gaps
- **3 isolated node(s):** `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 304 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `match-session.ts`, `gameplay-config.ts`, `keyboard-device.ts`, `match-config.ts`, `vec2.ts`, `MatchScreen.tsx`, `dependencies`, `testing/test-bridge.ts`, `package.json`, `event-bus.ts`, `snapshot-store.ts`?**
  _High betweenness centrality (0.263) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `World` (e.g. with `1. Big picture` and `Decisions`) actually correct?**
  _`World` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Desafio React & Pixi JS — Pirate Battle` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `World` connect `match-session.ts` to `match-config.ts`, `docs/README.md`, `Architecture`, `testing/test-bridge.ts`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `docs/README.md` be split into smaller, more focused modules?**
  _Cohesion score 0.06207482993197279 - nodes in this community are weakly interconnected._
- **Why does `Decisions` connect `docs/README.md` to `match-session.ts`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._