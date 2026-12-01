# Working guide for agents and contributors

How to work on this project, alone or with several agents at once, without stepping on each other. Read it after [ROADMAP.md](../planning/ROADMAP.md) and before opening any code. All code follows [CODE_STANDARDS.md](CODE_STANDARDS.md), which is mandatory.

## 0. Branches and delivery (read first)

| Branch                                                                            | Role                                                                                                                                |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `main`                                                                            | **Delivered and deployed.** The public evaluation URL builds from it. Never receives direct commits; only promotions from `package` |
| `package`                                                                         | **Integration and testing.** Base of every work branch and target of every PR. Must stay green                                      |
| `feat/<topic>`, `fix/<topic>`, `docs/<topic>`, `refactor/<topic>`, `test/<topic>` | **One branch per item**, cut from `package`, deleted after merge                                                                    |

Flow:

1. `git checkout package`, `git pull`, `git checkout -b feat/<topic>`.
2. Small, clear commits. Run the checks (section 3) before opening the PR.
3. **PRs always target `package`** (`gh pr create --base package`; GitHub defaults to `main`, change it).
4. The project owner promotes `package` to `main` by PR when it is stable. Nothing reaches `main` another way.
5. Never force-push `main` or `package`.
6. PR description: what changes, roadmap codes (for example `P2.3`), requirement IDs (for example `GP-05`), how it was verified, what was not verified, and the CODE_STANDARDS checklist ticked.

## 1. Before starting a task

1. Read `CLAUDE.md` and [ROADMAP.md](../planning/ROADMAP.md). Pick a backlog item nobody has in "In progress", or the one the owner named.
2. Read the related part of [GDD.md](../planning/GDD.md), the requirement rows in [REQUIREMENTS.md](../challenge/REQUIREMENTS.md), and the decision titles in [DECISIONS.md](../architecture/DECISIONS.md) so you do not reopen a settled decision.
3. Use the graph before exploring code: `graphify query "<question>"`, `graphify explain "<concept>"`, `graphify path "<A>" "<B>"`. Open files only at the lines the graph points to.
4. Add the task to the "In progress" table (item, who, branch).
5. Create your branch from `package`, ideally in its own worktree.

## 2. Flow of a task

1. **Spec first** for L items: a short `docs/specs/SPEC_<TOPIC>.md` (what the player sees, numbered decisions with a recommendation, out of scope, tests). Wait for owner approval before implementing. S and M items can skip the spec.
2. **Implement in slices** with tests next to the code (`*.test.ts`, Vitest). Update or add the Playwright spec when a requirement row says E2E.
3. **Respect the layers** (CODE_STANDARDS §2). The boundary lint rejects what crosses them.
4. **Numbers in config, content in `content/`**, never scattered in code.
5. **Release what you create**: every Pixi object, listener, timer and subscription registers with the match `Disposer`.
6. **Document**: update [ARCHITECTURE.md](../../ARCHITECTURE.md) when a section moves from planned to implemented, add a row to DECISIONS when you decide something, tick the requirement status in REQUIREMENTS, update the roadmap.
7. **Graph**: after changing code or docs, run `graphify update .`.

## 3. Checks before saying a task is done

```powershell
npm run typecheck
npm run lint
npm run test
npm run build
npm run e2e -- --grep "<affected area>"
```

All must pass. State plainly what was not verified (for example the look on a real phone).

## 4. Conflict zones

Files many tasks touch. Keep changes there small and local; integrate one task at a time.

| File or folder                                                  | Why it collides                      | How to handle                                                    |
| --------------------------------------------------------------- | ------------------------------------ | ---------------------------------------------------------------- |
| `src/app/`                                                      | Composition root wires every service | Add small blocks; keep both sides on conflict                    |
| `src/domain/world/pipeline.ts`                                  | System order                         | One line per system; never reorder others without a decision row |
| `src/domain/config/gameplay-config.ts`, `src/content/gameplay/` | Every new number                     | One block per task, no reordering                                |
| `src/mocks/scenarios/`                                          | Every network scenario               | One entry per scenario                                           |
| `docs/planning/ROADMAP.md`, `docs/challenge/REQUIREMENTS.md`    | Every task updates status            | Edit only your rows                                              |
| `graphify-out/`                                                 | Generated                            | Never merge by hand: rerun `graphify update .`                   |

## 5. Parallel work

- One agent per item, each on its own branch and worktree. P5 and P6 can run alongside P3 and P4.
- Integrate one branch at a time into `package`; the others rebase and rerun the checks.
- A change to another system's contract is a separate small commit, announced in the "In progress" table.
- Commit and push only when the owner asks or these rules say to open the PR.

## 6. Handoff when finishing

Leave a short summary: what was done and where (files, commits), what was left out and why, what was not verified, new decisions (already in DECISIONS.md), open questions for the owner, and the updated roadmap row.

## 7. Writing documentation

1. One file, one topic, up to about 15 KB. Past that, split per system into a folder and keep the original path as an index.
2. Read through the index; open only the block you need. `graphify section "<heading>"` prints one section.
3. Self-contained sections, relative links, no "as seen above".
4. Moving is not deleting: when splitting, keep the text word for word.
5. Index tables stay short, one line per item. Finished history moves to its own file.
