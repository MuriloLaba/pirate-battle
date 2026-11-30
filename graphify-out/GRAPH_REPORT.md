# Graph Report - Jungle Gaming  (2026-11-30)

## Corpus Check
- 17 files · ~213,140 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .xml 2, .swf 2)

## Summary
- 132 nodes · 154 edges · 14 communities (13 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4dbba596`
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
- Credits and licences
- Challenge source

## God Nodes (most connected - your core abstractions)
1. `Game design document` - 13 edges
2. `Architecture` - 12 edges
3. `Desafio React & Pixi JS — Pirate Battle` - 12 edges
4. `Requirements traceability matrix` - 11 edges
5. `3. Backlog` - 10 edges
6. `Pirate Battle` - 10 edges
7. `Working guide for agents and contributors` - 9 edges
8. `Code standards: reuse, permanence and scale` - 8 edges
9. `2. Gameplay` - 6 edges
10. `Roadmap and project state` - 6 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (14 total, 1 thin omitted)

### Community 0 - "Desafio React & Pixi JS — Pirate Battle"
Cohesion: 0.11
Nodes (18): 10. Critérios de avaliação, 11. Entrega, 1. Stack obrigatória, 2. Gameplay, 3. Telas e configurações, 4. PixiJS e arquitetura, 5. Ranking e histórico de partidas, 6. Mocking com MSW (+10 more)

### Community 2 - "3. Backlog"
Cohesion: 0.13
Nodes (15): 1. Estimate, 2. In progress, 3. Backlog, 4. Open questions for the project owner, 5. Known debt, P0 Foundation (1 day), P1 Engine core (2 days), P2 Gameplay rules (3 days) (+7 more)

### Community 3 - "Game design document"
Cohesion: 0.15
Nodes (13): 10. Damage stages and feedback, 11. Screens, 12. Balancing notes, 1. Pitch, 2. Units, 3. Arena, 4. Controls, 5. Player ship (+5 more)

### Community 4 - "Architecture"
Cohesion: 0.17
Nodes (12): 10. Test instrumentation *(planned)*, 11. Balancing decisions and limitations, 1. Big picture, 2. Source layout, 3. React and PixiJS integration *(planned)*, 4. Simulation loop *(planned)*, 5. Collisions *(planned)*, 6. Resource management *(planned)* (+4 more)

### Community 5 - "Requirements traceability matrix"
Cohesion: 0.18
Nodes (11): AR: PixiJS and architecture (§4), DA: Ranking and history (§5), DL: Delivery (§10, §11), GP: Gameplay (§2), MS: MSW (§6), PF: Performance (§9), Requirements traceability matrix, SC: Screens and options (§3) (+3 more)

### Community 6 - "Pirate Battle"
Cohesion: 0.20
Nodes (10): Assets and credits, Commands *(pending, P0.1)*, Controls, Environment variables *(pending, P0.4)*, Gameplay configuration, Network scenarios *(pending, P6.3)*, Pirate Battle, Setup *(pending, P0.1)* (+2 more)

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

### Community 12 - "Credits and licences"
Cohesion: 0.67
Nodes (3): Credits and licences, Derived assets, Game assets

### Community 13 - "Challenge source"
Cohesion: 0.67
Nodes (3): Challenge source, Rules, What was imported

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Desafio React & Pixi JS — Pirate Battle` connect `Desafio React & Pixi JS — Pirate Battle` to `docs/README.md`?**
  _High betweenness centrality (0.224) - this node is a cross-community bridge._
- **Should `Desafio React & Pixi JS — Pirate Battle` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `Roadmap and project state` connect `3. Backlog` to `docs/README.md`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **Should `3. Backlog` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `Game design document` connect `Game design document` to `docs/README.md`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._