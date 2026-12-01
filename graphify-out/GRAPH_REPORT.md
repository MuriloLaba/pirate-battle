# Graph Report - Jungle Gaming  (2026-12-01)

## Corpus Check
- 294 files · ~274,941 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .css 6, (none) 4, .xml 2)

## Summary
- 1416 nodes · 4042 edges · 73 communities (66 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f85c5cf9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Desafio React & Pixi JS — Pirate Battle
- docs/README.md
- 3. Backlog
- Game design document
- sprite-loader.ts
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
- player-options.ts
- compilerOptions
- match-stage.spec.ts
- vercel.json
- tsconfig.json
- ship-art.test.ts
- MainMenuScreen.tsx
- devDependencies
- effect.test.ts
- options-store.ts
- projectile.test.ts
- SimulationRunner
- Requirements traceability matrix
- default-gameplay-config.ts
- Pirate Battle
- storage.test.ts
- game-host.ts
- game-services.ts
- use-match-session.ts
- Code standards: reuse, permanence and scale
- Asset catalog
- create-game-services.ts
- vitest
- CREDITS.md
- Challenge source
- FrameClock
- EffectPlayer
- effect-looks.ts
- match-session.ts
- main.tsx
- pixi.js
- react
- resolve-sprite-bundle.ts
- vec2.ts
- GameHost
- projectile-system.ts
- world.ts
- Architecture
- Working guide for agents and contributors
- start-mock-server.ts
- simulation-runner.ts
- validate-gameplay-config.ts
- enemy.test.ts
- config-lookup.ts
- use-options-form.ts
- random-source.ts
- use-game-host.ts
- match-events.ts
- ticker-frame-clock.ts
- 2. Gameplay
- disposer.ts
- StoredRecord

## God Nodes (most connected - your core abstractions)
1. `vitest` - 47 edges
2. `Vec2` - 39 edges
3. `World` - 36 edges
4. `react` - 30 edges
5. `queryEntities()` - 27 edges
6. `Entity` - 25 edges
7. `MatchConfig` - 24 edges
8. `MatchSession` - 22 edges
9. `System` - 22 edges
10. `createWorld()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `7. Local persistence _(partly implemented)_` --references--> `KeyValueStorage`  [INFERRED]
  ARCHITECTURE.md → src/application/ports/key-value-storage.ts
- `4. Simulation loop _(implemented)_` --references--> `AttachPageFocus`  [INFERRED]
  ARCHITECTURE.md → src/application/ports/page-focus.ts
- `2. Flow of a task` --references--> `Disposer`  [INFERRED]
  docs/process/AGENTS.md → src/shared/lifecycle/disposer.ts
- `4. Extension points (follow the pattern)` --references--> `Entity`  [INFERRED]
  docs/process/CODE_STANDARDS.md → src/domain/world/entity.ts
- `1. Big picture` --references--> `World`  [INFERRED]
  ARCHITECTURE.md → src/domain/world/world.ts

## Import Cycles
- None detected.

## Communities (73 total, 7 thin omitted)

### Community 0 - "Desafio React & Pixi JS — Pirate Battle"
Cohesion: 0.17
Nodes (12): 10. Critérios de avaliação, 11. Entrega, 1. Stack obrigatória, 3. Telas e configurações, 4. PixiJS e arquitetura, 5. Ranking e histórico de partidas, 6. Mocking com MSW, 7. Interface, assets e acessibilidade (+4 more)

### Community 2 - "3. Backlog"
Cohesion: 0.14
Nodes (14): 1. Estimate, 2. In progress, 3. Backlog, 4. Open questions for the project owner, 5. Known debt, P0 Foundation (1 day), P2 Gameplay rules (3 days), P3 Rendering and feedback (1.5 days) (+6 more)

### Community 3 - "Game design document"
Cohesion: 0.15
Nodes (13): 10. Damage stages and feedback, 11. Screens, 12. Balancing notes, 1. Pitch, 2. Units, 3. Arena, 4. Controls, 5. Player ship (+5 more)

### Community 4 - "sprite-loader.ts"
Cohesion: 0.07
Nodes (33): config, configPath, missing, repoRoot, sourceDir, targetDir, ServedAssetsConfig, servedAssetsConfig (+25 more)

### Community 5 - "gameplay-config.ts"
Cohesion: 0.09
Nodes (30): arenaDecorations, Decoration, mossyRock, plant, rock, arenaMap, terrainIds, TerrainTiles (+22 more)

### Community 6 - "keyboard-device.ts"
Cohesion: 0.09
Nodes (29): ActionState, createActionState(), ActionSink, KeyboardInputOptions, actionLabels, commandLabels, keyLabels, keyBindings (+21 more)

### Community 7 - "event-effects.ts"
Cohesion: 0.16
Nodes (15): ProjectileExpiry, debrisEffect(), Effect, effectAge(), EffectPlacement, EffectKit, EffectTextures, at() (+7 more)

### Community 8 - "entity-view.ts"
Cohesion: 0.14
Nodes (11): projectileViewFactory, shipViewFactory, StageLayers, EntityView, EntityViewFactory, entityViewFactories, ViewContext, ViewFrame (+3 more)

### Community 9 - "health.test.ts"
Cohesion: 0.14
Nodes (24): enemyTypeIds, islandCollisionSystem, setTrigger(), contactDamageSystem, hitsSystem, weaponsSystem, triggerOf, BehaviourContext (+16 more)

### Community 10 - "CLAUDE.md"
Cohesion: 0.40
Nodes (4): Branches and code standards, graphify, Planning docs, Project

### Community 11 - ".prettierrc.json"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

### Community 12 - "eslint.config.js"
Cohesion: 0.11
Nodes (18): LAYER_IMPORTS, LAYERS, PURE_LAYER_GLOBALS, PURE_LAYER_PROPERTIES, eslint-config-prettier@^10.1.9, @eslint/js@^10.0.1, eslint-plugin-boundaries@^7.4.5, eslint-plugin-react-hooks@^7.1.1 (+10 more)

### Community 13 - "audio.test.ts"
Cohesion: 0.11
Nodes (25): context, createCuePlayer(), CuePlayer, soundsOfCues(), cuesForEvent(), EventSound, EventSoundContext, eventSounds (+17 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (28): name, runs-on, steps, concurrency, cancel-in-progress, group, name, needs (+20 more)

### Community 15 - "MatchScreen.tsx"
Cohesion: 0.12
Nodes (16): standardRuleset, StageConfig, stageConfig, formatClock(), endTitle, MatchEndPanel(), MatchHud(), MatchLoadingOverlay() (+8 more)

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

### Community 21 - "player-options.ts"
Cohesion: 0.19
Nodes (13): playerOptionLimits, checkField(), NumericLimit, OptionError, OptionErrorCode, PlayerOptionField, toFixedUnits(), describeLimit() (+5 more)

### Community 22 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, composite, lib, tsBuildInfoFile, types, extends, include, ./tsconfig.base.json

### Community 23 - "match-stage.spec.ts"
Cohesion: 0.07
Nodes (40): ConsoleGuardOptions, test, ARENA, played(), stepCount(), fightBack(), wrapAngle(), advance() (+32 more)

### Community 24 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

### Community 26 - "ship-art.test.ts"
Cohesion: 0.17
Nodes (20): shipSprites, enemyHealthBar, HealthBarFill, HealthBarLook, playerHealthBar, enemyShipLooks, playerShipLook, ShipLook (+12 more)

### Community 27 - "MainMenuScreen.tsx"
Cohesion: 0.15
Nodes (20): SoundToggle(), useFocusOnOpen(), CaptainsLogTab, Navigate, ScreenId, MatchScreen, RouteOf, ScreenRenderer (+12 more)

### Community 28 - "devDependencies"
Cohesion: 0.08
Nodes (30): description, devDependencies, eslint@^10.16.0, eslint-import-resolver-typescript@^4.4.5, @playwright/test@^1.65.1, prettier@^3.10.1, @types/node@^24.19.4, @types/react@^19.3.3 (+22 more)

### Community 29 - "effect.test.ts"
Cohesion: 0.24
Nodes (13): pixi.js, effectLooks, createEffectPlayer(), frameTextures, place, pool(), run(), textures (+5 more)

### Community 30 - "options-store.ts"
Cohesion: 0.17
Nodes (10): createSoundSettings(), createOptionsStore(), OptionsStoreOptions, playerOptionsSchema, OptionsValidation, PlayerOptionLimits, PlayerOptions, createSnapshotStore() (+2 more)

### Community 31 - "projectile.test.ts"
Cohesion: 0.15
Nodes (15): GameplayConfig, ball, config, eventsOf(), fire(), setUp(), ship(), spawnProjectile() (+7 more)

### Community 33 - "Requirements traceability matrix"
Cohesion: 0.18
Nodes (11): AR: PixiJS and architecture (§4), DA: Ranking and history (§5), DL: Delivery (§10, §11), GP: Gameplay (§2), MS: MSW (§6), PF: Performance (§9), Requirements traceability matrix, SC: Screens and options (§3) (+3 more)

### Community 34 - "default-gameplay-config.ts"
Cohesion: 0.20
Nodes (12): enemyTypes, spawnTable, chaserShip, playerShip, shooterShip, broadside, weaponIds, weapons (+4 more)

### Community 35 - "Pirate Battle"
Cohesion: 0.20
Nodes (10): Assets and credits, Commands, Controls, Environment variables, Gameplay configuration, Network scenarios _(pending, P6.3)_, Pirate Battle, Setup (+2 more)

### Community 36 - "storage.test.ts"
Cohesion: 0.20
Nodes (9): zod, soundSettingsSchema, KeyValueStorage, createMemoryKeyValueStorage(), storageKeys, schema, createStoredRecord(), parseJson() (+1 more)

### Community 37 - "game-host.ts"
Cohesion: 0.26
Nodes (12): createGameHost(), createLayers(), GameHostOptions, StageLayer, stageLayers, computeViewportFit(), renderResolution(), Size (+4 more)

### Community 38 - "game-services.ts"
Cohesion: 0.16
Nodes (15): 10. Test instrumentation, AppProvidersProps, SoundSettings, SoundSettingsStore, OptionsStore, AttachKeyboard, MatchInstrumentation, AttachPageFocus (+7 more)

### Community 39 - "use-match-session.ts"
Cohesion: 0.18
Nodes (9): PauseController, useSoundSettings(), commandHandlers, useMatchKeyboard(), MatchRun, MissingGameServicesError, useGameServices(), uiCues (+1 more)

### Community 40 - "Code standards: reuse, permanence and scale"
Cohesion: 0.25
Nodes (8): 1. Principles, 2. Where each thing lives, 3. Reuse, 4. Extension points (follow the pattern), 5. Scaling to new mechanics, 6. Size, cohesion and clarity, 7. PR checklist (reuse and permanence), Code standards: reuse, permanence and scale

### Community 41 - "Asset catalog"
Cohesion: 0.29
Nodes (7): 1. Folder map, 2. Ships: colour × damage stage, 3. Tile sheet, 4. Effects and ship parts, 5. UI atlas frames, 6. Sounds, Asset catalog

### Community 42 - "create-game-services.ts"
Cohesion: 0.14
Nodes (18): attachKeyboard(), attachPageFocus(), browserStorage(), createGameServices(), createSeed(), createSoundPlayer(), createStoredSoundSettings(), FocusLoss (+10 more)

### Community 43 - "vitest"
Cohesion: 0.24
Nodes (13): vitest, createMatchSession(), playSeconds(), positions(), randomSpawner, createPauseController(), setUp(), defaultGameplayConfig (+5 more)

### Community 44 - "CREDITS.md"
Cohesion: 0.67
Nodes (3): Credits and licences, Derived assets, Game assets

### Community 45 - "Challenge source"
Cohesion: 0.67
Nodes (3): Challenge source, Rules, What was imported

### Community 46 - "FrameClock"
Cohesion: 0.24
Nodes (5): FrameCallback, FrameClock, noMatchInstrumentation, drawOnDemand(), ManualFrameClock

### Community 48 - "effect-looks.ts"
Cohesion: 0.14
Nodes (20): explosionSprites, fireSprites, shipOverlaySprites, shipPartSprites, SpriteBundle, SpriteGroupBase, SpriteList, SpriteSeries (+12 more)

### Community 49 - "match-session.ts"
Cohesion: 0.23
Nodes (6): MatchSession, createMatchStatusStore(), MatchStatusStore, readMatchStatus(), PauseControllerOptions, PauseReason

### Community 50 - "main.tsx"
Cohesion: 0.25
Nodes (8): App(), AppProviders(), bootstrap(), MissingRootElementError, startMockServer(), createQueryClient(), ScreenRouter(), UiTheme()

### Community 51 - "pixi.js"
Cohesion: 0.15
Nodes (12): dependencies, axios@^1.21.1, pixi.js@^8.23.0, react@^19.3.1, react-dom@^19.3.1, @tanstack/react-query@^5.108.4, zod@^4.6.7, axios (+4 more)

### Community 52 - "react"
Cohesion: 0.43
Nodes (5): react, MatchPauseDialog(), MatchPauseDialogProps, reasonText, useKeyCommand()

### Community 53 - "resolve-sprite-bundle.ts"
Cohesion: 0.30
Nodes (10): SpriteGroup, aliasOf(), fileNamesOf(), listAlias(), ResolvedSprite, resolveSpriteBundle(), seriesAlias(), seriesFileName() (+2 more)

### Community 54 - "vec2.ts"
Cohesion: 0.05
Nodes (69): Armament, createArmament(), WeaponMount, ProjectileLaunch, projectileLaunches(), Ram, EnemyTypeConfig, ProjectileConfig (+61 more)

### Community 55 - "GameHost"
Cohesion: 0.27
Nodes (5): Decisions, MatchRuleset, GameHost, ScreenRoute, UseMatchSessionOptions

### Community 56 - "projectile-system.ts"
Cohesion: 0.09
Nodes (35): arenaRect(), Cell, cellAt(), cellRect(), isInsideArena(), arenaProblems(), sand, createIslandGrid() (+27 more)

### Community 57 - "world.ts"
Cohesion: 0.15
Nodes (9): MatchConfig, matchLengthInSteps(), remainingSeconds(), createMatchState(), MatchState, World, FeedbackClock, SimulateOptions (+1 more)

### Community 58 - "Architecture"
Cohesion: 0.14
Nodes (13): 11. Balancing decisions and limitations, 1. Big picture, 2. Source layout, 3. React and PixiJS integration _(partly implemented)_, 4. Simulation loop _(implemented)_, 5. Collisions _(implemented)_, 6. Resource management _(implemented)_, 7. Local persistence _(partly implemented)_ (+5 more)

### Community 59 - "Working guide for agents and contributors"
Cohesion: 0.22
Nodes (9): 0. Branches and delivery (read first), 1. Before starting a task, 2. Flow of a task, 3. Checks before saying a task is done, 4. Conflict zones, 5. Parallel work, 6. Handoff when finishing, 7. Writing documentation (+1 more)

### Community 60 - "start-mock-server.ts"
Cohesion: 0.47
Nodes (4): msw@^3.0.8, msw, handlers, StartMockServerOptions

### Community 61 - "simulation-runner.ts"
Cohesion: 0.19
Nodes (13): createFixedStepLoop(), FixedStepLoop, FixedStepLoopOptions, MatchSessionOptions, createSimulationRunner(), SimulationRunnerOptions, countingLoop(), setup() (+5 more)

### Community 62 - "validate-gameplay-config.ts"
Cohesion: 0.38
Nodes (11): PlayerLoadout, checkArena(), checkPlayerSpawn(), checkProjectile(), checkShip(), checkWeapon(), ConfigProblem, nonNegative() (+3 more)

### Community 63 - "enemy.test.ts"
Cohesion: 0.16
Nodes (30): cellCentre(), matchWorld(), createMatchConfig(), fight(), ring, ENEMY_WEAPON_SLOT, spawnEnemy(), arena() (+22 more)

### Community 64 - "config-lookup.ts"
Cohesion: 0.26
Nodes (8): getEnemyType(), getWeapon(), lookup(), UnknownConfigEntryError, errorCodes(), limits, validatePlayerOptions(), killPoints()

### Community 65 - "use-options-form.ts"
Cohesion: 0.43
Nodes (6): stepOption(), fields(), FieldTexts, parse(), SaveState, useOptionsForm()

### Community 66 - "random-source.ts"
Cohesion: 0.25
Nodes (10): atRest, context(), playerShip(), stats, createMulberry32(), pickWeighted(), randomInt(), randomRange() (+2 more)

### Community 67 - "use-game-host.ts"
Cohesion: 0.31
Nodes (4): GameHostState, useGameHost(), acquireAsyncResource(), AsyncResourceHandle

### Community 68 - "match-events.ts"
Cohesion: 0.15
Nodes (9): createMatchEventHub(), MatchEventHub, MatchEvents, DomainEventsByType, createEventBus(), EventBus, EventHandler, TestEvents (+1 more)

### Community 70 - "2. Gameplay"
Cohesion: 0.33
Nodes (6): 2. Gameplay, Animações e feedback, Arena, colisões e combate, Inimigos, Jogador, Regras da partida

## Knowledge Gaps
- **3 isolated node(s):** `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 397 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `sprite-loader.ts`, `gameplay-config.ts`, `keyboard-device.ts`, `entity-view.ts`, `health.test.ts`, `audio.test.ts`, `MatchScreen.tsx`, `player-options.ts`, `ship-art.test.ts`, `devDependencies`, `effect.test.ts`, `options-store.ts`, `projectile.test.ts`, `default-gameplay-config.ts`, `storage.test.ts`, `game-host.ts`, `create-game-services.ts`, `FrameClock`, `pixi.js`, `vec2.ts`, `projectile-system.ts`, `world.ts`, `simulation-runner.ts`, `enemy.test.ts`, `config-lookup.ts`, `random-source.ts`, `use-game-host.ts`, `match-events.ts`, `ticker-frame-clock.ts`, `disposer.ts`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `World` (e.g. with `1. Big picture` and `Decisions`) actually correct?**
  _`World` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `3. Backlog` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `Decisions` connect `GameHost` to `docs/README.md`, `storage.test.ts`, `game-services.ts`, `world.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `sprite-loader.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07183673469387755 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `use-options-form.ts`, `use-game-host.ts`, `sprite-loader.ts`, `game-services.ts`, `use-match-session.ts`, `MatchScreen.tsx`, `main.tsx`, `pixi.js`, `player-options.ts`, `MainMenuScreen.tsx`, `devDependencies`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._