## Project

Pirate Battle: solution to the Jungle Gaming game developer challenge (React + strict TypeScript + PixiJS + TanStack Query + Axios + MSW + Playwright). Talk to the owner in Brazilian Portuguese; everything written into the repository (code, UI text, docs, commits) is in English, as the challenge requires.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:

- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code or docs, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected.

## Planning docs

Before picking a task, read `docs/process/AGENTS.md`, `docs/planning/ROADMAP.md` (estimate, backlog codes, in progress, known debt) and the rows of `docs/challenge/REQUIREMENTS.md` the task delivers. `docs/challenge/CHALLENGE.md` is the challenge text and the source of truth; never edit it or anything under `assets/`. `docs/README.md` indexes every document.

## Branches and code standards

`main` is what gets deployed for evaluation. `package` is the integration branch and the base and target of everything: each item gets its own branch cut from `package` (`feat/<topic>`), and its PR goes to `package` (`gh pr create --base package`). Only `package` is promoted to `main`, by a PR the owner opens. Never commit to `main`; never force-push `main` or `package`.

All code follows `docs/process/CODE_STANDARDS.md`: built for reuse and permanence, open to new mechanics through data and extension points, one responsibility per file, one folder per system repeated across layers. Search the graph for what already exists before writing anything new.
