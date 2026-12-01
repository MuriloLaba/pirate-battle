# Graph Report - Jungle Gaming  (2026-12-01)

## Corpus Check
- 310 files · ~278,618 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .css 6, (none) 4, .xml 2)

## Summary
- 1470 nodes · 4220 edges · 84 communities (76 shown, 8 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `71568017`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Desafio React & Pixi JS — Pirate Battle
- docs/README.md
- 3. Backlog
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
- player-options.ts
- compilerOptions
- match-stage.spec.ts
- vercel.json
- tsconfig.json
- ship-art.test.ts
- CaptainsLogScreen.tsx
- devDependencies
- effect.test.ts
- options-store.ts
- match-session.ts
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
- testing/test-bridge.ts
- CREDITS.md
- Challenge source
- FrameClock
- EffectPlayer
- effect-looks.ts
- match-session.ts
- main.tsx
- pixi.js
- GameButton
- MatchHud.tsx
- gameplay-config.ts
- GameHost
- projectile-system.ts
- world.ts
- Architecture
- Working guide for agents and contributors
- start-mock-server.ts
- MatchConfig
- shooter-behaviour.ts
- enemy.test.ts
- vec2.ts
- use-options-form.ts
- random-source.ts
- use-game-host.ts
- match-events.ts
- ticker-frame-clock.ts
- react
- use-match-session.ts
- StoredRecord
- SoundPlayer
- sound-cues.ts
- heading.ts
- TouchControls.tsx
- Vec2
- sync-assets.mjs
- MatchEndPanel.tsx
- MatchStatus
- HealthBarView
- SnapshotStore
- FixedStepLoop

## God Nodes (most connected - your core abstractions)
1. `vitest` - 48 edges
2. `Vec2` - 39 edges
3. `World` - 37 edges
4. `react` - 36 edges
5. `queryEntities()` - 27 edges
6. `Entity` - 26 edges
7. `MatchConfig` - 24 edges
8. `MatchSession` - 22 edges
9. `System` - 22 edges
10. `createWorld()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `7. Local persistence _(partly implemented)_` --references--> `KeyValueStorage`  [INFERRED]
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

## Communities (84 total, 8 thin omitted)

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
Cohesion: 0.12
Nodes (23): spriteBundles, SpriteGroup, aliasOf(), fileNamesOf(), listAlias(), pickSpriteSource(), ResolvedSprite, resolveSpriteBundle() (+15 more)

### Community 5 - "gameplay-config.ts"
Cohesion: 0.10
Nodes (25): arenaDecorations, Decoration, mossyRock, plant, rock, arenaMap, terrainIds, TerrainTiles (+17 more)

### Community 6 - "keyboard-device.ts"
Cohesion: 0.08
Nodes (31): attachKeyboard(), ActionState, createActionState(), ActionSink, KeyboardInputOptions, actionLabels, commandLabels, keyLabels (+23 more)

### Community 7 - "event-effects.ts"
Cohesion: 0.17
Nodes (14): debrisEffect(), Effect, effectAge(), EffectPlacement, EffectKit, EffectTextures, at(), EventEffect (+6 more)

### Community 8 - "entity-view.ts"
Cohesion: 0.15
Nodes (11): shipViewFactory, StageLayers, EntityView, EntityViewFactory, entityViewFactories, ViewContext, ViewFrame, createViewSync() (+3 more)

### Community 9 - "health.test.ts"
Cohesion: 0.14
Nodes (27): getIslandGrid(), islandCollisionSystem, createSpatialHash(), setTrigger(), contactDamageSystem, hitsSystem, weaponsSystem, playerControlSystem (+19 more)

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
Cohesion: 0.19
Nodes (14): context, createCuePlayer(), cuesForEvent(), EventSound, EventSoundContext, eventSounds, expirySounds, attachMatchAudio() (+6 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (28): name, runs-on, steps, concurrency, cancel-in-progress, group, name, needs (+20 more)

### Community 15 - "MatchScreen.tsx"
Cohesion: 0.17
Nodes (10): StageConfig, stageConfig, MatchEndPanel(), MatchScreen(), MatchScreenProps, useMatchStatus(), portraitQuery, usePortraitPause() (+2 more)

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
Cohesion: 0.23
Nodes (13): playerOptionLimits, checkField(), NumericLimit, OptionError, OptionErrorCode, toFixedUnits(), validatePlayerOptions(), describeLimit() (+5 more)

### Community 22 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, composite, lib, tsBuildInfoFile, types, extends, include, ./tsconfig.base.json

### Community 23 - "match-stage.spec.ts"
Cohesion: 0.11
Nodes (24): ConsoleGuardOptions, test, ARENA, played(), stepCount(), expectNoAxeViolations(), fightBack(), wrapAngle() (+16 more)

### Community 24 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

### Community 26 - "ship-art.test.ts"
Cohesion: 0.17
Nodes (20): shipSprites, enemyHealthBar, HealthBarFill, HealthBarLook, playerHealthBar, enemyShipLooks, playerShipLook, ShipLook (+12 more)

### Community 27 - "CaptainsLogScreen.tsx"
Cohesion: 0.14
Nodes (15): CaptainsLogTab, Navigate, ScreenId, ScreenRoute, MatchScreen, RouteOf, ScreenRenderer, screens (+7 more)

### Community 28 - "devDependencies"
Cohesion: 0.08
Nodes (32): description, devDependencies, @axe-core/playwright@^4.14.1, eslint@^10.16.0, eslint-import-resolver-typescript@^4.4.5, @playwright/test@^1.65.1, prettier@^3.10.1, @types/node@^24.19.4 (+24 more)

### Community 29 - "effect.test.ts"
Cohesion: 0.17
Nodes (15): pixi.js, createMatchEventHub(), EffectLooks, effectLooks, createEffectPlayer(), frameTextures, place, pool() (+7 more)

### Community 30 - "options-store.ts"
Cohesion: 0.20
Nodes (12): SoundSettings, SoundSettingsStore, createOptionsStore(), OptionsStore, OptionsStoreOptions, playerOptionsSchema, OptionsValidation, PlayerOptionLimits (+4 more)

### Community 31 - "match-session.ts"
Cohesion: 0.09
Nodes (40): createFixedStepLoop(), FixedStepLoopOptions, standardRuleset, createMatchSession(), playSeconds(), positions(), randomSpawner, createMatchStatusStore() (+32 more)

### Community 33 - "Requirements traceability matrix"
Cohesion: 0.18
Nodes (11): AR: PixiJS and architecture (§4), DA: Ranking and history (§5), DL: Delivery (§10, §11), GP: Gameplay (§2), MS: MSW (§6), PF: Performance (§9), Requirements traceability matrix, SC: Screens and options (§3) (+3 more)

### Community 34 - "default-gameplay-config.ts"
Cohesion: 0.36
Nodes (6): enemyTypes, spawnTable, chaserShip, playerShip, shooterShip, SpawnConfig

### Community 35 - "Pirate Battle"
Cohesion: 0.20
Nodes (10): Assets and credits, Commands, Controls, Environment variables, Gameplay configuration, Network scenarios _(pending, P6.3)_, Pirate Battle, Setup (+2 more)

### Community 36 - "storage.test.ts"
Cohesion: 0.15
Nodes (13): Decisions, zod@^4.6.7, zod, createSoundSettings(), createStoredSoundSettings(), soundSettingsSchema, KeyValueStorage, createMemoryKeyValueStorage() (+5 more)

### Community 37 - "game-host.ts"
Cohesion: 0.26
Nodes (12): createGameHost(), createLayers(), GameHostOptions, StageLayer, stageLayers, computeViewportFit(), renderResolution(), Size (+4 more)

### Community 38 - "game-services.ts"
Cohesion: 0.23
Nodes (11): 10. Test instrumentation, AppProviders(), AppProvidersProps, AttachKeyboard, MatchInstrumentation, AttachPageFocus, GameServices, GameServicesContext (+3 more)

### Community 39 - "use-match-session.ts"
Cohesion: 0.29
Nodes (6): commandHandlers, useMatchKeyboard(), MissingGameServicesError, useGameServices(), uiCues, UiSound

### Community 40 - "Code standards: reuse, permanence and scale"
Cohesion: 0.25
Nodes (8): 1. Principles, 2. Where each thing lives, 3. Reuse, 4. Extension points (follow the pattern), 5. Scaling to new mechanics, 6. Size, cohesion and clarity, 7. PR checklist (reuse and permanence), Code standards: reuse, permanence and scale

### Community 41 - "Asset catalog"
Cohesion: 0.29
Nodes (7): 1. Folder map, 2. Ships: colour × damage stage, 3. Tile sheet, 4. Effects and ship parts, 5. UI atlas frames, 6. Sounds, Asset catalog

### Community 42 - "create-game-services.ts"
Cohesion: 0.21
Nodes (12): attachPageFocus(), browserStorage(), createGameServices(), createSeed(), createSoundPlayer(), soundsOfCues(), FocusLoss, optionsFromConfig() (+4 more)

### Community 43 - "testing/test-bridge.ts"
Cohesion: 0.20
Nodes (13): deepFreeze(), EntityKind, EntityProbe, kindOf(), probeMatch(), shipTypeOf(), createRecordingSoundPlayer(), createTestBridge() (+5 more)

### Community 44 - "CREDITS.md"
Cohesion: 0.67
Nodes (3): Credits and licences, Derived assets, Game assets

### Community 45 - "Challenge source"
Cohesion: 0.67
Nodes (3): Challenge source, Rules, What was imported

### Community 46 - "FrameClock"
Cohesion: 0.26
Nodes (4): FrameCallback, FrameClock, noMatchInstrumentation, ManualFrameClock

### Community 48 - "effect-looks.ts"
Cohesion: 0.14
Nodes (20): explosionSprites, fireSprites, shipOverlaySprites, shipPartSprites, SpriteBundle, SpriteGroupBase, SpriteList, SpriteSeries (+12 more)

### Community 49 - "match-session.ts"
Cohesion: 0.25
Nodes (4): MatchSession, PauseControllerOptions, PauseReason, MatchPauseDialogProps

### Community 50 - "main.tsx"
Cohesion: 0.27
Nodes (7): App(), bootstrap(), MissingRootElementError, startMockServer(), createQueryClient(), ScreenRouter(), UiTheme()

### Community 51 - "pixi.js"
Cohesion: 0.17
Nodes (11): dependencies, axios@^1.21.1, pixi.js@^8.23.0, react@^19.3.1, react-dom@^19.3.1, @tanstack/react-query@^5.108.4, axios, react-dom (+3 more)

### Community 52 - "GameButton"
Cohesion: 0.22
Nodes (12): SoundToggle(), useSoundSettings(), LeaveButton(), MatchLoadingOverlay(), MatchLoadingOverlayProps, MatchPauseDialog(), reasonText, useKeyCommand() (+4 more)

### Community 53 - "MatchHud.tsx"
Cohesion: 0.19
Nodes (15): NineSlice, UiArt, uiArt, UiFrame, fillClip(), healthFill(), MatchHud(), Term() (+7 more)

### Community 54 - "gameplay-config.ts"
Cohesion: 0.12
Nodes (26): Armament, createArmament(), WeaponMount, Ram, MatchRulesConfig, PlayerConfig, ShipStats, SimulationConfig (+18 more)

### Community 55 - "GameHost"
Cohesion: 0.17
Nodes (7): 3. React and PixiJS integration _(partly implemented)_, 6. Resource management _(implemented)_, P1 Engine core (2 days), 2. Flow of a task, GameHost, Cleanup, Disposer

### Community 56 - "projectile-system.ts"
Cohesion: 0.06
Nodes (53): arenaRect(), Cell, cellAt(), cellRect(), isInsideArena(), arenaProblems(), sand, createIslandGrid() (+45 more)

### Community 57 - "world.ts"
Cohesion: 0.23
Nodes (7): MatchStatusStore, matchLengthInSteps(), remainingSeconds(), MatchPhase, createMatchState(), MatchState, World

### Community 58 - "Architecture"
Cohesion: 0.22
Nodes (9): 11. Balancing decisions and limitations, 1. Big picture, 2. Source layout, 4. Simulation loop _(implemented)_, 5. Collisions _(implemented)_, 7. Local persistence _(partly implemented)_, 8. Ranking and history integration _(planned)_, 9. MSW and network scenarios _(planned)_ (+1 more)

### Community 59 - "Working guide for agents and contributors"
Cohesion: 0.25
Nodes (8): 0. Branches and delivery (read first), 1. Before starting a task, 3. Checks before saying a task is done, 4. Conflict zones, 5. Parallel work, 6. Handoff when finishing, 7. Writing documentation, Working guide for agents and contributors

### Community 60 - "start-mock-server.ts"
Cohesion: 0.47
Nodes (4): msw@^3.0.8, msw, handlers, StartMockServerOptions

### Community 61 - "MatchConfig"
Cohesion: 0.22
Nodes (10): MatchRuleset, MatchSessionOptions, SimulationRunnerOptions, MatchConfig, PlayerIntents, DomainEvent, Pipeline, UseMatchSessionOptions (+2 more)

### Community 62 - "shooter-behaviour.ts"
Cohesion: 0.15
Nodes (17): EnemyTypeConfig, BehaviourConfig, BehaviourKind, ChaserBehaviourConfig, ShooterBehaviourConfig, BehaviourContext, BehaviourModule, BehaviourOf (+9 more)

### Community 63 - "enemy.test.ts"
Cohesion: 0.19
Nodes (24): enemyTypeIds, defaultGameplayConfig, cellCentre(), matchWorld(), pipeline, shotsBySlot(), createMatchConfig(), fight() (+16 more)

### Community 64 - "vec2.ts"
Cohesion: 0.17
Nodes (15): SpatialHash, clampAxis(), clampCircleInside(), closestPointOnSegment(), Rect, segmentCircleEntry(), add(), clampLength() (+7 more)

### Community 65 - "use-options-form.ts"
Cohesion: 0.27
Nodes (7): PlayerOptionField, fields(), FieldTexts, OptionsForm, parse(), SaveState, useOptionsForm()

### Community 66 - "random-source.ts"
Cohesion: 0.47
Nodes (5): nextEnemyType(), pickWeighted(), randomInt(), randomRange(), RandomSource

### Community 67 - "use-game-host.ts"
Cohesion: 0.31
Nodes (4): GameHostState, useGameHost(), acquireAsyncResource(), AsyncResourceHandle

### Community 68 - "match-events.ts"
Cohesion: 0.16
Nodes (8): MatchEventHub, MatchEvents, DomainEventsByType, createEventBus(), EventBus, EventHandler, TestEvents, Unsubscribe

### Community 69 - "ticker-frame-clock.ts"
Cohesion: 0.38
Nodes (3): vitest, createTickerFrameClock(), TickerLike

### Community 70 - "react"
Cohesion: 0.22
Nodes (14): react, useFocusOnOpen(), focusableIn(), focusableSelector, useFocusTrap(), CaptainsLogScreen(), ControlsHelp(), MainMenuScreen() (+6 more)

### Community 71 - "use-match-session.ts"
Cohesion: 0.31
Nodes (5): createPauseController(), PauseController, drawOnDemand(), useMatchSession(), createDisposer()

### Community 73 - "SoundPlayer"
Cohesion: 0.16
Nodes (10): CuePlayer, SoundLoop, SoundPlayer, SoundCueId, SoundId, SoundId, UNLOCK_EVENTS, WebAudioSoundPlayerOptions (+2 more)

### Community 74 - "sound-cues.ts"
Cohesion: 0.18
Nodes (12): ServedAssetsConfig, servedAssetsConfig, ambienceLoop, menuCues, SoundCue, soundCues, soundExtension, soundFiles (+4 more)

### Community 75 - "heading.ts"
Cohesion: 0.33
Nodes (12): projectileLaunches(), run(), stepShipKinematics(), angleDelta(), degreesToRadians(), headingRight(), headingToVector(), turnToward() (+4 more)

### Community 76 - "TouchControls.tsx"
Cohesion: 0.20
Nodes (11): TouchButton, TouchCluster, touchLayout, TouchSlot, UiIcon, TouchButton(), TouchControls(), HoldPointer (+3 more)

### Community 77 - "Vec2"
Cohesion: 0.29
Nodes (10): ProjectileLaunch, ProjectileConfig, KinematicState, ProjectileExpiry, Projectile, ShipContact, SpawnProjectileOptions, DomainEventMap (+2 more)

### Community 78 - "sync-assets.mjs"
Cohesion: 0.20
Nodes (6): config, configPath, missing, repoRoot, sourceDir, targetDir

### Community 79 - "MatchEndPanel.tsx"
Cohesion: 0.33
Nodes (6): EndReason, MatchEndedEvent, formatClock(), MatchEndPanelProps, endReasonText, endTitle

### Community 80 - "MatchStatus"
Cohesion: 0.39
Nodes (5): MatchStatus, announcementFor(), isPlayed(), MatchAnnouncer(), MatchHudProps

## Knowledge Gaps
- **3 isolated node(s):** `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 410 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `ticker-frame-clock.ts` to `resolve-sprite-bundle.ts`, `gameplay-config.ts`, `keyboard-device.ts`, `entity-view.ts`, `health.test.ts`, `audio.test.ts`, `player-options.ts`, `ship-art.test.ts`, `devDependencies`, `effect.test.ts`, `options-store.ts`, `match-session.ts`, `storage.test.ts`, `game-host.ts`, `create-game-services.ts`, `testing/test-bridge.ts`, `FrameClock`, `pixi.js`, `MatchHud.tsx`, `projectile-system.ts`, `enemy.test.ts`, `random-source.ts`, `use-game-host.ts`, `match-events.ts`, `use-match-session.ts`, `sound-cues.ts`, `heading.ts`, `MatchEndPanel.tsx`, `MatchStatus`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `World` (e.g. with `1. Big picture` and `Decisions`) actually correct?**
  _`World` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `./tsconfig.base.json`, `./tsconfig.base.json`, `./tsconfig.base.json` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Desafio React & Pixi JS — Pirate Battle` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `Decisions` connect `storage.test.ts` to `docs/README.md`, `game-services.ts`, `SoundPlayer`, `world.ts`, `CaptainsLogScreen.tsx`, `MatchConfig`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `3. Backlog` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `use-options-form.ts`, `use-game-host.ts`, `game-services.ts`, `use-match-session.ts`, `use-match-session.ts`, `TouchControls.tsx`, `MatchScreen.tsx`, `MatchStatus`, `main.tsx`, `pixi.js`, `GameButton`, `MatchHud.tsx`, `player-options.ts`, `CaptainsLogScreen.tsx`, `devDependencies`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._