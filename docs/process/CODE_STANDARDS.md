# Code standards: reuse, permanence and scale

Mandatory rules for every line of code in Pirate Battle. The game will grow with many ideas and mechanics that do not exist yet, so every piece must be built to last, to be reused, and to accept improvements and new properties without a rewrite. This document applies to people and agents alike; a PR review checks these points (see the checklist at the end). The layer structure is in [ARCHITECTURE.md](../../ARCHITECTURE.md); the workflow is in [AGENTS.md](AGENTS.md).

## 1. Principles

1. **Built to stay.** No throwaway code, no "just for now" shortcut, no copy to clean up later. If something must be temporary, say so in a comment with the reason and log the debt in [ROADMAP.md](../planning/ROADMAP.md) (section "Known debt").
2. **Reuse before creating.** Before writing, search for what already exists: `graphify query "<what I need>"`. If something similar exists, extend or generalise it instead of duplicating.
3. **Open for extension, closed for rewrite.** A new idea (enemy, weapon, projectile, effect, power-up, rule, screen, network scenario) enters through data or an extension point, without touching core logic. If a new idea requires reopening the core, the design is wrong: fix the design first.
4. **Data before code.** Content and numbers (stats, speeds, cooldowns, ranges, spawn tables, key bindings, asset paths, sound cues) live in data and config; code implements generic rules that read that data.
5. **One responsibility per piece.** One file, one idea. A class or function that does too much is split before it grows further.
6. **Very strong organisation.** Everything lives in a folder with a clear owner; nobody has to guess where something is or where something new belongs.

## 2. Where each thing lives

Each system (movement, collision, combat, enemy, spawn, match...) appears with **the same folder name** in every layer that uses it. Looking for "spawn" finds `domain/spawn`, `content/enemies/spawn-table.ts`, and `presentation/pixi/...` only if spawn has a visual.

| Layer                             | May contain                                                                                                                                                                | May not contain                                               |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `src/shared/`                     | Math, seeded random, branded IDs, typed event bus, generic result types                                                                                                    | Game rules, Pixi, DOM, React                                  |
| `src/content/<system>/`           | Typed data only: default config, ship classes, weapons, enemy types, spawn table, arena map, key bindings, asset manifest, sound cues                                      | Logic beyond `satisfies` checks                               |
| `src/domain/<system>/`            | Rules and types: entities, components, systems as deterministic in-place steps over the world, rules inside them as pure functions (D27). Time and randomness are injected | Pixi, DOM, React, storage, network, `Date.now`, `Math.random` |
| `src/application/<system>/`       | Use cases and orchestration: match session, fixed-step loop, pause controller, HUD store, record outbox, options service; ports (interfaces) for the outside               | Pixi, DOM, React, duplicated domain rules                     |
| `src/infrastructure/<system>/`    | Adapters behind ports: Axios client and API modules, localStorage, keyboard and touch devices, visibility watcher, audio player, clocks                                    | Game rules                                                    |
| `src/presentation/pixi/<system>/` | Pixi stage, asset loading, views for arena, ships, projectiles, effects, overhead bars, view sync                                                                          | Game rules, owning game state                                 |
| `src/presentation/react/`         | Screens, UI kit, TanStack Query hooks, a11y helpers                                                                                                                        | Game rules, per-frame state                                   |
| `src/contracts/`                  | API contracts (types and runtime schemas) shared by client and mocks                                                                                                       | Transport details                                             |
| `src/mocks/`                      | MSW handlers, fixtures, mock database, network scenarios                                                                                                                   | App logic                                                     |
| `src/testing/`                    | Test instrumentation bridge (seed, manual clock, state probe), inert unless enabled                                                                                        | Anything production depends on                                |
| `src/app/`                        | Composition only: create services and wire them                                                                                                                            | Logic                                                         |

Allowed imports (ESLint enforces this table; a lint error on a boundary is a design problem, not something to silence):

| Layer            | May import                                                                         |
| ---------------- | ---------------------------------------------------------------------------------- |
| `shared`         | nothing inside `src/`                                                              |
| `contracts`      | `shared`                                                                           |
| `domain`         | `shared`                                                                           |
| `content`        | `domain`, `shared`                                                                 |
| `application`    | `domain`, `content`, `contracts`, `shared`                                         |
| `infrastructure` | `application` (to implement its ports), `domain`, `contracts`, `shared`            |
| `presentation`   | `application`, `domain`, `content`, `contracts`, `shared` (never `infrastructure`) |
| `mocks`          | `contracts`, `shared`                                                              |
| `testing`        | `application`, `domain`, `shared`                                                  |
| `app`            | everything (composition only)                                                      |

Presentation reaches the outside world only through ports: React query hooks call `application` ports (for example `LeaderboardPort`), whose Axios implementations in `infrastructure/api/` are created in `app/` and injected through a React context. The domain never sees API transport types, and the mocks stay a standalone fake server.

Inside a system folder:

- One concept per file, named after the concept (`spawn-point-picker.ts`, `damage-stage.ts`, `fixed-step-loop.ts`). No `utils.ts`, `helpers.ts` or `misc.ts`.
- Tests live next to the code: `x.ts` and `x.test.ts`.
- Subfolders when a folder passes about ten files or holds two clear topics.
- `index.ts` only for content catalogues and registries. No barrels that hide dependencies.
- A new system creates its folder in each layer it uses; it never drops files into another system's folder.

## 3. Reuse

