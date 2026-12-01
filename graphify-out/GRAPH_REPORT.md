# Graph Report - Jungle Gaming  (2026-11-30)

## Corpus Check
- 47 files · ~218,036 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 4, .xml 2, .swf 2)

## Summary
- 381 nodes · 470 edges · 26 communities (25 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0a71559a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Desafio React & Pixi JS — Pirate Battle
- docs/README.md
- 3. Backlog
- Game design document
- Architecture
- Requirements traceability matrix
- Pirate Battle
- Working guide for agents and contributors
- Code standards: reuse, permanence and scale
- Asset catalog
- CLAUDE.md
- .prettierrc.json
- package.json
- main.tsx
- with
- resolve-sprite-bundle.test.ts
- compilerOptions
- mockServiceWorker.js
- scripts
- compilerOptions
- compilerOptions
- vitest
- compilerOptions
- @playwright/test
- vercel.json
- tsconfig.json

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 20 edges
2. `scripts` - 15 edges
3. `Game design document` - 13 edges
4. `Architecture` - 12 edges
5. `Desafio React & Pixi JS — Pirate Battle` - 12 edges
6. `Requirements traceability matrix` - 11 edges
7. `Pirate Battle` - 10 edges
8. `3. Backlog` - 10 edges
9. `Working guide for agents and contributors` - 9 edges
10. `Code standards: reuse, permanence and scale` - 8 edges

## Surprising Connections (you probably didn't know these)
- `bootstrap()` --calls--> `App()`  [EXTRACTED]
  src/app/main.tsx → src/app/App.tsx
- `bootstrap()` --calls--> `AppProviders()`  [EXTRACTED]
  src/app/main.tsx → src/app/AppProviders.tsx
- `bootstrap()` --calls--> `MissingRootElementError`  [EXTRACTED]
  src/app/main.tsx → src/app/missing-root-element-error.ts
- `bootstrap()` --calls--> `startMockServer()`  [EXTRACTED]
  src/app/main.tsx → src/mocks/start-mock-server.ts
- `bootstrap()` --calls--> `createQueryClient()`  [EXTRACTED]
  src/app/main.tsx → src/presentation/react/queries/create-query-client.ts

## Import Cycles
- None detected.

## Communities (26 total, 1 thin omitted)

### Community 0 - "Desafio React & Pixi JS — Pirate Battle"
Cohesion: 0.11
Nodes (18): 10. Critérios de avaliação, 11. Entrega, 1. Stack obrigatória, 2. Gameplay, 3. Telas e configurações, 4. PixiJS e arquitetura, 5. Ranking e histórico de partidas, 6. Mocking com MSW (+10 more)

### Community 1 - "docs/README.md"
Cohesion: 0.21
Nodes (8): Credits and licences, Derived assets, Game assets, Decisions, Challenge source, Rules, What was imported, Documentation index

### Community 2 - "3. Backlog"
Cohesion: 0.13
Nodes (15): 1. Estimate, 2. In progress, 3. Backlog, 4. Open questions for the project owner, 5. Known debt, P0 Foundation (1 day), P1 Engine core (2 days), P2 Gameplay rules (3 days) (+7 more)

### Community 3 - "Game design document"
Cohesion: 0.15
Nodes (13): 10. Damage stages and feedback, 11. Screens, 12. Balancing notes, 1. Pitch, 2. Units, 3. Arena, 4. Controls, 5. Player ship (+5 more)

### Community 4 - "Architecture"
Cohesion: 0.17
Nodes (12): 10. Test instrumentation _(planned)_, 11. Balancing decisions and limitations, 1. Big picture, 2. Source layout, 3. React and PixiJS integration _(planned)_, 4. Simulation loop _(planned)_, 5. Collisions _(planned)_, 6. Resource management _(planned)_ (+4 more)

### Community 5 - "Requirements traceability matrix"
Cohesion: 0.18
Nodes (11): AR: PixiJS and architecture (§4), DA: Ranking and history (§5), DL: Delivery (§10, §11), GP: Gameplay (§2), MS: MSW (§6), PF: Performance (§9), Requirements traceability matrix, SC: Screens and options (§3) (+3 more)

### Community 6 - "Pirate Battle"
Cohesion: 0.20
Nodes (10): Assets and credits, Commands, Controls, Environment variables, Gameplay configuration, Network scenarios _(pending, P6.3)_, Pirate Battle, Setup (+2 more)

### Community 7 - "Working guide for agents and contributors"
Cohesion: 0.22
Nodes (9): 0. Branches and delivery (read first), 1. Before starting a task, 2. Flow of a task, 3. Checks before saying a task is done, 4. Conflict zones, 5. Parallel work, 6. Handoff when finishing, 7. Writing documentation (+1 more)

### Community 8 - "Code standards: reuse, permanence and scale"
Cohesion: 0.25
Nodes (8): 1. Principles, 2. Where each thing lives, 3. Reuse, 4. Extension points (follow the pattern), 5. Scaling to new mechanics, 6. Size, cohesion and clarity, 7. PR checklist (reuse and permanence), Code standards: reuse, permanence and scale

### Community 9 - "Asset catalog"
Cohesion: 0.33
Nodes (6): 1. Folder map, 2. Ships: colour × damage stage, 3. Effects and ship parts, 4. UI atlas frames, 5. Sounds, Asset catalog

### Community 10 - "CLAUDE.md"
Cohesion: 0.40
Nodes (4): Branches and code standards, graphify, Planning docs, Project

### Community 11 - ".prettierrc.json"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

### Community 12 - "package.json"
Cohesion: 0.06
Nodes (46): LAYER_IMPORTS, LAYERS, PURE_LAYER_GLOBALS, PURE_LAYER_PROPERTIES, description, devDependencies, eslint@^10.16.0, eslint-config-prettier@^10.1.9 (+38 more)

### Community 13 - "main.tsx"
Cohesion: 0.10
Nodes (22): dependencies, pixi.js@^8.23.0, react@^19.3.1, react-dom@^19.3.1, @tanstack/react-query@^5.108.4, zod@^4.6.7, msw@^3.0.8, msw (+14 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (28): name, runs-on, steps, concurrency, cancel-in-progress, group, name, needs (+20 more)

### Community 15 - "resolve-sprite-bundle.test.ts"
Cohesion: 0.11
Nodes (17): config, configPath, missing, repoRoot, sourceDir, targetDir, ServedAssetsConfig, servedAssetsConfig (+9 more)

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
Cohesion: 0.25
Nodes (6): axios@^1.21.1, vitest@^5.1.2, axios, vitest, createHttpClient(), HttpClientOptions

### Community 22 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, composite, lib, tsBuildInfoFile, types, extends, include, ./tsconfig.base.json

### Community 23 - "@playwright/test"
Cohesion: 0.29
Nodes (4): test, @playwright/test@^1.65.1, isCi, @playwright/test

### Community 24 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

## Knowledge Gaps
- **3 isolated node(s):** `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 225 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `package.json`, `resolve-sprite-bundle.test.ts`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **What connects `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Desafio React & Pixi JS — Pirate Battle` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `Desafio React & Pixi JS — Pirate Battle` connect `Desafio React & Pixi JS — Pirate Battle` to `docs/README.md`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `3. Backlog` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06037414965986394 - nodes in this community are weakly interconnected._