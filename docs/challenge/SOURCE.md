# Challenge source

| Field               | Value                                                                                     |
| ------------------- | ----------------------------------------------------------------------------------------- |
| Upstream repository | https://github.com/junglegaming/game-developer-challenge                                  |
| Commit imported     | `315891441be81ca0bff75cf3c2b0cd2f27f119cd` ("Add Pirate Battle game developer challenge") |
| Commit date         | 2026-09-09                                                                                |
| Imported on         | 2026-11-30                                                                                |

## What was imported

| Upstream path | Local path                        | Notes                                                                           |
| ------------- | --------------------------------- | ------------------------------------------------------------------------------- |
| `README.md`   | [CHALLENGE.md](CHALLENGE.md)      | Verbatim, in the original Portuguese. It is the source of truth; never edit it. |
| `assets/`     | [`/assets`](../../assets)         | Verbatim, 520 files, about 30 MB. Read-only source assets.                      |
| `.gitignore`  | merged into the root `.gitignore` |                                                                                 |

## Rules

- `CHALLENGE.md` and `/assets` are never edited by hand. Derived files (optimized images, converted atlases, generated manifests) live elsewhere and are produced by a script, so the upstream copy can be diffed against a newer upstream commit at any time.
- Every requirement in `CHALLENGE.md` is tracked with an ID in [REQUIREMENTS.md](REQUIREMENTS.md). When upstream changes, update this file and the matrix together.