- **Rule of three:** the second copy of a block is already suspect; the third is forbidden. Extract it to the right folder (`shared/` if generic, `domain/<system>/` if a rule, `presentation/react/components/` if UI).
- **Generalise through parameters, not copies.** If two weapons, two enemies or two buttons differ in numbers, the difference is input data, not a second file.
- **Pure functions first.** Rules as pure input → output functions serve the live loop, unit tests, E2E instrumentation and benchmarks unchanged.
- **One place for each fact.** Constants, limits, labels and formulas exist once. If you wrote the same number in two places, one of them is wrong.

## 4. Extension points (follow the pattern)

| To add...                                                 | Do this                                                                                                                                                                                    | Code touched                               |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| Enemy type (stats, look, behaviour id)                    | Entry in `content/enemies/enemy-types.ts` and weight in `spawn-table.ts`                                                                                                                   | Data only                                  |
| Enemy behaviour (new AI)                                  | New module implementing `EnemyBehaviour`, registered in `domain/enemy/behaviour-registry.ts`                                                                                               | One new file, one registry line            |
| Weapon or fire pattern                                    | Entry in `content/weapons/weapons.ts` (projectile count, lateral spacing, angle, cooldown, damage, speed, range)                                                                           | Data only                                  |
| Ship class or colour                                      | Entry in `content/ships/ship-classes.ts`                                                                                                                                                   | Data only                                  |
| New mechanic with state (power-up, armour, status effect) | New optional component on `Entity` plus a system registered in the pipeline order                                                                                                          | New folder in `domain/`, one pipeline line |
| Feedback for an event (effect, sound, shake)              | Subscribe to the domain event in `presentation/pixi/effect/` or `content/audio/sound-cues.ts`                                                                                              | No domain change                           |
| Number, rate, limit                                       | Field in `domain/config/gameplay-config.ts` with default in `content/gameplay/` and a unit comment                                                                                         | Config only                                |
| Persisted value                                           | Versioned key in `infrastructure/storage/` with a migration for older versions                                                                                                             | One adapter entry                          |
| API endpoint                                              | Contract in `contracts/`, port in `application/ports/`, Axios module in `infrastructure/api/`, handler in `mocks/handlers/`, query hook in `presentation/react/queries/`, wiring in `app/` | One file per layer                         |
| Network scenario                                          | Entry in `mocks/scenarios/` registry                                                                                                                                                       | Data plus one handler modifier if new      |
| Screen                                                    | Folder in `presentation/react/screens/<screen>/` plus one route entry                                                                                                                      | One folder, one line                       |
| Control binding                                           | Entry in `content/input/key-bindings.ts` or `touch-layout.ts`                                                                                                                              | Data only                                  |

If the extension point you need does not exist, **create the extension point** (small, documented, tested) instead of adding an exception inside core logic, and record the pattern in [ARCHITECTURE.md](../../ARCHITECTURE.md) and [DECISIONS.md](../architecture/DECISIONS.md).

## 5. Scaling to new mechanics

A new mechanic enters this way, and only this way:

1. A short spec approved by the project owner ([AGENTS.md](AGENTS.md)).
2. Its own folder in each layer it uses.
3. Its numbers in config, its content in `content/`, its texts in English.
4. Its effects on others travel as domain events; it reads other systems through their public types, never their internals.
5. Wiring in `app/` and the pipeline takes a few lines. If it needs dozens, extract a composition module.

Ask "what if the game had 10 times more of this?": enemies, weapons, projectiles, effects, screens. Structures that grow linearly with data (catalogues, maps by ID, registries) scale; `if` and `switch` on an enemy or weapon name do not scale and are forbidden. Discriminated unions with exhaustive `switch` are fine for closed sets the compiler checks (end reasons, match phases).

## 6. Size, cohesion and clarity

- File: target up to about 300 lines; above 500, split before adding. Function: up to about 50 lines. Parameters: up to 4, then use a named object.
- Composition over inheritance. No god classes that know everyone.
- Strict TypeScript: no `any`, `readonly` types, discriminated unions, named error classes, branded IDs.
- Domain is deterministic and free of I/O; systems may update the world they receive, everything else in the domain is pure (D27). Side effects only at the edges.
- Hot paths (per-step, per-frame) allocate nothing new per call where a pool or reused object works; measure before optimising anything else.
- Comments explain the why and the units (world pixels, seconds of simulation time, radians), not what the code already says.
- Everything in English: identifiers, comments, UI text, docs, commit messages (challenge requirement SC-12).
- A test next to every rule: normal case, edges, and determinism where randomness or time is involved.

## 7. PR checklist (reuse and permanence)

- [ ] I searched the graph for something that already did this and reused or generalised it.
- [ ] No duplicated block; no repeated number or text.
- [ ] Content and numbers are in data and config, not in code.
- [ ] The new idea entered through an extension point; no `if` on enemy, weapon or ship names.
- [ ] Folders and names follow section 2; each file has one responsibility; boundaries lint clean.
- [ ] No file grew past the target because of this PR (or the PR splits it).
- [ ] Every Pixi object, listener, timer and subscription created here is released on exit or restart.
- [ ] Tests next to the code; E2E updated when a requirement in [REQUIREMENTS.md](../challenge/REQUIREMENTS.md) is affected.
- [ ] Docs, requirement status and graph updated (`graphify update .`).
- [ ] The checks pass: typecheck, lint with zero warnings, unit tests, build, and the affected E2E specs.
